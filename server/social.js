import crypto from 'node:crypto';
import { CATEGORY_CONTENT } from '../src/data/categoryContent.js';
import { getLevelFromXP } from '../src/data/gamification.js';
import { httpError } from './state.js';

const now = () => Date.now();
const uid = (p = 'id') => `${p}_${crypto.randomUUID ? crypto.randomUUID() : crypto.randomBytes(8).toString('hex')}`;

const ONLINE_WINDOW_MS = 2 * 60 * 1000;
const DUEL_QUESTIONS = 10;
const DUEL_TIME_PER_QUESTION = 15;
const MAX_USERNAME_SEARCH = 20;

const DIFFICULTY = new Set(['easy', 'medium', 'hard']);

const normalizePair = (a, b) => (a < b ? [a, b] : [b, a]);

const toPublicUser = (row, lastSeenAt = null) => ({
  id: row.id,
  username: row.username,
  fullName: row.full_name || row.username,
  avatarUrl: row.avatar_url || null,
  xp: Number(row.xp) || 0,
  level: getLevelFromXP(Number(row.xp) || 0),
  lastSeenAt: lastSeenAt ? Number(lastSeenAt) : null,
  isOnline: lastSeenAt ? (now() - Number(lastSeenAt) <= ONLINE_WINDOW_MS) : false,
});

export const touchPresence = async (db, userId) => {
  const t = now();
  await db.run(
    `INSERT INTO user_presence (user_id, last_seen_at) VALUES (?, ?)
     ON CONFLICT(user_id) DO UPDATE SET last_seen_at = excluded.last_seen_at`,
    [userId, t]
  );
  return { ok: true, lastSeenAt: t };
};

export const searchUsers = async (db, userId, q) => {
  const term = String(q || '').trim().toLowerCase();
  if (term.length < 2) return { users: [] };
  const like = `%${term.replace(/[%_\\]/g, '')}%`;
  const rows = await db.all(
    `SELECT u.id, u.username, u.full_name, u.avatar_url, u.xp, p.last_seen_at
     FROM users u
     LEFT JOIN user_presence p ON p.user_id = u.id
     WHERE u.id != ? AND NOT EXISTS (
       SELECT 1 FROM user_blocks ub
       WHERE (ub.blocker_id = ? AND ub.blocked_id = u.id) OR (ub.blocker_id = u.id AND ub.blocked_id = ?)
     ) AND (LOWER(u.username) LIKE ? OR LOWER(u.full_name) LIKE ?)
     ORDER BY (CASE WHEN p.last_seen_at IS NULL THEN 0 ELSE p.last_seen_at END) DESC
     LIMIT ?`,
    [userId, userId, userId, like, like, MAX_USERNAME_SEARCH]
  );
  // annotate relationship
  const out = [];
  for (const row of rows) {
    const [a, b] = normalizePair(userId, row.id);
    const friendship = await db.get('SELECT 1 as ok FROM friendships WHERE user_a = ? AND user_b = ?', [a, b]);
    const outgoing = await db.get("SELECT id, status FROM friend_requests WHERE from_user_id = ? AND to_user_id = ? AND status = 'pending'", [userId, row.id]);
    const incoming = await db.get("SELECT id, status FROM friend_requests WHERE from_user_id = ? AND to_user_id = ? AND status = 'pending'", [row.id, userId]);
    out.push({
      ...toPublicUser(row, row.last_seen_at),
      relationship: friendship ? 'friend' : outgoing ? 'outgoing' : incoming ? 'incoming' : 'none',
      requestId: incoming?.id || outgoing?.id || null,
    });
  }
  return { users: out };
};

export const listFriends = async (db, userId) => {
  const rows = await db.all(
    `SELECT u.id, u.username, u.full_name, u.avatar_url, u.xp, u.snapshot_json, p.last_seen_at, f.created_at as friends_since
     FROM friendships f
     JOIN users u ON u.id = CASE WHEN f.user_a = ? THEN f.user_b ELSE f.user_a END
     LEFT JOIN user_presence p ON p.user_id = u.id
     WHERE f.user_a = ? OR f.user_b = ?
     ORDER BY COALESCE(p.last_seen_at, 0) DESC, (u.full_name || u.username) ASC`,
    [userId, userId, userId]
  );
  return {
    friends: rows.map((row) => {
      let claimedCount = 0;
      try {
        const snap = row.snapshot_json ? JSON.parse(row.snapshot_json) : null;
        claimedCount = Array.isArray(snap?.claimedAchievements) ? snap.claimedAchievements.length : 0;
      } catch { claimedCount = 0; }
      return { ...toPublicUser(row, row.last_seen_at), friendsSince: Number(row.friends_since) || 0, achievementsCount: claimedCount };
    })
  };
};

export const listFriendRequests = async (db, userId) => {
  const incoming = await db.all(
    `SELECT r.id, r.created_at, u.id as user_id, u.username, u.full_name, u.avatar_url, u.xp, p.last_seen_at
     FROM friend_requests r
     JOIN users u ON u.id = r.from_user_id
     LEFT JOIN user_presence p ON p.user_id = u.id
     WHERE r.to_user_id = ? AND r.status = 'pending'
     ORDER BY r.created_at DESC`,
    [userId]
  );
  const outgoing = await db.all(
    `SELECT r.id, r.created_at, u.id as user_id, u.username, u.full_name, u.avatar_url, u.xp, p.last_seen_at
     FROM friend_requests r
     JOIN users u ON u.id = r.to_user_id
     LEFT JOIN user_presence p ON p.user_id = u.id
     WHERE r.from_user_id = ? AND r.status = 'pending'
     ORDER BY r.created_at DESC`,
    [userId]
  );
  const mapRow = (r) => ({ id: r.id, createdAt: Number(r.created_at), user: toPublicUser({ id: r.user_id, username: r.username, full_name: r.full_name, avatar_url: r.avatar_url, xp: r.xp }, r.last_seen_at) });
  return { incoming: incoming.map(mapRow), outgoing: outgoing.map(mapRow) };
};

export const sendFriendRequest = async (db, userId, toUserId) => {
  if (!toUserId || toUserId === userId) throw httpError(400, 'invalid_target', 'Target tidak valid.');
  const target = await db.get('SELECT id FROM users WHERE id = ?', [toUserId]);
  if (!target) throw httpError(404, 'user_not_found', 'Pengguna tidak ditemukan.');
  if (await isBlockedBetween(db, userId, toUserId)) throw httpError(403, 'blocked', 'Tidak dapat mengirim permintaan pertemanan.');
  const [a, b] = normalizePair(userId, toUserId);
  const existingFriend = await db.get('SELECT 1 as ok FROM friendships WHERE user_a = ? AND user_b = ?', [a, b]);
  if (existingFriend) throw httpError(409, 'already_friends', 'Kalian sudah berteman.');

  const reversePending = await db.get("SELECT id FROM friend_requests WHERE from_user_id = ? AND to_user_id = ? AND status = 'pending'", [toUserId, userId]);
  if (reversePending) {
    // auto-accept reverse request
    return acceptFriendRequest(db, userId, reversePending.id);
  }

  const existing = await db.get('SELECT id, status FROM friend_requests WHERE from_user_id = ? AND to_user_id = ?', [userId, toUserId]);
  if (existing) {
    if (existing.status === 'pending') throw httpError(409, 'already_requested', 'Permintaan pertemanan sudah dikirim.');
    await db.run('UPDATE friend_requests SET status = ?, created_at = ?, responded_at = NULL WHERE id = ?', ['pending', now(), existing.id]);
    return { ok: true, requestId: existing.id, status: 'pending' };
  }

  const id = uid('fr');
  await db.run('INSERT INTO friend_requests (id, from_user_id, to_user_id, status, created_at) VALUES (?, ?, ?, ?, ?)', [id, userId, toUserId, 'pending', now()]);
  return { ok: true, requestId: id, status: 'pending' };
};

export const acceptFriendRequest = async (db, userId, requestId) => {
  const req = await db.get('SELECT * FROM friend_requests WHERE id = ?', [requestId]);
  if (!req || req.to_user_id !== userId || req.status !== 'pending') throw httpError(404, 'request_not_found', 'Permintaan tidak ditemukan.');
  const [a, b] = normalizePair(req.from_user_id, req.to_user_id);
  const t = now();
  await db.transaction(async (tx) => {
    await tx.run('UPDATE friend_requests SET status = ?, responded_at = ? WHERE id = ?', ['accepted', t, requestId]);
    await tx.run('INSERT OR IGNORE INTO friendships (user_a, user_b, created_at) VALUES (?, ?, ?)', [a, b, t]);
  });
  return { ok: true, status: 'accepted' };
};

export const declineFriendRequest = async (db, userId, requestId) => {
  const req = await db.get('SELECT * FROM friend_requests WHERE id = ?', [requestId]);
  if (!req || req.to_user_id !== userId || req.status !== 'pending') throw httpError(404, 'request_not_found', 'Permintaan tidak ditemukan.');
  await db.run('UPDATE friend_requests SET status = ?, responded_at = ? WHERE id = ?', ['declined', now(), requestId]);
  return { ok: true, status: 'declined' };
};

export const removeFriend = async (db, userId, friendId) => {
  const [a, b] = normalizePair(userId, friendId);
  await db.run('DELETE FROM friendships WHERE user_a = ? AND user_b = ?', [a, b]);
  return { ok: true };
};

// ---------- BLOCKING ----------

const isBlockedBetween = async (db, a, b) => Boolean(await db.get(
  'SELECT 1 FROM user_blocks WHERE (blocker_id = ? AND blocked_id = ?) OR (blocker_id = ? AND blocked_id = ?)',
  [a, b, b, a]
));

export const blockUser = async (db, userId, targetId) => {
  if (!targetId || targetId === userId) throw httpError(400, 'invalid_target', 'Target tidak valid.');
  const target = await db.get('SELECT id FROM users WHERE id = ?', [targetId]);
  if (!target) throw httpError(404, 'user_not_found', 'Pengguna tidak ditemukan.');
  const [a, b] = normalizePair(userId, targetId);
  const t = now();
  await db.transaction(async (tx) => {
    await tx.run('INSERT OR REPLACE INTO user_blocks (blocker_id, blocked_id, created_at) VALUES (?, ?, ?)', [userId, targetId, t]);
    // Blocking also ends the friendship and any pending request/duel between them.
    await tx.run('DELETE FROM friendships WHERE user_a = ? AND user_b = ?', [a, b]);
    await tx.run('DELETE FROM friend_requests WHERE (from_user_id = ? AND to_user_id = ?) OR (from_user_id = ? AND to_user_id = ?)', [userId, targetId, targetId, userId]);
    await tx.run("DELETE FROM duels WHERE status = 'pending' AND ((challenger_id = ? AND opponent_id = ?) OR (challenger_id = ? AND opponent_id = ?))", [userId, targetId, targetId, userId]);
  });
  return { ok: true };
};

export const unblockUser = async (db, userId, targetId) => {
  await db.run('DELETE FROM user_blocks WHERE blocker_id = ? AND blocked_id = ?', [userId, targetId]);
  return { ok: true };
};

export const listBlockedUsers = async (db, userId) => {
  const rows = await db.all(
    `SELECT u.id, u.username, u.full_name, u.avatar_url, u.xp, ub.created_at
     FROM user_blocks ub
     JOIN users u ON u.id = ub.blocked_id
     WHERE ub.blocker_id = ?
     ORDER BY ub.created_at DESC`,
    [userId]
  );
  return { blocked: rows.map((row) => ({ ...toPublicUser(row), blockedAt: Number(row.created_at) })) };
};

// ---------- REPORTING ----------

const REPORT_REASONS = new Set(['harassment', 'spam', 'inappropriate', 'impersonation', 'other']);
const REPORT_WINDOW_MS = 24 * 60 * 60 * 1000;

export const reportUser = async (db, userId, targetId, input = {}) => {
  if (!targetId || targetId === userId) throw httpError(400, 'invalid_target', 'Target tidak valid.');
  const reason = String(input.reason || '').trim();
  if (!REPORT_REASONS.has(reason)) throw httpError(400, 'invalid_reason', 'Alasan laporan tidak valid.');
  const details = String(input.details || '').trim().slice(0, 500);
  const target = await db.get('SELECT id FROM users WHERE id = ?', [targetId]);
  if (!target) throw httpError(404, 'user_not_found', 'Pengguna tidak ditemukan.');

  // Satu laporan per pasangan pelapor-target dalam 24 jam mencegah spam.
  const recent = await db.get(
    'SELECT created_at FROM user_reports WHERE reporter_id = ? AND reported_id = ? AND created_at > ? ORDER BY created_at DESC LIMIT 1',
    [userId, targetId, now() - REPORT_WINDOW_MS]
  );
  if (recent) return { ok: true, alreadyReported: true };

  await db.run(
    'INSERT INTO user_reports (id, reporter_id, reported_id, reason, details, created_at) VALUES (?, ?, ?, ?, ?, ?)',
    [uid('report'), userId, targetId, reason, details || null, now()]
  );
  return { ok: true, alreadyReported: false };
};

export const listReports = async (db, userId) => {
  const user = await db.get('SELECT role FROM users WHERE id = ?', [userId]);
  if (!user || user.role !== 'admin') throw httpError(403, 'forbidden', 'Khusus admin.');
  const rows = await db.all(
    `SELECT r.id, r.reason, r.details, r.created_at, r.reported_id,
            u.username AS reported_username, u.full_name AS reported_full_name,
            rep.username AS reporter_username, rr.resolved_at
     FROM user_reports r
     JOIN users u ON u.id = r.reported_id
     JOIN users rep ON rep.id = r.reporter_id
     LEFT JOIN report_resolutions rr ON rr.report_id = r.id
     ORDER BY (rr.resolved_at IS NULL) DESC, r.created_at DESC
     LIMIT 200`
  );
  return {
    reports: rows.map((row) => ({
      id: row.id,
      reason: row.reason,
      details: row.details || '',
      createdAt: Number(row.created_at),
      resolvedAt: row.resolved_at ? Number(row.resolved_at) : null,
      reportedUser: { id: row.reported_id, username: row.reported_username, fullName: row.reported_full_name || row.reported_username },
      reporterUsername: row.reporter_username,
    })),
  };
};

export const resolveReport = async (db, userId, reportId) => {
  const user = await db.get('SELECT role FROM users WHERE id = ?', [userId]);
  if (!user || user.role !== 'admin') throw httpError(403, 'forbidden', 'Khusus admin.');
  const report = await db.get('SELECT id FROM user_reports WHERE id = ?', [reportId]);
  if (!report) throw httpError(404, 'report_not_found', 'Laporan tidak ditemukan.');
  const resolvedAt = now();
  await db.run('INSERT OR REPLACE INTO report_resolutions (report_id, resolver_id, resolved_at) VALUES (?, ?, ?)',
    [reportId, userId, resolvedAt]);
  return { ok: true, resolvedAt };
};

// ---------- DUEL ----------

const makeMathPool = () => {
  const pool = [];
  const rand = (min,max)=>Math.floor(Math.random()*(max-min+1))+min;
  const shuffleLocal = (arr)=>{ const a=[...arr]; for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]];} return a; };
  const makeOptions = (answer) => {
    const set = new Set([answer]);
    while (set.size < 4) {
      const delta = rand(-10, 10) || 1;
      const v = Math.max(0, answer + delta * rand(1,3));
      set.add(v);
    }
    const opts = shuffleLocal([...set]);
    return { options: opts.map(String), answerIndex: opts.indexOf(answer) };
  };
  // multiplication
  for (let i=0;i<20;i++){ const a=rand(2,12), b=rand(2,12), ans=a*b; const {options,answerIndex}=makeOptions(ans); pool.push({questionId:`matematika:mul:${i}:${a}x${b}`, prompt:`Berapa hasil dari ${a} × ${b}?`, options, answerIndex, explanation:`${a} × ${b} = ${ans}.`}); }
  // addition/subtraction
  for (let i=0;i<15;i++){ const a=rand(10,99), b=rand(10,99), ans=a+b; const {options,answerIndex}=makeOptions(ans); pool.push({questionId:`matematika:add:${i}:${a}+${b}`, prompt:`Berapa hasil dari ${a} + ${b}?`, options, answerIndex, explanation:`${a} + ${b} = ${ans}.`}); }
  for (let i=0;i<15;i++){ const a=rand(20,99), b=rand(1,a), ans=a-b; const {options,answerIndex}=makeOptions(ans); pool.push({questionId:`matematika:sub:${i}:${a}-${b}`, prompt:`Berapa hasil dari ${a} - ${b}?`, options, answerIndex, explanation:`${a} - ${b} = ${ans}.`}); }
  // division exact
  for (let i=0;i<10;i++){ const b=rand(2,12), ans=rand(2,12), a=b*ans; const {options,answerIndex}=makeOptions(ans); pool.push({questionId:`matematika:div:${i}:${a}/${b}`, prompt:`Berapa hasil dari ${a} ÷ ${b}?`, options, answerIndex, explanation:`${a} ÷ ${b} = ${ans} karena ${b} × ${ans} = ${a}.`}); }
  return pool;
};

const getQuestionPool = (categoryId) => {
  if (categoryId === 'matematika') return makeMathPool();
  const cat = CATEGORY_CONTENT[categoryId];
  if (!cat?.modules) return [];
  const pool = [];
  Object.entries(cat.modules).forEach(([moduleId, mod]) => {
    (mod.quiz || []).forEach((q, idx) => {
      if (!q || !Array.isArray(q.options) || typeof q.answer !== 'number') return;
      pool.push({
        questionId: `${categoryId}:${moduleId}:${idx}`,
        prompt: q.q,
        options: q.options,
        answerIndex: q.answer,
        explanation: q.explain || '',
      });
    });
  });
  return pool;
};

const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const duelPublicState = async (db, duelId, userId) => {
  const duel = await db.get('SELECT * FROM duels WHERE id = ?', [duelId]);
  if (!duel) return null;
  if (duel.challenger_id !== userId && duel.opponent_id !== userId) return null;
  const playersQuery = `SELECT dp.*, u.username, u.full_name, u.avatar_url, u.xp, p.last_seen_at
     FROM duel_players dp JOIN users u ON u.id = dp.user_id LEFT JOIN user_presence p ON p.user_id = u.id
     WHERE dp.duel_id = ? ORDER BY CASE WHEN dp.user_id = ? THEN 0 ELSE 1 END`;
  let players = await db.all(playersQuery, [duelId, duel.challenger_id]);
  const answers = await db.all('SELECT user_id, question_index, selected_index, is_correct, answered_at FROM duel_answers WHERE duel_id = ? ORDER BY question_index ASC, answered_at ASC', [duelId]);
  const questions = await db.all('SELECT question_index, question_id, prompt, options_json, answer_index, explanation FROM duel_questions WHERE duel_id = ? ORDER BY question_index ASC', [duelId]);
  const total = Number(duel.question_count) || DUEL_QUESTIONS;
  const nowMs = now();
  const elapsedPerQ = duel.started_at ? Math.floor((nowMs - Number(duel.started_at)) / 1000) : 0;
  let currentIndex = duel.status === 'active' ? Math.min(total - 1, Math.max(0, Math.floor(elapsedPerQ / Number(duel.time_per_question || DUEL_TIME_PER_QUESTION)))) : Number(duel.current_index || 0);

  let status = duel.status;
  let winnerId = duel.winner_id;
  let finishedAt = duel.finished_at;
  if (status === 'active') {
    const totalDuration = total * Number(duel.time_per_question || DUEL_TIME_PER_QUESTION);
    const allAnswered = players.length === 2 && players.every((p) => {
      const count = answers.filter((a) => a.user_id === p.user_id).length;
      return count >= total;
    });
    if (allAnswered || (duel.started_at && elapsedPerQ >= totalDuration + 2)) {
      const fin = await finishDuelInternal(db, duelId);
      status = fin.status; winnerId = fin.winnerId; finishedAt = fin.finishedAt;
      if (status === 'finished') {
        // Rewards and final scores were written by finishDuelInternal after
        // the initial read above, so reload the player rows before serializing.
        currentIndex = total - 1;
        players = await db.all(playersQuery, [duelId, duel.challenger_id]);
      }
    }
  }

  const playersOut = players.map((p) => {
    const mine = p.user_id === userId;
    const pAnswers = answers.filter((a) => a.user_id === p.user_id);
    return {
      userId: p.user_id,
      username: p.username,
      fullName: p.full_name || p.username,
      avatarUrl: p.avatar_url || null,
      xp: Number(p.xp) || 0,
      level: getLevelFromXP(Number(p.xp) || 0),
      isOnline: p.last_seen_at ? (nowMs - Number(p.last_seen_at) <= ONLINE_WINDOW_MS) : false,
      score: Number(p.score) || 0,
      correctCount: Number(p.correct_count) || 0,
      answeredCount: pAnswers.length,
      rewardXP: Number(p.reward_xp) || 0,
      rewardCoins: Number(p.reward_coins) || 0,
      rewardClaimed: Boolean(p.reward_claimed_at),
      isMe: mine,
    };
  });

  const myAnswered = new Set(answers.filter((a) => a.user_id === userId).map((a) => Number(a.question_index)));
  const questionsOut = questions.map((q) => {
    const idx = Number(q.question_index);
    const reveal = status === 'finished' || myAnswered.has(idx);
    const myAnswer = answers.find((a) => a.user_id === userId && Number(a.question_index) === idx);
    return {
      index: idx,
      questionId: q.question_id,
      prompt: q.prompt,
      options: JSON.parse(q.options_json),
      answered: Boolean(myAnswer),
      selectedIndex: myAnswer ? (myAnswer.selected_index == null ? null : Number(myAnswer.selected_index)) : null,
      correctIndex: reveal ? Number(q.answer_index) : null,
      explanation: reveal ? (q.explanation || '') : null,
      isCorrect: myAnswer ? Boolean(myAnswer.is_correct) : null,
    };
  });

  return {
    duel: {
      id: duel.id,
      challengerId: duel.challenger_id,
      opponentId: duel.opponent_id,
      categoryId: duel.category_id,
      difficulty: duel.difficulty,
      status,
      questionCount: total,
      timePerQuestion: Number(duel.time_per_question || DUEL_TIME_PER_QUESTION),
      createdAt: Number(duel.created_at),
      startedAt: duel.started_at ? Number(duel.started_at) : null,
      finishedAt: finishedAt ? Number(finishedAt) : null,
      winnerId: winnerId || null,
      currentIndex,
      serverTime: nowMs,
    },
    players: playersOut,
    questions: questionsOut,
  };
};


export const createDuelInvite = async (db, userId, input = {}) => {
  const opponentId = String(input.opponentId || '').trim();
  const categoryId = String(input.categoryId || 'matematika').trim();
  const difficulty = String(input.difficulty || 'easy').trim().toLowerCase();
  if (!opponentId || opponentId === userId) throw httpError(400, 'invalid_target', 'Lawan tidak valid.');
  if (!DIFFICULTY.has(difficulty)) throw httpError(400, 'invalid_difficulty', 'Kesulitan tidak valid.');
  if (await isBlockedBetween(db, userId, opponentId)) throw httpError(403, 'blocked', 'Tidak dapat menantang pengguna ini.');
  const [a, b] = normalizePair(userId, opponentId);
  const friend = await db.get('SELECT 1 as ok FROM friendships WHERE user_a = ? AND user_b = ?', [a, b]);
  if (!friend) throw httpError(403, 'not_friend', 'Hanya bisa menantang teman.');

  const pending = await db.get("SELECT id FROM duels WHERE status = 'pending' AND ((challenger_id = ? AND opponent_id = ?) OR (challenger_id = ? AND opponent_id = ?))", [userId, opponentId, opponentId, userId]);
  if (pending) throw httpError(409, 'duel_pending', 'Sudah ada undangan duel yang menunggu.');

  const pool = getQuestionPool(categoryId);
  if (pool.length < 5) throw httpError(400, 'not_enough_questions', 'Soal untuk kategori ini belum cukup.');
  const picked = shuffle(pool).slice(0, Math.min(DUEL_QUESTIONS, pool.length));
  const duelId = uid('duel');
  const t = now();

  await db.transaction(async (tx) => {
    await tx.run(
      'INSERT INTO duels (id, challenger_id, opponent_id, category_id, difficulty, status, question_count, time_per_question, created_at, current_index) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [duelId, userId, opponentId, categoryId, difficulty, 'pending', picked.length, DUEL_TIME_PER_QUESTION, t, 0]
    );
    await tx.run('INSERT INTO duel_players (duel_id, user_id) VALUES (?, ?)', [duelId, userId]);
    await tx.run('INSERT INTO duel_players (duel_id, user_id) VALUES (?, ?)', [duelId, opponentId]);
    for (let i = 0; i < picked.length; i++) {
      const q = picked[i];
      await tx.run(
        'INSERT INTO duel_questions (duel_id, question_index, question_id, prompt, options_json, answer_index, explanation) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [duelId, i, q.questionId, q.prompt, JSON.stringify(q.options), q.answerIndex, q.explanation]
      );
    }
  });

  return { ok: true, duelId };
};

export const acceptDuel = async (db, userId, duelId) => {
  const duel = await db.get('SELECT * FROM duels WHERE id = ?', [duelId]);
  if (!duel || duel.opponent_id !== userId) throw httpError(404, 'duel_not_found', 'Undangan duel tidak ditemukan.');
  if (duel.status !== 'pending') throw httpError(409, 'duel_not_pending', 'Undangan duel sudah diproses.');
  const result = await db.run('UPDATE duels SET status = ?, started_at = ? WHERE id = ? AND status = ?', ['active', now(), duelId, 'pending']);
  if (!result.changes) throw httpError(409, 'duel_not_pending', 'Undangan duel sudah diproses.');
  return { ok: true, duelId };
};

export const rejectDuel = async (db, userId, duelId) => {
  const duel = await db.get('SELECT * FROM duels WHERE id = ?', [duelId]);
  if (!duel || duel.opponent_id !== userId) throw httpError(404, 'duel_not_found', 'Undangan duel tidak ditemukan.');
  if (duel.status !== 'pending') throw httpError(409, 'duel_not_pending', 'Undangan duel sudah diproses.');
  const result = await db.run('UPDATE duels SET status = ?, finished_at = ? WHERE id = ? AND status = ?', ['rejected', now(), duelId, 'pending']);
  if (!result.changes) throw httpError(409, 'duel_not_pending', 'Undangan duel sudah diproses.');
  return { ok: true, duelId };
};

async function finishDuelInternal(db, duelId) {
  return db.transaction(async (tx) => {
    const duel = await tx.get('SELECT * FROM duels WHERE id = ?', [duelId]);
    if (!duel) throw httpError(404, 'duel_not_found', 'Duel tidak ditemukan.');
    if (duel.status === 'finished' || duel.status === 'rejected') {
      return { status: duel.status, winnerId: duel.winner_id, finishedAt: duel.finished_at };
    }

    const players = await tx.all('SELECT * FROM duel_players WHERE duel_id = ? ORDER BY user_id ASC', [duelId]);
    const answers = await tx.all('SELECT user_id, is_correct FROM duel_answers WHERE duel_id = ?', [duelId]);
    const scoreMap = new Map();
    for (const p of players) scoreMap.set(p.user_id, { score: 0, correct: 0 });
    for (const a of answers) {
      const entry = scoreMap.get(a.user_id);
      if (!entry) continue;
      if (Number(a.is_correct) === 1) { entry.correct += 1; entry.score += 10; }
    }
    // deterministic tie-break: higher score, then higher correct, then earlier? use challenger as stable fallback only if equal
    const p1 = players[0];
    const p2 = players[1];
    const s1 = scoreMap.get(p1.user_id) || { score: 0, correct: 0 };
    const s2 = p2 ? (scoreMap.get(p2.user_id) || { score: 0, correct: 0 }) : { score: 0, correct: 0 };
    let winnerId = null;
    if (!p2) winnerId = p1.user_id;
    else if (s1.score > s2.score) winnerId = p1.user_id;
    else if (s2.score > s1.score) winnerId = p2.user_id;
    else winnerId = null; // draw

    const finishedAt = now();
    const diffMult = duel.difficulty === 'hard' ? 1.3 : duel.difficulty === 'medium' ? 1.1 : 1;

    for (const p of players) {
      const s = scoreMap.get(p.user_id) || { score: 0, correct: 0 };
      const isWinner = winnerId && p.user_id === winnerId;
      const isDraw = !winnerId;
      const baseXP = 20 + s.correct * 5;
      const outcomeXP = isWinner ? 40 : isDraw ? 20 : 10;
      const rewardXP = Math.round((baseXP + outcomeXP) * diffMult);
      const rewardCoins = Math.round((isWinner ? 20 : isDraw ? 10 : 5) + s.correct * 2);

      await tx.run('UPDATE duel_players SET score = ?, correct_count = ? WHERE duel_id = ? AND user_id = ?', [s.score, s.correct, duelId, p.user_id]);

      // award once
      if (!p.reward_claimed_at) {
        await tx.run('UPDATE duel_players SET reward_claimed_at = ?, reward_xp = ?, reward_coins = ? WHERE duel_id = ? AND user_id = ? AND reward_claimed_at IS NULL', [finishedAt, rewardXP, rewardCoins, duelId, p.user_id]);
        const row = await tx.get('SELECT base_xp, claimed_xp, xp FROM users WHERE id = ?', [p.user_id]);
        if (row) {
          const newBase = (Number(row.base_xp) || 0) + rewardXP;
          const newTotal = newBase + (Number(row.claimed_xp) || 0);
          await tx.run('UPDATE users SET base_xp = ?, xp = ?, updated_at = ? WHERE id = ?', [newBase, newTotal, finishedAt, p.user_id]);
        }
      }
    }

    await tx.run('UPDATE duels SET status = ?, finished_at = ?, winner_id = ?, current_index = ? WHERE id = ?', ['finished', finishedAt, winnerId, Number(duel.question_count) - 1, duelId]);
    return { status: 'finished', winnerId, finishedAt };
  });
};

export const submitDuelAnswer = async (db, userId, duelId, payload = {}) => {
  const duel = await db.get('SELECT * FROM duels WHERE id = ?', [duelId]);
  if (!duel) throw httpError(404, 'duel_not_found', 'Duel tidak ditemukan.');
  if (duel.challenger_id !== userId && duel.opponent_id !== userId) throw httpError(403, 'forbidden', 'Bukan peserta duel.');
  if (duel.status !== 'active') throw httpError(409, 'duel_not_active', 'Duel tidak sedang aktif.');

  const questionIndex = Number(payload.questionIndex);
  const total = Number(duel.question_count);
  if (!Number.isInteger(questionIndex) || questionIndex < 0 || questionIndex >= total) throw httpError(400, 'invalid_question', 'Soal tidak valid.');

  const nowMs = now();
  const qStart = Number(duel.started_at) + questionIndex * Number(duel.time_per_question) * 1000;
  const qEnd = qStart + Number(duel.time_per_question) * 1000;
  // allow small grace
  if (nowMs < qStart - 2000) throw httpError(409, 'too_early', 'Soal belum dimulai.');
  const timedOut = nowMs > qEnd + 2000;

  const selectedIndex = payload.selectedIndex == null ? null : Number(payload.selectedIndex);
  const q = await db.get('SELECT answer_index, options_json FROM duel_questions WHERE duel_id = ? AND question_index = ?', [duelId, questionIndex]);
  if (!q) throw httpError(404, 'question_not_found', 'Soal tidak ditemukan.');
  if (selectedIndex !== null) {
    let optionCount = 4;
    try {
      const options = JSON.parse(q.options_json);
      if (Array.isArray(options) && options.length > 0) optionCount = options.length;
    } catch { /* fall back to 4 options */ }
    if (!Number.isInteger(selectedIndex) || selectedIndex < 0 || selectedIndex >= optionCount) {
      throw httpError(400, 'invalid_answer', 'Jawaban tidak valid.');
    }
  }

  const isCorrect = !timedOut && selectedIndex !== null && Number(selectedIndex) === Number(q.answer_index);

  try {
    await db.run(
      'INSERT INTO duel_answers (duel_id, user_id, question_index, selected_index, is_correct, answered_at) VALUES (?, ?, ?, ?, ?, ?)',
      [duelId, userId, questionIndex, timedOut ? null : selectedIndex, isCorrect ? 1 : 0, nowMs]
    );
  } catch (error) {
    if (/UNIQUE|CONSTRAINT/i.test(String(error?.message || ''))) {
      // duplicate submission - ignore and return current state
    } else {
      throw error;
    }
  }

  // update score snapshot on player row
  const answers = await db.all('SELECT is_correct FROM duel_answers WHERE duel_id = ? AND user_id = ?', [duelId, userId]);
  const correct = answers.filter((a) => Number(a.is_correct) === 1).length;
  await db.run('UPDATE duel_players SET score = ?, correct_count = ? WHERE duel_id = ? AND user_id = ?', [correct * 10, correct, duelId, userId]);

  // maybe finish
  const players = await db.all('SELECT user_id FROM duel_players WHERE duel_id = ?', [duelId]);
  const counts = await Promise.all(players.map(async (p) => {
    const row = await db.get('SELECT COUNT(*) as c FROM duel_answers WHERE duel_id = ? AND user_id = ?', [duelId, p.user_id]);
    return Number(row?.c || 0);
  }));
  const allDone = counts.length === 2 && counts.every((c) => c >= total);
  if (allDone) await finishDuelInternal(db, duelId);

  const state = await duelPublicState(db, duelId, userId);
  return { ok: true, state };
};

export const getDuelState = async (db, userId, duelId) => {
  const state = await duelPublicState(db, duelId, userId);
  if (!state) throw httpError(404, 'duel_not_found', 'Duel tidak ditemukan.');
  return state;
};

export const listDuels = async (db, userId) => {
  const rows = await db.all(
    `SELECT d.*, 
      uc.username as chal_username, uc.full_name as chal_name, uc.avatar_url as chal_avatar,
      uo.username as opp_username, uo.full_name as opp_name, uo.avatar_url as opp_avatar
     FROM duels d
     JOIN users uc ON uc.id = d.challenger_id
     JOIN users uo ON uo.id = d.opponent_id
     WHERE d.challenger_id = ? OR d.opponent_id = ?
     ORDER BY d.created_at DESC LIMIT 30`,
    [userId, userId]
  );
  const items = [];
  for (const d of rows) {
    const myRow = await db.get('SELECT score, correct_count, reward_xp, reward_coins FROM duel_players WHERE duel_id = ? AND user_id = ?', [d.id, userId]);
    const oppId = d.challenger_id === userId ? d.opponent_id : d.challenger_id;
    const oppRow = await db.get('SELECT score, correct_count FROM duel_players WHERE duel_id = ? AND user_id = ?', [d.id, oppId]);
    items.push({
      id: d.id,
      status: d.status,
      categoryId: d.category_id,
      difficulty: d.difficulty,
      createdAt: Number(d.created_at),
      finishedAt: d.finished_at ? Number(d.finished_at) : null,
      winnerId: d.winner_id || null,
      isChallenger: d.challenger_id === userId,
      opponent: {
        id: oppId,
        username: d.challenger_id === userId ? d.opp_username : d.chal_username,
        fullName: d.challenger_id === userId ? (d.opp_name || d.opp_username) : (d.chal_name || d.chal_username),
        avatarUrl: d.challenger_id === userId ? d.opp_avatar : d.chal_avatar,
      },
      myScore: Number(myRow?.score || 0),
      myCorrect: Number(myRow?.correct_count || 0),
      oppScore: Number(oppRow?.score || 0),
      oppCorrect: Number(oppRow?.correct_count || 0),
      rewardXP: Number(myRow?.reward_xp || 0),
      rewardCoins: Number(myRow?.reward_coins || 0),
      questionCount: Number(d.question_count || 0),
    });
  }
  const wins = items.filter((d) => d.status === 'finished' && d.winnerId === userId).length;
  const losses = items.filter((d) => d.status === 'finished' && d.winnerId && d.winnerId !== userId).length;
  const draws = items.filter((d) => d.status === 'finished' && !d.winnerId).length;
  return { duels: items, summary: { total: items.filter((d) => d.status === 'finished').length, wins, losses, draws, winRate: (wins + losses) > 0 ? Math.round((wins / (wins + losses)) * 100) : 0 } };
};

export const listNotifications = async (db, userId) => {
  const requests = await db.all(
    `SELECT r.id, r.created_at, u.id as user_id, u.username, u.full_name, u.avatar_url
     FROM friend_requests r JOIN users u ON u.id = r.from_user_id
     WHERE r.to_user_id = ? AND r.status = 'pending' ORDER BY r.created_at DESC LIMIT 20`,
    [userId]
  );
  const invites = await db.all(
    `SELECT d.id, d.created_at, d.category_id, d.difficulty, u.id as user_id, u.username, u.full_name, u.avatar_url
     FROM duels d JOIN users u ON u.id = d.challenger_id
     WHERE d.opponent_id = ? AND d.status = 'pending' ORDER BY d.created_at DESC LIMIT 20`,
    [userId]
  );
  return {
    friendRequests: requests.map((r) => ({ id: r.id, createdAt: Number(r.created_at), from: { id: r.user_id, username: r.username, fullName: r.full_name || r.username, avatarUrl: r.avatar_url || null } })),
    duelInvites: invites.map((d) => ({ id: d.id, createdAt: Number(d.created_at), categoryId: d.category_id, difficulty: d.difficulty, from: { id: d.user_id, username: d.username, fullName: d.full_name || d.username, avatarUrl: d.avatar_url || null } })),
  };
};
