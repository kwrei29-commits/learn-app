// Authoritative user state and achievement claim logic.
// The same evaluation function is imported by the browser, so rules cannot drift.
import { ACHIEVEMENTS, getLevelFromXP, evaluateAchievement } from '../src/data/gamification.js';

const MAX_SNAPSHOT_BYTES = 300 * 1024;
const ACHIEVEMENT_INDEX = new Map(ACHIEVEMENTS.map((achievement) => [achievement.id, achievement]));

export const httpError = (status, code, message) => {
  const error = new Error(message || code);
  error.status = status;
  error.code = code;
  return error;
};

const safeInt = (value) => {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : 0;
};

const getClaimRows = async (db, userId) => {
  const rows = await db.all(
    'SELECT achievement_id, reward_xp, claimed_at FROM achievement_claims WHERE user_id = ? ORDER BY claimed_at ASC, achievement_id ASC',
    [userId]
  );
  return rows.map((row) => ({
    id: row.achievement_id,
    rewardXP: Number(row.reward_xp) || 0,
    claimedAt: Number(row.claimed_at) || 0,
  }));
};

export const sanitizeSnapshot = (input) => {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw httpError(400, 'invalid_snapshot', 'Snapshot progres tidak valid');
  }
  let raw;
  try {
    raw = JSON.stringify(input);
  } catch {
    throw httpError(400, 'invalid_snapshot', 'Snapshot progres tidak dapat disimpan');
  }
  if (raw.length > MAX_SNAPSHOT_BYTES) {
    throw httpError(413, 'snapshot_too_large', 'Snapshot progres terlalu besar');
  }

  const snapshot = JSON.parse(raw);
  if (!snapshot.modules || typeof snapshot.modules !== 'object' || Array.isArray(snapshot.modules)) {
    snapshot.modules = {};
  }
  if (!Array.isArray(snapshot.recentActivity)) snapshot.recentActivity = [];
  if (!Array.isArray(snapshot.answerWindow)) snapshot.answerWindow = [];
  if (!snapshot.flags || typeof snapshot.flags !== 'object' || Array.isArray(snapshot.flags)) snapshot.flags = {};
  if (!Array.isArray(snapshot.achievements)) snapshot.achievements = [];

  // Keep only bounded, finite numeric values for fields used by the evaluator.
  ['xp', 'level', 'totalQuestions', 'correctAnswers', 'wrongAnswers', 'bestStreak', 'currentStreak', 'dailyStreak', 'weekendQuestions', 'achievementClaimXP']
    .forEach((key) => {
      snapshot[key] = safeInt(snapshot[key]);
    });
  return snapshot;
};

const composeSnapshot = (row, claims) => {
  if (!row.snapshot_json) return null;
  let base;
  try {
    base = JSON.parse(row.snapshot_json);
  } catch {
    base = null;
  }
  if (!base || typeof base !== 'object' || Array.isArray(base)) return null;

  const xp = Number(row.xp) || 0;
  return {
    ...base,
    username: row.full_name || row.username,
    xp,
    level: getLevelFromXP(xp),
    achievementClaimXP: Number(row.claimed_xp) || 0,
    claimedAchievements: claims,
    // The database column is authoritative for account avatars; local/snapshot
    // values can never override or erase the saved avatar.
    avatar: row.avatar_url || null,
  };
};

const buildAchievementSummary = (snapshot, claims) => {
  const claimMap = new Map(claims.map((claim) => [claim.id, claim]));
  return ACHIEVEMENTS.map((achievement) => {
    const claim = claimMap.get(achievement.id);
    const evaluation = snapshot
      ? evaluateAchievement(snapshot, achievement)
      : { progressPercent: 0, eligible: false };
    const claimed = Boolean(claim);
    return {
      id: achievement.id,
      progressPercent: claimed ? 100 : evaluation.progressPercent,
      eligible: claimed || evaluation.eligible,
      claimed,
      claimedAt: claim?.claimedAt ?? null,
      status: claimed ? 'claimed' : (evaluation.eligible ? 'ready' : 'in_progress'),
    };
  });
};

export const pickServerState = (state) => ({
  xp: state.xp,
  level: state.level,
  claimedXP: state.claimedXP,
  claims: state.claims,
  achievements: state.achievements,
});

// Hapus akun beserta seluruh data terkait. Dilakukan eksplisit per tabel agar
// tetap benar meski foreign keys tidak aktif (misalnya pada sebagian setup libSQL).
export const deleteAccount = async (db, userId) => {
  await db.transaction(async (tx) => {
    await tx.run('DELETE FROM duel_answers WHERE user_id = ?', [userId]);
    await tx.run('DELETE FROM duel_players WHERE user_id = ?', [userId]);
    await tx.run('DELETE FROM duel_questions WHERE duel_id IN (SELECT id FROM duels WHERE challenger_id = ? OR opponent_id = ?)', [userId, userId]);
    await tx.run('DELETE FROM duels WHERE challenger_id = ? OR opponent_id = ?', [userId, userId]);
    await tx.run('DELETE FROM friend_requests WHERE from_user_id = ? OR to_user_id = ?', [userId, userId]);
    await tx.run('DELETE FROM friendships WHERE user_a = ? OR user_b = ?', [userId, userId]);
    await tx.run('DELETE FROM user_blocks WHERE blocker_id = ? OR blocked_id = ?', [userId, userId]);
    await tx.run('DELETE FROM user_reports WHERE reporter_id = ? OR reported_id = ?', [userId, userId]);
    await tx.run('DELETE FROM report_resolutions WHERE resolver_id = ?', [userId]);
    await tx.run('DELETE FROM user_presence WHERE user_id = ?', [userId]);
    await tx.run('DELETE FROM quiz_claims WHERE user_id = ?', [userId]);
    await tx.run('DELETE FROM achievement_claims WHERE user_id = ?', [userId]);
    await tx.run('DELETE FROM sessions WHERE user_id = ?', [userId]);
    await tx.run('DELETE FROM avatars WHERE user_id = ?', [userId]);
    await tx.run('DELETE FROM users WHERE id = ?', [userId]);
  });
};

export const getUserState = async (db, userId) => {
  const row = await db.get('SELECT * FROM users WHERE id = ?', [userId]);
  if (!row) return null;
  const claims = await getClaimRows(db, userId);
  const snapshot = composeSnapshot(row, claims);
  return {
    user: {
      id: row.id,
      username: row.username,
      fullName: row.full_name || row.username,
      email: row.email || null,
      role: row.role,
      createdAt: Number(row.created_at),
      avatarUrl: row.avatar_url || null,
    },
    xp: Number(row.xp) || 0,
    level: getLevelFromXP(Number(row.xp) || 0),
    claimedXP: Number(row.claimed_xp) || 0,
    claims,
    snapshot,
    hasSnapshot: Boolean(row.snapshot_json),
    achievements: buildAchievementSummary(snapshot, claims),
  };
};

// Persist a client progress snapshot. Server-managed claim rewards can never be
// overwritten by a stale client: total XP = max(server base, client base) + claimed XP.
export const saveProgressSnapshot = async (db, userId, rawSnapshot) => {
  const snapshot = sanitizeSnapshot(rawSnapshot);
  const now = Date.now();

  await db.transaction(async (tx) => {
    const row = await tx.get('SELECT * FROM users WHERE id = ?', [userId]);
    if (!row) {
      throw httpError(401, 'unauthorized', 'Sesi tidak valid');
    }

    const claims = await getClaimRows(tx, userId);
    const claimedXP = Number(row.claimed_xp) || 0;
    const clientClaimXP = safeInt(snapshot.achievementClaimXP);
    const clientTotalXP = safeInt(snapshot.xp);
    const clientBaseXP = Math.max(0, clientTotalXP - clientClaimXP);
    const newBaseXP = Math.max(Number(row.base_xp) || 0, clientBaseXP);
    const newTotalXP = newBaseXP + claimedXP;

    snapshot.username = row.full_name || row.username;
    snapshot.xp = newBaseXP;
    snapshot.level = getLevelFromXP(newTotalXP);
    snapshot.achievementClaimXP = claimedXP;
    snapshot.claimedAchievements = claims;
    snapshot.avatar = row.avatar_url || null;
    snapshot.updatedAt = now;

    await tx.run(
      'UPDATE users SET base_xp = ?, xp = ?, snapshot_json = ?, updated_at = ? WHERE id = ?',
      [newBaseXP, newTotalXP, JSON.stringify(snapshot), now, userId]
    );
  });

  return getUserState(db, userId);
};

// Atomic, idempotent claim. Eligibility is recomputed on the server from the
// stored snapshot; the primary key (user_id, achievement_id) and the write
// transaction guarantee a reward can only ever be granted once per account.
export const claimAchievement = async (db, userId, achievementId) => {
  const achievement = ACHIEVEMENT_INDEX.get(achievementId);
  if (!achievement) {
    return { status: 404, body: { error: 'achievement_not_found', message: 'Achievement tidak ditemukan' } };
  }

  const alreadyClaimedResponse = async (claimedAt) => {
    const state = await getUserState(db, userId);
    if (!state) {
      return { status: 401, body: { error: 'unauthorized', message: 'Silakan masuk terlebih dahulu' } };
    }
    return {
      status: 200,
      body: {
        claimed: false,
        alreadyClaimed: true,
        achievementId,
        rewardXP: 0,
        claimedAt,
        ...pickServerState(state),
      },
    };
  };

  try {
    const outcome = await db.transaction(async (tx) => {
      const row = await tx.get('SELECT * FROM users WHERE id = ?', [userId]);
      if (!row) {
        return { kind: 'unauthorized' };
      }

      const claims = await getClaimRows(tx, userId);
      const existing = claims.find((claim) => claim.id === achievementId);
      if (existing) {
        return { kind: 'already', claimedAt: existing.claimedAt };
      }

      const snapshot = composeSnapshot(row, claims);
      const evaluation = snapshot
        ? evaluateAchievement(snapshot, achievement)
        : { progressPercent: 0, eligible: false };

      if (!evaluation.eligible || evaluation.progressPercent < 100) {
        return {
          kind: 'not_eligible',
          body: {
            error: 'not_eligible',
            achievementId,
            progressPercent: evaluation.progressPercent,
            message: 'Progres achievement belum 100%. Syarat belum terpenuhi.',
          },
        };
      }

      const rewardXP = Math.max(0, Math.floor(Number(achievement.xpReward) || 0));
      const claimedAt = Date.now();
      const newClaimedXP = (Number(row.claimed_xp) || 0) + rewardXP;
      const newTotalXP = (Number(row.base_xp) || 0) + newClaimedXP;
      const levelBefore = getLevelFromXP(Number(row.xp) || 0);

      await tx.run(
        'INSERT INTO achievement_claims (user_id, achievement_id, reward_xp, claimed_at) VALUES (?, ?, ?, ?)',
        [userId, achievementId, rewardXP, claimedAt]
      );
      await tx.run(
        'UPDATE users SET claimed_xp = ?, xp = ?, updated_at = ? WHERE id = ?',
        [newClaimedXP, newTotalXP, claimedAt, userId]
      );

      return { kind: 'claimed', rewardXP, claimedAt, levelBefore };
    });

    if (outcome.kind === 'unauthorized') {
      return { status: 401, body: { error: 'unauthorized', message: 'Silakan masuk terlebih dahulu' } };
    }
    if (outcome.kind === 'already') {
      return alreadyClaimedResponse(outcome.claimedAt);
    }
    if (outcome.kind === 'not_eligible') {
      return { status: 409, body: outcome.body };
    }

    const state = await getUserState(db, userId);
    if (!state) {
      return { status: 401, body: { error: 'unauthorized', message: 'Silakan masuk terlebih dahulu' } };
    }
    return {
      status: 200,
      body: {
        claimed: true,
        alreadyClaimed: false,
        achievementId,
        rewardXP: outcome.rewardXP,
        claimedAt: outcome.claimedAt,
        levelBefore: outcome.levelBefore,
        levelAfter: state.level,
        ...pickServerState(state),
      },
    };
  } catch (error) {
    // Safety net for concurrent writers: if the primary key fired, the claim
    // already exists, so return the idempotent "already claimed" state.
    if (/CONSTRAINT|UNIQUE/i.test(String(error?.message || ''))) {
      const state = await getUserState(db, userId);
      if (state) {
        const existing = state.claims.find((claim) => claim.id === achievementId);
        if (existing) return alreadyClaimedResponse(existing.claimedAt);
      }
    }
    throw error;
  }
};

const QUIZ_DIFFICULTY = {
  easy: { xpPerCorrect: 8, label: 'Easy' },
  medium: { xpPerCorrect: 12, label: 'Medium' },
  hard: { xpPerCorrect: 18, label: 'Hard' },
};

const clampInt = (value, min, max) => {
  const n = Number(value);
  if (!Number.isFinite(n)) return min;
  return Math.max(min, Math.min(max, Math.floor(n)));
};

export const claimQuizReward = async (db, userId, input = {}) => {
  const attemptId = String(input.attemptId || '').trim().slice(0, 80);
  const categoryId = String(input.categoryId || '').trim().slice(0, 60);
  const difficulty = String(input.difficulty || '').trim().toLowerCase();
  const totalCount = clampInt(input.totalCount, 1, 30);
  const correctCount = clampInt(input.correctCount, 0, totalCount);
  const config = QUIZ_DIFFICULTY[difficulty];

  if (!attemptId) return { status: 400, body: { error: 'invalid_attempt', message: 'Attempt tidak valid.' } };
  if (!categoryId) return { status: 400, body: { error: 'invalid_category', message: 'Kategori tidak valid.' } };
  if (!config) return { status: 400, body: { error: 'invalid_difficulty', message: 'Tingkat kesulitan tidak valid.' } };

  const base = correctCount * config.xpPerCorrect;
  const perfectBonus = correctCount === totalCount && totalCount > 0 ? Math.round(base * 0.2) : 0;
  const rewardXP = Math.max(0, base + perfectBonus);
  const rewardCoins = correctCount > 0 ? Math.max(1, Math.floor(rewardXP / 10)) : 0;

  try {
    const outcome = await db.transaction(async (tx) => {
      const row = await tx.get('SELECT * FROM users WHERE id = ?', [userId]);
      if (!row) return { kind: 'unauthorized' };

      const existing = await tx.get('SELECT attempt_id, reward_xp, reward_coins, claimed_at FROM quiz_claims WHERE user_id = ? AND attempt_id = ?', [userId, attemptId]);
      if (existing) {
        return { kind: 'already', claimedAt: Number(existing.claimed_at) || 0, rewardXP: Number(existing.reward_xp) || 0, rewardCoins: Number(existing.reward_coins) || 0 };
      }

      const claimedAt = Date.now();
      const newBaseXP = (Number(row.base_xp) || 0) + rewardXP;
      const newTotalXP = newBaseXP + (Number(row.claimed_xp) || 0);
      const levelBefore = getLevelFromXP(Number(row.xp) || 0);

      await tx.run(
        'INSERT INTO quiz_claims (user_id, attempt_id, category_id, difficulty, correct_count, total_count, reward_xp, reward_coins, claimed_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [userId, attemptId, categoryId, difficulty, correctCount, totalCount, rewardXP, rewardCoins, claimedAt]
      );
      await tx.run(
        'UPDATE users SET base_xp = ?, xp = ?, updated_at = ? WHERE id = ?',
        [newBaseXP, newTotalXP, claimedAt, userId]
      );

      return { kind: 'claimed', rewardXP, rewardCoins, claimedAt, levelBefore };
    });

    if (outcome.kind === 'unauthorized') {
      return { status: 401, body: { error: 'unauthorized', message: 'Silakan masuk terlebih dahulu' } };
    }

    const state = await getUserState(db, userId);
    if (!state) return { status: 401, body: { error: 'unauthorized', message: 'Silakan masuk terlebih dahulu' } };

    if (outcome.kind === 'already') {
      return { status: 200, body: { claimed: false, alreadyClaimed: true, attemptId, rewardXP: outcome.rewardXP, rewardCoins: outcome.rewardCoins, claimedAt: outcome.claimedAt, ...pickServerState(state) } };
    }

    return {
      status: 200,
      body: {
        claimed: true,
        alreadyClaimed: false,
        attemptId,
        rewardXP: outcome.rewardXP,
        rewardCoins: outcome.rewardCoins,
        claimedAt: outcome.claimedAt,
        levelBefore: outcome.levelBefore,
        levelAfter: state.level,
        ...pickServerState(state),
      },
    };
  } catch (error) {
    if (/CONSTRAINT|UNIQUE/i.test(String(error?.message || ''))) {
      const state = await getUserState(db, userId);
      if (state) {
        return { status: 200, body: { claimed: false, alreadyClaimed: true, attemptId, rewardXP, rewardCoins, ...pickServerState(state) } };
      }
    }
    throw error;
  }
};
