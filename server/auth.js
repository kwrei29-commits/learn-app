// Authentication helpers: scrypt password hashing + opaque server-side sessions.
import crypto from 'node:crypto';

export const SESSION_COOKIE = 'lh_session';
export const SESSION_TTL_MS = 30 * 24 * 60 * 60 * 1000;

const USERNAME_RE = /^[a-zA-Z0-9][a-zA-Z0-9_.-]{2,23}$/;
const EMAIL_RE = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/i;

export const validateUsername = (username) => {
  if (typeof username !== 'string') return null;
  const trimmed = username.trim();
  if (!USERNAME_RE.test(trimmed)) return null;
  return trimmed;
};

// Emails are normalized to lowercase before storage and comparison so
// "Budi@Example.com" and "budi@example.com" are always the same account.
export const normalizeEmail = (email) => {
  if (typeof email !== 'string') return null;
  const normalized = email.trim().toLowerCase();
  if (normalized.length < 5 || normalized.length > 254) return null;
  if (!EMAIL_RE.test(normalized)) return null;
  return normalized;
};

export const validateFullName = (fullName) => {
  if (typeof fullName !== 'string') return null;
  // Reject control characters, trim outer whitespace, collapse inner runs.
  // eslint-disable-next-line no-control-regex -- intentionally rejects control chars
  if (/[\u0000-\u001f\u007f]/.test(fullName)) return null;
  const trimmed = fullName.trim().replace(/\s+/g, ' ');
  if (trimmed.length < 2 || trimmed.length > 60) return null;
  return trimmed;
};

// Legacy/internal handle derived from an email address. The UI authenticates
// with email; `username` is kept as a unique internal handle for older rows.
export const buildUsernameBase = (email) => {
  const localPart = String(email || '').split('@')[0].toLowerCase();
  let base = localPart.replace(/[^a-z0-9_.-]/g, '').replace(/^[^a-z0-9]+/, '');
  base = base.slice(0, 18);
  while (base.length < 3) base += 'user';
  return base.slice(0, 24);
};

export const validatePassword = (password) => {
  return typeof password === 'string' && password.length >= 8 && password.length <= 128;
};

const scryptOptions = { N: 16384, r: 8, p: 1, maxmem: 64 * 1024 * 1024 };

export const hashPassword = (password) => {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64, scryptOptions).toString('hex');
  return { salt, hash };
};

export const verifyPassword = (password, salt, expectedHash) => {
  try {
    const actual = crypto.scryptSync(password, salt, 64, scryptOptions);
    const expected = Buffer.from(expectedHash, 'hex');
    if (actual.length !== expected.length) return false;
    return crypto.timingSafeEqual(actual, expected);
  } catch {
    return false;
  }
};

const hashToken = (token) => crypto.createHash('sha256').update(token).digest('hex');

export const parseCookies = (req) => {
  const header = req.headers?.cookie || '';
  const cookies = {};
  header.split(';').forEach((part) => {
    const idx = part.indexOf('=');
    if (idx === -1) return;
    const key = part.slice(0, idx).trim();
    const value = part.slice(idx + 1).trim();
    if (key) {
      try {
        cookies[key] = decodeURIComponent(value);
      } catch {
        cookies[key] = value;
      }
    }
  });
  return cookies;
};

export const createSession = async (db, userId) => {
  const token = crypto.randomBytes(32).toString('hex');
  const tokenHash = hashToken(token);
  const now = Date.now();
  const expiresAt = now + SESSION_TTL_MS;
  await db.run('DELETE FROM sessions WHERE expires_at <= ?', [now]);
  await db.run('INSERT INTO sessions (token_hash, user_id, created_at, expires_at) VALUES (?, ?, ?, ?)',
    [tokenHash, userId, now, expiresAt]);
  return { token, expiresAt };
};

export const getSessionToken = (req) => parseCookies(req)[SESSION_COOKIE] || null;

export const destroySession = async (db, req) => {
  const token = getSessionToken(req);
  if (!token) return;
  await db.run('DELETE FROM sessions WHERE token_hash = ?', [hashToken(token)]);
};

// Logout from every other device but keep the current session active.
export const destroyOtherSessions = async (db, req) => {
  const token = getSessionToken(req);
  if (!token) return 0;
  const tokenHash = hashToken(token);
  const row = await db.get('SELECT user_id FROM sessions WHERE token_hash = ?', [tokenHash]);
  if (!row) return 0;
  const result = await db.run('DELETE FROM sessions WHERE user_id = ? AND token_hash != ?', [row.user_id, tokenHash]);
  return Number(result.changes) || 0;
};

// List the current user's active sessions. The raw token never leaves the
// server: only a short, non-reversible prefix of its hash is exposed as id.
export const listSessions = async (db, req) => {
  const token = getSessionToken(req);
  if (!token) return { sessions: [] };
  const currentHash = hashToken(token);
  const current = await db.get('SELECT user_id FROM sessions WHERE token_hash = ?', [currentHash]);
  if (!current) return { sessions: [] };
  const rows = await db.all(
    'SELECT token_hash, created_at, expires_at FROM sessions WHERE user_id = ? AND expires_at > ? ORDER BY created_at DESC',
    [current.user_id, Date.now()]
  );
  return {
    sessions: rows.map((row) => ({
      id: row.token_hash.slice(0, 12),
      createdAt: Number(row.created_at),
      expiresAt: Number(row.expires_at),
      current: row.token_hash === currentHash,
    })),
  };
};

// Revoke one session by its id prefix. The current session can only be ended
// through the normal logout endpoint.
export const revokeSession = async (db, req, sessionId) => {
  const token = getSessionToken(req);
  const prefix = String(sessionId || '').trim();
  if (!token || prefix.length < 8) return { ok: false, removed: 0 };
  const currentHash = hashToken(token);
  const current = await db.get('SELECT user_id FROM sessions WHERE token_hash = ?', [currentHash]);
  if (!current) return { ok: false, removed: 0 };
  const rows = await db.all('SELECT token_hash FROM sessions WHERE user_id = ?', [current.user_id]);
  const match = rows.find((row) => row.token_hash.startsWith(prefix) && row.token_hash !== currentHash);
  if (!match) return { ok: false, removed: 0 };
  const result = await db.run('DELETE FROM sessions WHERE token_hash = ?', [match.token_hash]);
  return { ok: true, removed: Number(result.changes) || 0 };
};

export const getAuthUser = async (db, req) => {
  const token = getSessionToken(req);
  if (!token) return null;
  const row = await db.get(`
    SELECT u.* FROM sessions s
    JOIN users u ON u.id = s.user_id
    WHERE s.token_hash = ? AND s.expires_at > ?
  `, [hashToken(token), Date.now()]);
  return row || null;
};

export const setSessionCookie = (req, res, token, expiresAt) => {
  const secure = req.headers?.['x-forwarded-proto'] === 'https' || Boolean(req.socket?.encrypted);
  const maxAge = Math.max(0, Math.floor((expiresAt - Date.now()) / 1000));
  const parts = [
    `${SESSION_COOKIE}=${token}`,
    'HttpOnly',
    'Path=/',
    'SameSite=Lax',
    `Max-Age=${maxAge}`,
  ];
  if (secure) parts.push('Secure');
  res.setHeader('Set-Cookie', parts.join('; '));
};

export const clearSessionCookie = (res) => {
  res.setHeader('Set-Cookie', `${SESSION_COOKIE}=; HttpOnly; Path=/; SameSite=Lax; Max-Age=0`);
};
