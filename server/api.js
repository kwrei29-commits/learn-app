// LearnHub API router (works with Vite dev/preview middleware, the standalone
// server, and Vercel Functions).
import crypto from 'node:crypto';

const startedAt = Date.now();
import { getDb } from './db.js';
import {
  readAvatarBody,
  detectAvatarType,
  saveAvatar,
  getAvatarRecord,
} from './avatars.js';
import {
  touchPresence,
  searchUsers,
  listFriends,
  listFriendRequests,
  sendFriendRequest,
  acceptFriendRequest,
  declineFriendRequest,
  removeFriend,
  blockUser,
  unblockUser,
  listBlockedUsers,
  reportUser,
  listReports,
  resolveReport,
  createDuelInvite,
  acceptDuel,
  rejectDuel,
  submitDuelAnswer,
  getDuelState,
  listDuels,
  listNotifications,
} from './social.js';
import {
  normalizeEmail,
  validateFullName,
  buildUsernameBase,
  validatePassword,
  hashPassword,
  verifyPassword,
  createSession,
  destroySession,
  destroyOtherSessions,
  listSessions,
  revokeSession,
  getAuthUser,
  setSessionCookie,
  clearSessionCookie,
} from './auth.js';
import {
  getUserState,
  pickServerState,
  saveProgressSnapshot,
  claimAchievement,
  claimQuizReward,
  sanitizeSnapshot,
  deleteAccount,
  httpError,
} from './state.js';

const MAX_BODY_BYTES = 400 * 1024;

const json = (res, status, data) => {
  const body = JSON.stringify(data);
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.end(body);
};

const readJsonBody = (req) => new Promise((resolve, reject) => {
  let size = 0;
  const chunks = [];
  let finished = false;
  req.on('data', (chunk) => {
    if (finished) return;
    size += chunk.length;
    if (size > MAX_BODY_BYTES) {
      finished = true;
      reject(httpError(413, 'payload_too_large', 'Payload terlalu besar'));
      return;
    }
    chunks.push(chunk);
  });
  req.on('end', () => {
    if (finished) return;
    finished = true;
    if (chunks.length === 0) {
      resolve({});
      return;
    }
    try {
      const parsed = JSON.parse(Buffer.concat(chunks).toString('utf8'));
      resolve(parsed && typeof parsed === 'object' ? parsed : {});
    } catch {
      reject(httpError(400, 'invalid_json', 'Format JSON tidak valid'));
    }
  });
  req.on('error', (error) => {
    if (finished) return;
    finished = true;
    reject(error);
  });
});

export const handleApi = async (req, res, url) => {
  const pathname = url.pathname.replace(/\/+$/, '') || '/';
  const method = (req.method || 'GET').toUpperCase();
  const db = getDb();

  try {
    if (pathname === '/api/health' && method === 'GET') {
      return json(res, 200, {
        ok: true,
        service: 'learnhub-api',
        time: Date.now(),
        uptimeMs: Date.now() - startedAt,
        env: process.env.VERCEL ? 'vercel' : 'node',
      });
    }

    // ---------- AUTH ----------
    // Accounts are identified by email. `username` is a unique internal handle
    // derived from the email local-part; the public display name is fullName.
    if (pathname === '/api/auth/register' && method === 'POST') {
      const body = await readJsonBody(req);
      const fullName = validateFullName(body.fullName);
      if (!fullName) {
        return json(res, 400, { error: 'invalid_full_name', message: 'Nama lengkap wajib diisi (2-60 karakter).' });
      }
      const email = normalizeEmail(body.email);
      if (!email) {
        return json(res, 400, { error: 'invalid_email', message: 'Format email tidak valid. Contoh: nama@email.com.' });
      }
      if (!validatePassword(body.password)) {
        return json(res, 400, { error: 'invalid_password', message: 'Password harus 8-128 karakter.' });
      }

      // Validate snapshot before creating the user so invalid input cannot leave partial data.
      let initialSnapshot = null;
      if (body.snapshot !== undefined && body.snapshot !== null) {
        try {
          initialSnapshot = sanitizeSnapshot(body.snapshot);
        } catch (error) {
          return json(res, error.status || 400, { error: error.code || 'invalid_snapshot', message: error.message });
        }
      }

      const emailTaken = () => json(res, 409, {
        error: 'email_taken',
        message: 'Email sudah terdaftar. Silakan masuk menggunakan email tersebut.',
      });

      if (await db.get('SELECT id FROM users WHERE email_lower = ?', [email])) {
        return emailTaken();
      }

      const { salt, hash } = hashPassword(body.password);
      const id = crypto.randomUUID();
      const now = Date.now();
      const base = buildUsernameBase(email);
      let inserted = false;

      for (let attempt = 0; attempt < 12 && !inserted; attempt += 1) {
        let username = base;
        if (attempt > 0) {
          const suffix = attempt <= 4 ? String(attempt + 1) : crypto.randomBytes(2).toString('hex');
          username = `${base.slice(0, Math.max(3, 24 - suffix.length))}${suffix}`;
          if (!/^[a-z0-9][a-z0-9_.-]{2,23}$/.test(username)) {
            username = `user${crypto.randomBytes(3).toString('hex')}`;
          }
        }

        if (await db.get('SELECT id FROM users WHERE username_lower = ?', [username])) continue;

        try {
          await db.run(`
            INSERT INTO users (id, username, username_lower, email, email_lower, full_name, password_hash, password_salt, role, base_xp, claimed_xp, xp, snapshot_json, created_at, updated_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'siswa', 0, 0, 0, NULL, ?, ?)
          `, [id, username, username, email, email, fullName, hash, salt, now, now]);
          inserted = true;
        } catch (error) {
          const message = String(error?.message || '');
          if (message.toUpperCase().includes('UNIQUE')) {
            if (message.toLowerCase().includes('email')) return emailTaken();
            continue; // internal username collision: retry with another suffix
          }
          throw error;
        }
      }

      if (!inserted) {
        return json(res, 409, { error: 'registration_conflict', message: 'Tidak dapat membuat akun saat ini. Silakan coba lagi.' });
      }

      if (initialSnapshot) {
        await saveProgressSnapshot(db, id, initialSnapshot);
      }

      const session = await createSession(db, id);
      setSessionCookie(req, res, session.token, session.expiresAt);
      const state = await getUserState(db, id);
      return json(res, 201, { authenticated: true, ...state });
    }

    if (pathname === '/api/auth/login' && method === 'POST') {
      const body = await readJsonBody(req);
      if (typeof body.email !== 'string' || typeof body.password !== 'string' || !body.email.trim() || !body.password) {
        return json(res, 400, { error: 'invalid_input', message: 'Email dan password wajib diisi.' });
      }
      const email = normalizeEmail(body.email);
      const row = email ? await db.get('SELECT * FROM users WHERE email_lower = ?', [email]) : null;
      // Always perform a scrypt verification so unknown emails and wrong
      // passwords take a similar amount of time and return the same error.
      const valid = row
        ? verifyPassword(body.password, row.password_salt, row.password_hash)
        : (verifyPassword(body.password, '0'.repeat(32), '0'.repeat(128)), false);
      if (!valid) {
        return json(res, 401, { error: 'invalid_credentials', message: 'Email atau password salah.' });
      }
      const session = await createSession(db, row.id);
      setSessionCookie(req, res, session.token, session.expiresAt);
      const state = await getUserState(db, row.id);
      return json(res, 200, { authenticated: true, ...state });
    }

    if (pathname === '/api/auth/logout' && method === 'POST') {
      await destroySession(db, req);
      clearSessionCookie(res);
      return json(res, 200, { ok: true });
    }

    if (pathname === '/api/auth/logout-all' && method === 'POST') {
      const user = await getAuthUser(db, req);
      if (!user) return json(res, 401, { error: 'unauthorized', message: 'Silakan masuk terlebih dahulu.' });
      const removed = await destroyOtherSessions(db, req);
      return json(res, 200, { ok: true, removed });
    }

    if (pathname === '/api/auth/sessions' && method === 'GET') {
      const user = await getAuthUser(db, req);
      if (!user) return json(res, 401, { error: 'unauthorized', message: 'Silakan masuk terlebih dahulu.' });
      return json(res, 200, await listSessions(db, req));
    }

    const revokeSessionMatch = pathname.match(/^\/api\/auth\/sessions\/([^/]+)$/);
    if (revokeSessionMatch && method === 'DELETE') {
      const user = await getAuthUser(db, req);
      if (!user) return json(res, 401, { error: 'unauthorized', message: 'Silakan masuk terlebih dahulu.' });
      const result = await revokeSession(db, req, decodeURIComponent(revokeSessionMatch[1]));
      if (!result.ok) return json(res, 404, { error: 'session_not_found', message: 'Sesi tidak ditemukan atau sudah berakhir.' });
      return json(res, 200, result);
    }

    if (pathname === '/api/auth/me' && method === 'GET') {
      const user = await getAuthUser(db, req);
      if (!user) return json(res, 200, { authenticated: false, user: null });
      const state = await getUserState(db, user.id);
      if (!state) {
        clearSessionCookie(res);
        return json(res, 200, { authenticated: false, user: null });
      }
      return json(res, 200, { authenticated: true, ...state });
    }

    if (pathname === '/api/auth/password' && method === 'POST') {
      const user = await getAuthUser(db, req);
      if (!user) return json(res, 401, { error: 'unauthorized', message: 'Silakan masuk terlebih dahulu.' });
      const body = await readJsonBody(req);
      const currentPassword = typeof body.currentPassword === 'string' ? body.currentPassword : '';
      const newPassword = typeof body.newPassword === 'string' ? body.newPassword : '';
      if (!currentPassword || !newPassword) {
        return json(res, 400, { error: 'invalid_input', message: 'Password lama dan password baru wajib diisi.' });
      }
      if (!verifyPassword(currentPassword, user.password_salt, user.password_hash)) {
        return json(res, 400, { error: 'invalid_current_password', message: 'Password lama tidak sesuai.' });
      }
      if (!validatePassword(newPassword)) {
        return json(res, 400, { error: 'invalid_password', message: 'Password baru harus 8-128 karakter.' });
      }
      if (newPassword === currentPassword) {
        return json(res, 400, { error: 'same_password', message: 'Password baru harus berbeda dari password lama.' });
      }
      const { salt, hash } = hashPassword(newPassword);
      await db.run('UPDATE users SET password_hash = ?, password_salt = ?, updated_at = ? WHERE id = ?',
        [hash, salt, Date.now(), user.id]);
      return json(res, 200, { ok: true });
    }

    if (pathname === '/api/auth/email' && method === 'POST') {
      const user = await getAuthUser(db, req);
      if (!user) return json(res, 401, { error: 'unauthorized', message: 'Silakan masuk terlebih dahulu.' });
      const body = await readJsonBody(req);
      const currentPassword = typeof body.currentPassword === 'string' ? body.currentPassword : '';
      const email = normalizeEmail(body.email);
      if (!currentPassword || !email) {
        return json(res, 400, { error: 'invalid_input', message: 'Email baru dan password wajib diisi.' });
      }
      if (!verifyPassword(currentPassword, user.password_salt, user.password_hash)) {
        return json(res, 400, { error: 'invalid_current_password', message: 'Password tidak sesuai.' });
      }
      if ((user.email_lower || '') === email) {
        return json(res, 400, { error: 'same_email', message: 'Email baru harus berbeda dari email sekarang.' });
      }
      if (await db.get('SELECT id FROM users WHERE email_lower = ? AND id != ?', [email, user.id])) {
        return json(res, 409, { error: 'email_taken', message: 'Email sudah digunakan akun lain.' });
      }
      await db.run('UPDATE users SET email = ?, email_lower = ?, updated_at = ? WHERE id = ?',
        [email, email, Date.now(), user.id]);
      return json(res, 200, { ok: true, email });
    }

    if (pathname === '/api/auth/export' && method === 'GET') {
      const user = await getAuthUser(db, req);
      if (!user) return json(res, 401, { error: 'unauthorized', message: 'Silakan masuk terlebih dahulu.' });
      const state = await getUserState(db, user.id);
      return json(res, 200, { app: 'LearnHub', exportedAt: Date.now(), ...state });
    }

    if (pathname === '/api/auth/delete-account' && method === 'POST') {
      const user = await getAuthUser(db, req);
      if (!user) return json(res, 401, { error: 'unauthorized', message: 'Silakan masuk terlebih dahulu.' });
      const body = await readJsonBody(req);
      const password = typeof body.password === 'string' ? body.password : '';
      if (!password || !verifyPassword(password, user.password_salt, user.password_hash)) {
        return json(res, 400, { error: 'invalid_current_password', message: 'Password tidak sesuai.' });
      }
      await deleteAccount(db, user.id);
      clearSessionCookie(res);
      return json(res, 200, { ok: true });
    }

    // ---------- PROFILE ----------
    if (pathname === '/api/profile' && method === 'PATCH') {
      const user = await getAuthUser(db, req);
      if (!user) return json(res, 401, { error: 'unauthorized', message: 'Silakan masuk terlebih dahulu.' });
      const body = await readJsonBody(req);
      const fullName = validateFullName(body.fullName);
      if (!fullName) {
        return json(res, 400, { error: 'invalid_full_name', message: 'Nama lengkap wajib diisi (2-60 karakter).' });
      }

      let nextSnapshot = user.snapshot_json;
      if (nextSnapshot) {
        try {
          const parsed = JSON.parse(nextSnapshot);
          if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
            parsed.username = fullName;
            nextSnapshot = JSON.stringify(parsed);
          }
        } catch { /* keep existing snapshot */ }
      }

      await db.run('UPDATE users SET full_name = ?, snapshot_json = ?, updated_at = ? WHERE id = ?',
        [fullName, nextSnapshot, Date.now(), user.id]);
      const state = await getUserState(db, user.id);
      return json(res, 200, { ok: true, user: state.user });
    }

    // ---------- PROGRESS SNAPSHOT ----------
    if (pathname === '/api/progress' && method === 'PUT') {
      const user = await getAuthUser(db, req);
      if (!user) return json(res, 401, { error: 'unauthorized', message: 'Silakan masuk terlebih dahulu.' });
      const body = await readJsonBody(req);
      const state = await saveProgressSnapshot(db, user.id, body.snapshot);
      return json(res, 200, pickServerState(state));
    }

    // ---------- AVATAR ----------
    // Public read of an opaque, unguessable filename; only authenticated owners
    // can upload/replace their own avatar (the target account always comes from
    // the session, never from the request body/query).
    const avatarGetMatch = pathname.match(/^\/api\/avatars\/([^/]+)$/);
    if (avatarGetMatch && (method === 'GET' || method === 'HEAD')) {
      const record = await getAvatarRecord(db, avatarGetMatch[1]);
      if (!record) return json(res, 404, { error: 'avatar_not_found', message: 'Avatar tidak ditemukan.' });

      res.statusCode = 200;
      res.setHeader('Content-Type', record.mime);
      res.setHeader('Content-Length', record.size);
      res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('Content-Security-Policy', "default-src 'none'");
      if (method === 'HEAD') {
        res.end();
        return;
      }
      res.end(record.bytes);
      return;
    }

    if (pathname === '/api/profile/avatar' && method === 'POST') {
      const user = await getAuthUser(db, req);
      if (!user) {
        req.resume();
        return json(res, 401, { error: 'unauthorized', message: 'Silakan masuk terlebih dahulu untuk mengganti avatar.' });
      }

      const buffer = await readAvatarBody(req);
      if (!buffer || buffer.length === 0) {
        return json(res, 400, { error: 'empty_file', message: 'File gambar kosong. Pilih gambar lain.' });
      }

      const type = detectAvatarType(buffer);
      if (!type) {
        return json(res, 415, {
          error: 'unsupported_media_type',
          message: 'Format file tidak didukung. Gunakan gambar JPG, JPEG, PNG, atau WEBP yang valid.',
        });
      }

      const saved = await saveAvatar(db, user.id, buffer, type.ext, user.avatar_url);
      const state = await getUserState(db, user.id);
      return json(res, 200, {
        ok: true,
        avatarUrl: saved.url,
        user: state.user,
      });
    }

    // ---------- QUIZ CHALLENGE ----------
    if (pathname === '/api/quiz/claim' && method === 'POST') {
      const user = await getAuthUser(db, req);
      if (!user) return json(res, 401, { error: 'unauthorized', message: 'Silakan masuk terlebih dahulu.' });
      const body = await readJsonBody(req);
      const result = await claimQuizReward(db, user.id, body);
      return json(res, result.status, result.body);
    }

    // ---------- ACHIEVEMENTS ----------
    const claimMatch = pathname.match(/^\/api\/achievements\/([^/]+)\/claim$/);
    if (claimMatch && method === 'POST') {
      const user = await getAuthUser(db, req);
      if (!user) return json(res, 401, { error: 'unauthorized', message: 'Silakan masuk terlebih dahulu.' });
      let achievementId;
      try {
        achievementId = decodeURIComponent(claimMatch[1]);
      } catch {
        return json(res, 400, { error: 'invalid_achievement_id' });
      }
      const result = await claimAchievement(db, user.id, achievementId);
      return json(res, result.status, result.body);
    }

    if (pathname === '/api/achievements' && method === 'GET') {
      const user = await getAuthUser(db, req);
      if (!user) return json(res, 401, { error: 'unauthorized' });
      const state = await getUserState(db, user.id);
      return json(res, 200, { achievements: state.achievements, xp: state.xp, level: state.level, claims: state.claims });
    }


    // ---------- PRESENCE ----------
    if (pathname === '/api/presence/heartbeat' && method === 'POST') {
      const user = await getAuthUser(db, req);
      if (!user) return json(res, 401, { error: 'unauthorized' });
      const result = await touchPresence(db, user.id);
      return json(res, 200, result);
    }

    // ---------- FRIENDS ----------
    if (pathname === '/api/users/search' && method === 'GET') {
      const user = await getAuthUser(db, req);
      if (!user) return json(res, 401, { error: 'unauthorized' });
      const q = url.searchParams.get('q') || '';
      const result = await searchUsers(db, user.id, q);
      return json(res, 200, result);
    }

    if (pathname === '/api/friends' && method === 'GET') {
      const user = await getAuthUser(db, req);
      if (!user) return json(res, 401, { error: 'unauthorized' });
      return json(res, 200, await listFriends(db, user.id));
    }

    if (pathname === '/api/friends/requests' && method === 'GET') {
      const user = await getAuthUser(db, req);
      if (!user) return json(res, 401, { error: 'unauthorized' });
      return json(res, 200, await listFriendRequests(db, user.id));
    }

    if (pathname === '/api/friends/requests' && method === 'POST') {
      const user = await getAuthUser(db, req);
      if (!user) return json(res, 401, { error: 'unauthorized' });
      const body = await readJsonBody(req);
      return json(res, 200, await sendFriendRequest(db, user.id, String(body.toUserId || '')));
    }

    const acceptReq = pathname.match(/^\/api\/friends\/requests\/([^/]+)\/accept$/);
    if (acceptReq && method === 'POST') {
      const user = await getAuthUser(db, req);
      if (!user) return json(res, 401, { error: 'unauthorized' });
      return json(res, 200, await acceptFriendRequest(db, user.id, decodeURIComponent(acceptReq[1])));
    }

    const declineReq = pathname.match(/^\/api\/friends\/requests\/([^/]+)\/decline$/);
    if (declineReq && method === 'POST') {
      const user = await getAuthUser(db, req);
      if (!user) return json(res, 401, { error: 'unauthorized' });
      return json(res, 200, await declineFriendRequest(db, user.id, decodeURIComponent(declineReq[1])));
    }

    const removeFriendMatch = pathname.match(/^\/api\/friends\/([^/]+)$/);
    if (removeFriendMatch && method === 'DELETE') {
      const user = await getAuthUser(db, req);
      if (!user) return json(res, 401, { error: 'unauthorized' });
      return json(res, 200, await removeFriend(db, user.id, decodeURIComponent(removeFriendMatch[1])));
    }

    if (pathname === '/api/users/blocked' && method === 'GET') {
      const user = await getAuthUser(db, req);
      if (!user) return json(res, 401, { error: 'unauthorized' });
      return json(res, 200, await listBlockedUsers(db, user.id));
    }

    if (pathname === '/api/users/reports' && method === 'GET') {
      const user = await getAuthUser(db, req);
      if (!user) return json(res, 401, { error: 'unauthorized' });
      return json(res, 200, await listReports(db, user.id));
    }

    const resolveReportMatch = pathname.match(/^\/api\/users\/reports\/([^/]+)\/resolve$/);
    if (resolveReportMatch && method === 'POST') {
      const user = await getAuthUser(db, req);
      if (!user) return json(res, 401, { error: 'unauthorized' });
      return json(res, 200, await resolveReport(db, user.id, decodeURIComponent(resolveReportMatch[1])));
    }

    const blockMatch = pathname.match(/^\/api\/users\/([^/]+)\/block$/);
    if (blockMatch) {
      const user = await getAuthUser(db, req);
      if (!user) return json(res, 401, { error: 'unauthorized' });
      const targetId = decodeURIComponent(blockMatch[1]);
      if (method === 'POST') return json(res, 200, await blockUser(db, user.id, targetId));
      if (method === 'DELETE') return json(res, 200, await unblockUser(db, user.id, targetId));
    }

    const reportMatch = pathname.match(/^\/api\/users\/([^/]+)\/report$/);
    if (reportMatch && method === 'POST') {
      const user = await getAuthUser(db, req);
      if (!user) return json(res, 401, { error: 'unauthorized' });
      const body = await readJsonBody(req);
      return json(res, 200, await reportUser(db, user.id, decodeURIComponent(reportMatch[1]), body));
    }

    // ---------- DUELS ----------
    if (pathname === '/api/duels' && method === 'GET') {
      const user = await getAuthUser(db, req);
      if (!user) return json(res, 401, { error: 'unauthorized' });
      return json(res, 200, await listDuels(db, user.id));
    }

    if (pathname === '/api/duels' && method === 'POST') {
      const user = await getAuthUser(db, req);
      if (!user) return json(res, 401, { error: 'unauthorized' });
      const body = await readJsonBody(req);
      return json(res, 200, await createDuelInvite(db, user.id, body));
    }

    const duelAccept = pathname.match(/^\/api\/duels\/([^/]+)\/accept$/);
    if (duelAccept && method === 'POST') {
      const user = await getAuthUser(db, req);
      if (!user) return json(res, 401, { error: 'unauthorized' });
      return json(res, 200, await acceptDuel(db, user.id, decodeURIComponent(duelAccept[1])));
    }

    const duelReject = pathname.match(/^\/api\/duels\/([^/]+)\/reject$/);
    if (duelReject && method === 'POST') {
      const user = await getAuthUser(db, req);
      if (!user) return json(res, 401, { error: 'unauthorized' });
      return json(res, 200, await rejectDuel(db, user.id, decodeURIComponent(duelReject[1])));
    }

    const duelAnswer = pathname.match(/^\/api\/duels\/([^/]+)\/answer$/);
    if (duelAnswer && method === 'POST') {
      const user = await getAuthUser(db, req);
      if (!user) return json(res, 401, { error: 'unauthorized' });
      const body = await readJsonBody(req);
      return json(res, 200, await submitDuelAnswer(db, user.id, decodeURIComponent(duelAnswer[1]), body));
    }

    const duelState = pathname.match(/^\/api\/duels\/([^/]+)$/);
    if (duelState && method === 'GET') {
      const user = await getAuthUser(db, req);
      if (!user) return json(res, 401, { error: 'unauthorized' });
      return json(res, 200, await getDuelState(db, user.id, decodeURIComponent(duelState[1])));
    }

    // ---------- NOTIFICATIONS ----------
    if (pathname === '/api/notifications' && method === 'GET') {
      const user = await getAuthUser(db, req);
      if (!user) return json(res, 401, { error: 'unauthorized' });
      return json(res, 200, await listNotifications(db, user.id));
    }
    return json(res, 404, { error: 'not_found', message: 'Endpoint tidak ditemukan.' });
  } catch (error) {
    if (error?.status && error?.code) {
      const message = typeof error.message === 'string' && error.message
        ? error.message
        : (typeof error.code === 'string' ? error.code : 'Terjadi kesalahan.');
      return json(res, error.status, { error: error.code, message });
    }
    const context = {
      method,
      path: pathname,
      requestId: req.headers?.['x-request-id'] || crypto.randomUUID(),
      message: error?.message || String(error),
      stack: error?.stack,
    };
    console.error('[LearnHub API] Unhandled error:', JSON.stringify(context));
    if (!res.headersSent) {
      return json(res, 500, { error: 'server_error', message: 'Terjadi kesalahan pada server.', requestId: context.requestId });
    }
    try { res.end(); } catch { /* ignore */ }
  }
};
