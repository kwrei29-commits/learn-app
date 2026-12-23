// ============ USER PROGRESS HOOK ============
import { useState, useEffect, useCallback, useRef } from 'react';
import { getLevelFromXP, getXPToNextLevel, XP_REWARDS, ACHIEVEMENTS, DAILY_CHALLENGES, evaluateAchievement } from '../data/gamification';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import {
  SERVER_STATE_EVENT,
  queueProgressSync,
  flushProgressSync,
  emitServerState,
} from '../services/progressSync';

const STORAGE_KEY = 'learnhub-user-progress';
const GUEST_STORAGE_KEY = 'learnhub-guest-progress';
const PROGRESS_EVENT = 'learnhub:progress-updated';

// Module-level (per browser tab) marker so account hydration runs once per
// auth session even when several components mount later and call this hook.
let lastHandledAuthKey = null;

const mergeClaims = (first = [], second = []) => {
  const byId = new Map();
  for (const claim of [...(Array.isArray(first) ? first : []), ...(Array.isArray(second) ? second : [])]) {
    if (claim && claim.id && !byId.has(claim.id)) byId.set(claim.id, claim);
  }
  return [...byId.values()];
};

const getDefaultProgress = () => ({
  // Profile
  username: '',
  avatar: null, // uploaded account avatar URL (null -> default anime avatar)
  createdAt: Date.now(),
  lastActive: Date.now(),
  ownerId: null, // account id when progress belongs to a logged-in user

  // Core stats
  xp: 0,
  coins: 0,
  level: 1,
  duelWins: 0,
  duelLosses: 0,
  duelDraws: 0,

  // Learning stats
  totalQuestions: 0,
  correctAnswers: 0,
  wrongAnswers: 0,
  bestStreak: 0,
  currentStreak: 0,
  totalTimeSpent: 0, // seconds

  // Daily
  dailyStreak: 0,
  lastDailyDate: null,
  dailyGoal: 50, // XP per day
  dailyXPEarned: 0,
  dailyChallengesCompleted: [],
  dailyQuizzesCompleted: 0,
  dailyModulesCompletedIds: [],

  // Achievement claim system (server-authoritative when logged in)
  claimedAchievements: [], // [{ id, rewardXP, claimedAt }]
  achievementClaimXP: 0,

  // Achievement tracking helpers
  flags: {}, // { earlyBird, nightOwl, speedDemon }
  answerWindow: [], // last 20 answers: [{ t, c }]
  weekendQuestions: 0,

  // Module progress
  modules: {
    multiplication: {
      practice: { completed: 0, bestAccuracy: 0, bestStreak: 0, totalTime: 0 },
      table: { cellsExplored: 0, quizzesCompleted: 0, bestScore: 0 },
      game: { levelsCompleted: [], perfectLevels: [], bestScore: 0, totalTime: 0 }
    },
    division: {
      practice: { completed: 0, bestAccuracy: 0, bestStreak: 0 },
      game: { levelsCompleted: [], perfectLevels: [] }
    },
    decimals: {
      practice: { completed: 0, bestAccuracy: 0 },
      game: { levelsCompleted: [], perfectLevels: [] }
    },
    fractions: {
      practice: { completed: 0, bestAccuracy: 0 },
      game: { levelsCompleted: [], perfectLevels: [] }
    },
    geometry: { topicsCompleted: [] },
    vocabulary: { wordsLearned: 0, wordsMastered: 0, quizzesCompleted: 0 },
    grammar: { topicsCompleted: 0, quizzesCompleted: 0 },
    listening: { exercisesCompleted: 0 },
    speaking: { exercisesCompleted: 0 },
    logic: { topicsCompleted: 0, exercisesCompleted: 0 },
    algorithms: { problemsSolved: 0 },
    programming: { exercisesCompleted: 0, projectsCompleted: 0 },
    web: { projectsCompleted: 0 },
    history: { topicsCompleted: 0, quizzesCompleted: 0 },
    geography: { topicsCompleted: 0, quizzesCompleted: 0 },
    science: { topicsCompleted: 0, quizzesCompleted: 0 },
    culture: { topicsCompleted: 0 },
    trivia: { quizzesCompleted: 0, correctAnswers: 0 },
    physics: { topicsCompleted: 0, experimentsCompleted: 0 },
    chemistry: { topicsCompleted: 0, experimentsCompleted: 0 },
    biology: { topicsCompleted: 0, experimentsCompleted: 0 },
    astronomy: { topicsCompleted: 0 },
    experiments: { completed: 0 }
  },

  // Legacy field kept for backward compatibility (new claims are stored in claimedAchievements)
  achievements: [],
  achievementProgress: {},

  // Recent activity (last 50)
  recentActivity: [],

  // Settings
  settings: {
    soundEnabled: true,
    hapticEnabled: true,
    animationsEnabled: true,
    theme: 'system',
    dailyReminder: false,
    reminderTime: '19:00'
  }
});

// Last daily-login bonus granted in this page session, so the DailyChallenges
// banner can still show it after the Dashboard has already claimed it.
let dailyBonusCache = { key: null, bonus: 0 };

const mergeWithDefaults = (saved) => {
  const defaults = getDefaultProgress();
  if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return defaults;
  return {
    ...defaults,
    ...saved,
    modules: { ...defaults.modules, ...(saved.modules || {}) },
    settings: { ...defaults.settings, ...(saved.settings || {}) },
    claimedAchievements: Array.isArray(saved.claimedAchievements) ? saved.claimedAchievements : [],
    answerWindow: Array.isArray(saved.answerWindow) ? saved.answerWindow : [],
    recentActivity: Array.isArray(saved.recentActivity) ? saved.recentActivity : [],
    achievements: Array.isArray(saved.achievements) ? saved.achievements : [],
    flags: saved.flags && typeof saved.flags === 'object' ? saved.flags : {},
    achievementClaimXP: Number.isFinite(Number(saved.achievementClaimXP)) ? Number(saved.achievementClaimXP) : 0,
    weekendQuestions: Number.isFinite(Number(saved.weekendQuestions)) ? Number(saved.weekendQuestions) : 0,
  };
};

const markTimeFlags = (flags) => {
  const next = { ...(flags || {}) };
  const hour = new Date().getHours();
  if (hour < 7) next.earlyBird = true;
  if (hour >= 22) next.nightOwl = true;
  return next;
};

const isWeekendNow = () => {
  const day = new Date().getDay();
  return day === 0 || day === 6;
};

// Applies time-of-day flags, weekend question counting, and the rolling 20-answer
// speed/accuracy window used by speed_demon. For bulk questions (quiz completion)
// pass bulkCount so only weekend counters and flags are updated.
const applyAnswerTracking = (progress, isCorrect, bulkCount = 0) => {
  const now = Date.now();
  const flags = markTimeFlags(progress.flags);
  const weekendQuestions = (progress.weekendQuestions || 0) + (isWeekendNow() ? (bulkCount > 0 ? bulkCount : 1) : 0);

  if (bulkCount > 0) {
    return { ...progress, flags, weekendQuestions };
  }

  const answerWindow = [
    ...(Array.isArray(progress.answerWindow) ? progress.answerWindow : []),
    { t: now, c: isCorrect ? 1 : 0 },
  ].slice(-20);

  if (answerWindow.length >= 20) {
    const span = answerWindow[answerWindow.length - 1].t - answerWindow[0].t;
    const correctCount = answerWindow.reduce((sum, entry) => sum + (entry.c ? 1 : 0), 0);
    if (span <= 60000 && (correctCount / answerWindow.length) * 100 >= 90) {
      flags.speedDemon = true;
    }
  }

  return { ...progress, flags, answerWindow, weekendQuestions };
};

// Adds XP + level-up bonus to a progress object in one place so callers never
// overwrite each other's module progress by saving stale state.
const grantXP = (current, amount, source) => {
  const oldLevel = current.level;
  let newXP = current.xp + amount;
  let newLevel = getLevelFromXP(newXP);
  let leveled = null;

  if (newLevel > oldLevel) {
    const bonusXP = XP_REWARDS.level_up(newLevel);
    newXP += bonusXP;
    newLevel = getLevelFromXP(newXP);
    leveled = { from: oldLevel, to: newLevel, bonusXP };
  }

  const updated = {
    ...current,
    xp: newXP,
    level: newLevel,
    lastActive: Date.now(),
    dailyXPEarned: (current.dailyXPEarned || 0) + amount,
    flags: markTimeFlags(current.flags),
    recentActivity: [
      { type: 'xp', amount, source, timestamp: Date.now(), level: newLevel },
      ...(current.recentActivity || []).slice(0, 49),
    ],
  };

  return { updated, leveled };
};

export const useUserProgress = () => {
  const { user, authLoading, authData, updateUser } = useAuth();
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);
  const [newAchievements, setNewAchievements] = useState([]);
  const [levelUp, setLevelUp] = useState(null);

  const progressRef = useRef(null);
  const userRef = useRef(null);
  userRef.current = user || null;

  const persistLocal = useCallback((next, { sync = false } = {}) => {
    progressRef.current = next;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (e) {
      console.error('Failed to save progress:', e);
    }
    setProgress(next);
    window.dispatchEvent(new CustomEvent(PROGRESS_EVENT, { detail: next }));
    if (sync && userRef.current) {
      queueProgressSync(next);
    }
  }, []);

  // Load from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : null;
      const merged = mergeWithDefaults(parsed);
      progressRef.current = merged;
      setProgress(merged);
    } catch (e) {
      console.error('Failed to load progress:', e);
      const fresh = getDefaultProgress();
      progressRef.current = fresh;
      setProgress(fresh);
    }
    setLoading(false);
  }, []);

  // Keep every hook instance in sync (e.g. Header XP badge after completing a lesson)
  useEffect(() => {
    const applyLocal = (next) => {
      if (!next) return;
      progressRef.current = next;
      setProgress(next);
    };
    const onProgressUpdate = (e) => applyLocal(e.detail);
    const onStorage = (e) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try { applyLocal(mergeWithDefaults(JSON.parse(e.newValue))); } catch { /* ignore */ }
      }
    };
    window.addEventListener(PROGRESS_EVENT, onProgressUpdate);
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener(PROGRESS_EVENT, onProgressUpdate);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  // Apply server-authoritative XP / level / claim state to every hook instance.
  useEffect(() => {
    const onServerState = (event) => {
      const payload = event?.detail?.payload;
      const prev = progressRef.current;
      if (!payload || !prev) return;

      const xp = Number.isFinite(Number(payload.xp)) ? Number(payload.xp) : prev.xp;
      const level = Number.isFinite(Number(payload.level)) ? Number(payload.level) : getLevelFromXP(xp);
      const claimedXP = Number.isFinite(Number(payload.claimedXP)) ? Number(payload.claimedXP) : (prev.achievementClaimXP || 0);
      const claims = Array.isArray(payload.claims) ? payload.claims : (prev.claimedAchievements || []);
      const claimsChanged = JSON.stringify(claims) !== JSON.stringify(prev.claimedAchievements || []);

      if (xp === prev.xp && level === prev.level && claimedXP === (prev.achievementClaimXP || 0) && !claimsChanged) {
        return;
      }

      const next = {
        ...prev,
        xp,
        level,
        achievementClaimXP: claimedXP,
        claimedAchievements: claims,
      };

      if (level > prev.level) {
        setLevelUp({ from: prev.level, to: level, bonusXP: 0, source: 'achievement' });
      }

      persistLocal(next, { sync: false });
    };

    window.addEventListener(SERVER_STATE_EVENT, onServerState);
    return () => window.removeEventListener(SERVER_STATE_EVENT, onServerState);
  }, [persistLocal]);

  // Hydrate account progress after login / register / page refresh, and restore
  // guest progress after logout/login as another user.
  useEffect(() => {
    if (authLoading) return;
    const prev = progressRef.current;
    if (!prev) return;

    const key = user ? `${user.id}:${authData?.nonce ?? 'session'}` : 'guest';
    if (lastHandledAuthKey === key) return;
    lastHandledAuthKey = key;

    if (!user) {
      if (prev.ownerId) {
        let guest = null;
        try {
          const raw = localStorage.getItem(GUEST_STORAGE_KEY);
          if (raw) guest = JSON.parse(raw);
        } catch { /* ignore */ }
        const restored = mergeWithDefaults(guest);
        restored.ownerId = null;
        persistLocal(restored, { sync: false });
      }
      return;
    }

    const data = authData || {};
    const claims = Array.isArray(data.claims) ? data.claims : [];
    const claimedXP = Number.isFinite(Number(data.claimedXP)) ? Number(data.claimedXP) : 0;
    const serverXp = Number.isFinite(Number(data.xp)) ? Number(data.xp) : 0;
    const sameOwner = prev.ownerId === user.id;

    // Keep the guest's local progress safe when they log in for the first time.
    if (!sameOwner && !prev.ownerId) {
      try {
        localStorage.setItem(GUEST_STORAGE_KEY, JSON.stringify(prev));
      } catch { /* ignore quota errors */ }
    }

    if (sameOwner) {
      // Same account still active (e.g. a component just mounted): keep the
      // local snapshot, never let a stale auth payload drop claims or their XP,
      // then reconcile with the server.
      const mergedXp = Math.max(prev.xp, serverXp);
      const mergedClaimXP = Math.max(Number(prev.achievementClaimXP) || 0, claimedXP);
      const mergedClaims = mergeClaims(prev.claimedAchievements, claims);
      const next = {
        ...prev,
        xp: mergedXp,
        level: getLevelFromXP(mergedXp),
        achievementClaimXP: mergedClaimXP,
        claimedAchievements: mergedClaims,
        avatar: user.avatarUrl || null,
        ownerId: user.id,
      };
      persistLocal(next, { sync: true });
      return;
    }

    if (data.hasSnapshot && data.snapshot) {
      // Account already has server progress (login or another device): use it.
      const merged = mergeWithDefaults(data.snapshot);
      merged.xp = serverXp;
      merged.level = data.level || getLevelFromXP(serverXp);
      merged.achievementClaimXP = claimedXP;
      merged.claimedAchievements = claims;
      merged.avatar = user.avatarUrl || null;
      merged.ownerId = user.id;
      persistLocal(merged, { sync: false });
    } else {
      // New account without a server snapshot: migrate this device's local snapshot.
      const fallbackXp = serverXp || prev.xp;
      const next = {
        ...prev,
        xp: fallbackXp,
        level: getLevelFromXP(fallbackXp),
        achievementClaimXP: claimedXP,
        claimedAchievements: claims,
        avatar: user.avatarUrl || null,
        ownerId: user.id,
      };
      persistLocal(next, { sync: false });
      queueProgressSync(next);
    }
  }, [user, authLoading, authData, persistLocal]);

  // Save to localStorage (and sync to server when logged in)
  const saveProgress = useCallback((newProgress) => {
    persistLocal(newProgress, { sync: Boolean(userRef.current) });
  }, [persistLocal]);

  // Add XP and check level up
  const addXP = useCallback((amount, source = 'unknown') => {
    if (!progressRef.current) return;
    const current = progressRef.current;
    const { updated, leveled } = grantXP(current, amount, source);
    if (leveled) setLevelUp(leveled);
    saveProgress(updated);
    return updated;
  }, [saveProgress]);

  // Record question answer
  const recordAnswer = useCallback((isCorrect, module, mode = 'practice', _extra = {}) => {
    if (!progressRef.current) return;
    const current = progressRef.current;

    const xp = isCorrect ? XP_REWARDS.practice_correct : 0;
    const streakBonus = isCorrect ? XP_REWARDS.practice_streak_bonus(current.currentStreak + 1) : 0;

    const modules = { ...current.modules };
    if (module && modules[module]) {
      const mod = { ...modules[module] };
      if (mod[mode]) {
        const nextMode = { ...mod[mode], completed: (mod[mode].completed || 0) + 1 };
        if (isCorrect) {
          const nextTotal = current.totalQuestions + 1;
          const nextCorrect = current.correctAnswers + 1;
          const accuracy = nextTotal > 0 ? (nextCorrect / nextTotal) * 100 : 0;
          nextMode.bestAccuracy = Math.max(mod[mode].bestAccuracy || 0, accuracy);
        }
        nextMode.bestStreak = Math.max(mod[mode].bestStreak || 0, isCorrect ? current.currentStreak + 1 : 0);
        mod[mode] = nextMode;
      }
      modules[module] = mod;
    }

    let updatedProgress = {
      ...current,
      totalQuestions: current.totalQuestions + 1,
      correctAnswers: current.correctAnswers + (isCorrect ? 1 : 0),
      wrongAnswers: current.wrongAnswers + (isCorrect ? 0 : 1),
      currentStreak: isCorrect ? current.currentStreak + 1 : 0,
      bestStreak: Math.max(current.bestStreak, isCorrect ? current.currentStreak + 1 : 0),
      modules,
    };

    if (xp > 0 || streakBonus > 0) {
      updatedProgress = {
        ...updatedProgress,
        recentActivity: [
          { type: 'answer', correct: isCorrect, module, mode, xp: xp + streakBonus, timestamp: Date.now() },
          ...(updatedProgress.recentActivity || []).slice(0, 49),
        ],
      };
      const { updated, leveled } = grantXP(updatedProgress, xp + streakBonus, `practice_${module || 'umum'}`);
      if (leveled) setLevelUp(leveled);
      updatedProgress = updated;
    }

    updatedProgress = applyAnswerTracking(updatedProgress, isCorrect);
    saveProgress(updatedProgress);
    return updatedProgress;
  }, [saveProgress]);

  // Record game level completion
  const recordGameComplete = useCallback((module, level, score, perfect, livesLeft, time) => {
    if (!progressRef.current) return;
    const current = progressRef.current;

    const baseXP = XP_REWARDS.game_level_complete(level);
    const perfectXP = perfect ? XP_REWARDS.game_perfect_level(level) : 0;
    const livesXP = XP_REWARDS.game_life_bonus(livesLeft);
    const totalXP = baseXP + perfectXP + livesXP;

    const modules = { ...current.modules };
    if (modules[module]?.game) {
      const prevGame = modules[module].game;
      const game = {
        ...prevGame,
        levelsCompleted: Array.isArray(prevGame.levelsCompleted) ? [...prevGame.levelsCompleted] : [],
        perfectLevels: Array.isArray(prevGame.perfectLevels) ? [...prevGame.perfectLevels] : [],
        bestScore: prevGame.bestScore || 0,
        totalTime: prevGame.totalTime || 0,
      };
      if (!game.levelsCompleted.includes(level)) game.levelsCompleted.push(level);
      if (perfect && !game.perfectLevels.includes(level)) game.perfectLevels.push(level);
      game.bestScore = Math.max(game.bestScore, score);
      game.totalTime += time || 0;
      modules[module] = { ...modules[module], game };
    }

    let updated = {
      ...current,
      modules,
      recentActivity: [
        { type: 'game_complete', module, level, score, perfect, xp: totalXP, timestamp: Date.now() },
        ...(current.recentActivity || []).slice(0, 49),
      ],
    };
    const { updated: withXp, leveled } = grantXP(updated, totalXP, `game_${module}_level_${level}`);
    if (leveled) setLevelUp(leveled);
    updated = withXp;

    saveProgress(updated);
    return updated;
  }, [saveProgress]);

  // Record generic lesson completion (works for every category/module)
  const recordLessonComplete = useCallback((categoryId, moduleId, score, total) => {
    if (!progressRef.current) return;
    const current = progressRef.current;

    const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
    const passed = percentage >= 70;
    const xp = passed ? (total * 10) + (percentage === 100 ? 50 : 0) : 10;

    const prevModule = current.modules[moduleId] || {};
    const prevQuiz = prevModule.quiz || { completed: 0, bestScore: 0, attempts: 0 };

    const updatedModule = {
      ...prevModule,
      category: categoryId,
      quiz: {
        completed: prevQuiz.completed + (passed ? 1 : 0),
        attempts: prevQuiz.attempts + 1,
        bestScore: Math.max(prevQuiz.bestScore || 0, percentage),
        lastScore: percentage,
        lastAttempt: Date.now()
      }
    };

    let updatedProgress = {
      ...current,
      totalQuestions: current.totalQuestions + total,
      correctAnswers: current.correctAnswers + score,
      wrongAnswers: current.wrongAnswers + (total - score),
      modules: { ...current.modules, [moduleId]: updatedModule }
    };

    // Category-level aggregate
    const catKey = `__category_${categoryId}`;
    const prevCat = current.modules[catKey] || { lessonsCompleted: [], totalXP: 0 };
    const lessons = new Set(prevCat.lessonsCompleted || []);
    if (passed) lessons.add(moduleId);
    updatedProgress.modules[catKey] = {
      lessonsCompleted: Array.from(lessons),
      totalXP: (prevCat.totalXP || 0) + xp
    };

    // Apply XP + level in the SAME object so module progress is never overwritten
    let newXP = current.xp + xp;
    let newLevel = getLevelFromXP(newXP);
    if (newLevel > current.level) {
      const bonusXP = XP_REWARDS.level_up(newLevel);
      newXP += bonusXP;
      const finalLevel = getLevelFromXP(newXP);
      newLevel = finalLevel;
      setLevelUp({ from: current.level, to: newLevel, bonusXP });
    }

    updatedProgress.xp = newXP;
    updatedProgress.level = newLevel;
    updatedProgress.dailyXPEarned = (current.dailyXPEarned || 0) + xp;
    const dayModules = Array.isArray(current.dailyModulesCompletedIds) ? current.dailyModulesCompletedIds : [];
    const moduleKey = `${categoryId}:${moduleId}`;
    updatedProgress.dailyQuizzesCompleted = (current.dailyQuizzesCompleted || 0) + 1;
    updatedProgress.dailyModulesCompletedIds = dayModules.includes(moduleKey) ? dayModules : [...dayModules, moduleKey];
    updatedProgress.lastActive = Date.now();
    updatedProgress.flags = markTimeFlags(current.flags);
    updatedProgress.recentActivity = [
      { type: 'lesson', categoryId, moduleId, score, total, percentage, xp, timestamp: Date.now() },
      ...(current.recentActivity || []).slice(0, 49)
    ];

    updatedProgress = applyAnswerTracking(updatedProgress, false, total);
    saveProgress(updatedProgress);

    return { percentage, passed, xp };
  }, [saveProgress]);

  // Check daily login
  const checkDailyLogin = useCallback(() => {
    if (!progressRef.current) return;
    const current = progressRef.current;

    const today = new Date().toDateString();
    const lastDate = current.lastDailyDate ? new Date(current.lastDailyDate).toDateString() : null;
    const cacheKey = `${current.ownerId || 'guest'}:${today}`;

    if (lastDate !== today) {
      let newStreak = 1;
      if (lastDate) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        if (lastDate === yesterday.toDateString()) {
          newStreak = current.dailyStreak + 1;
        }
      }

      const streakBonus = XP_REWARDS.daily_streak_bonus(newStreak);
      const loginXP = XP_REWARDS.daily_login + streakBonus;
      dailyBonusCache = { key: cacheKey, bonus: streakBonus };

      let updated = {
        ...current,
        dailyStreak: newStreak,
        lastDailyDate: Date.now(),
        dailyXPEarned: 0,
        dailyChallengesCompleted: [],
        dailyQuizzesCompleted: 0,
        dailyModulesCompletedIds: []
      };

      const { updated: withXp, leveled } = grantXP(updated, loginXP, 'daily_login');
      if (leveled) setLevelUp(leveled);
      updated = withXp;

      saveProgress(updated);
      return { streak: newStreak, bonus: streakBonus };
    }

    return {
      streak: current.dailyStreak,
      bonus: dailyBonusCache.key === cacheKey ? dailyBonusCache.bonus : 0
    };
  }, [saveProgress]);

  // Complete daily challenge
  const completeDailyChallenge = useCallback((challengeId) => {
    if (!progressRef.current) return;
    const current = progressRef.current;
    if ((current.dailyChallengesCompleted || []).includes(challengeId)) return;

    const challenge = DAILY_CHALLENGES.find((item) => item.id === challengeId);
    if (!challenge) return;

    let updated = {
      ...current,
      dailyChallengesCompleted: [...(current.dailyChallengesCompleted || []), challengeId]
    };

    const { updated: withXp, leveled } = grantXP(updated, challenge.xp, `daily_${challengeId}`);
    if (leveled) setLevelUp(leveled);
    updated = withXp;

    saveProgress(updated);
  }, [saveProgress]);

  // Claim an achievement reward (atomic server-side, requires login)
  const claimAchievement = useCallback(async (achievementId) => {
    const currentUser = userRef.current;
    if (!currentUser) return { ok: false, error: 'auth_required' };

    const achievement = ACHIEVEMENTS.find((item) => item.id === achievementId);
    if (!achievement) return { ok: false, error: 'not_found' };

    const latest = progressRef.current;
    if (!latest) return { ok: false, error: 'not_eligible' };

    if ((latest.claimedAchievements || []).some((claim) => claim.id === achievementId)) {
      return { ok: false, error: 'already_claimed' };
    }

    const evaluation = evaluateAchievement(latest, achievement);
    if (evaluation.progressPercent < 100) {
      return { ok: false, error: 'not_eligible', progressPercent: evaluation.progressPercent };
    }

    // Make sure the server has the latest progress snapshot before asking it to verify eligibility.
    queueProgressSync(latest);
    await flushProgressSync();

    try {
      const result = await api.claimAchievement(achievementId);
      emitServerState(result, 'claim');
      return { ok: true, ...result };
    } catch (error) {
      if (error?.status === 409) {
        return { ok: false, error: 'not_eligible', progressPercent: error.data?.progressPercent };
      }
      if (error?.status === 401) {
        return { ok: false, error: 'auth_required' };
      }
      return { ok: false, error: 'network', message: error?.message || 'Gagal menghubungi server.' };
    }
  }, []);

  // Record duel result locally (XP/coins awarded server-side by duel system).
  const recordDuelResult = useCallback((duel) => {
    if (!progressRef.current || !duel?.id || duel.status !== 'finished') return;
    const current = progressRef.current;
    const seen = Array.isArray(current.duelHistory) ? current.duelHistory : [];
    if (seen.some((d) => d?.id === duel.id)) return;
    const me = (duel.players || []).find((p) => p.isMe);
    const opp = (duel.players || []).find((p) => !p.isMe);
    const isWin = duel.winnerId && me && duel.winnerId === me.userId;
    const isDraw = !duel.winnerId;
    const rewardCoins = me?.rewardClaimed ? (Number(me.rewardCoins) || 0) : 0;
    const entry = { id: duel.id, opponentName: opp?.fullName || opp?.username || 'Lawan', myScore: me?.score || 0, oppScore: opp?.score || 0, result: isWin ? 'win' : isDraw ? 'draw' : 'lose', createdAt: duel.finishedAt || Date.now() };
    const updated = {
      ...current,
      duelWins: (current.duelWins || 0) + (isWin ? 1 : 0),
      duelLosses: (current.duelLosses || 0) + (!isWin && !isDraw ? 1 : 0),
      duelDraws: (current.duelDraws || 0) + (isDraw ? 1 : 0),
      duelHistory: [entry, ...seen].slice(0, 30),
      // XP is refreshed from the server response; coins live in the local snapshot.
      coins: (current.coins || 0) + rewardCoins,
      lastActive: Date.now(),
    };
    saveProgress(updated);
  }, [saveProgress]);

  // Quiz Challenge: server-validated reward claim (idempotent) + local history/counters.
  const claimQuizChallenge = useCallback(async (payload) => {
    const currentUser = userRef.current;
    if (!currentUser) return { ok: false, error: 'auth_required' };

    const attemptId = String(payload?.attemptId || '').trim();
    if (!attemptId) return { ok: false, error: 'invalid_attempt' };

    const current = progressRef.current || getDefaultProgress();
    const existingHistory = Array.isArray(current.quizHistory) ? current.quizHistory : [];
    if (existingHistory.some((h) => h?.attemptId === attemptId && h?.rewardClaimed)) {
      return { ok: false, error: 'already_claimed' };
    }

    try {
      const result = await api.claimQuizReward(payload);
      emitServerState(result, 'quiz-claim');

      const latest = progressRef.current || getDefaultProgress();
      const mergedXP = typeof result?.xp === 'number' ? result.xp : (latest.xp || 0);
      const mergedLevel = typeof result?.level === 'number' ? result.level : (latest.level || 1);
      const already = (latest.quizHistory || []).some((h) => h?.attemptId === attemptId);
      const historyEntry = {
        attemptId,
        categoryId: payload.categoryId,
        categoryName: payload.categoryName || payload.categoryId,
        difficulty: payload.difficulty,
        total: payload.totalCount,
        correct: payload.correctCount,
        score: payload.score ?? Math.round((payload.correctCount / Math.max(1, payload.totalCount)) * 100),
        timeSpent: payload.timeSpent || 0,
        rewardXP: result.rewardXP || 0,
        rewardCoins: result.rewardCoins || 0,
        rewardClaimed: !!result.claimed && !result.alreadyClaimed,
        createdAt: Date.now(),
      };
      const dayModules = Array.isArray(latest.dailyModulesCompletedIds) ? latest.dailyModulesCompletedIds : [];
      const quizKey = `quizchallenge:${payload.categoryId}:${payload.difficulty}:${attemptId}`;
      const updated = {
        ...latest,
        xp: mergedXP,
        level: mergedLevel,
        coins: (latest.coins || 0) + ((result.claimed && !result.alreadyClaimed) ? (result.rewardCoins || 0) : 0),
        totalQuestions: (latest.totalQuestions || 0) + (already ? 0 : (payload.totalCount || 0)),
        correctAnswers: (latest.correctAnswers || 0) + (already ? 0 : (payload.correctCount || 0)),
        wrongAnswers: (latest.wrongAnswers || 0) + (already ? 0 : Math.max(0, (payload.totalCount || 0) - (payload.correctCount || 0))),
        quizHistory: already ? (latest.quizHistory || []) : [historyEntry, ...existingHistory].slice(0, 50),
        dailyQuizzesCompleted: (latest.dailyQuizzesCompleted || 0) + (already ? 0 : 1),
        dailyModulesCompletedIds: dayModules.includes(quizKey) ? dayModules : [...dayModules, quizKey],
        recentActivity: [
          { type: 'quiz_challenge', categoryId: payload.categoryId, difficulty: payload.difficulty, score: historyEntry.score, correct: payload.correctCount, total: payload.totalCount, xp: result.rewardXP || 0, coins: result.rewardCoins || 0, timestamp: Date.now() },
          ...(latest.recentActivity || []).slice(0, 49),
        ],
        lastActive: Date.now(),
      };
      updated.level = getLevelFromXP(updated.xp || 0);
      saveProgress(updated);
      return { ok: true, ...result, historyEntry };
    } catch (error) {
      if (error?.status === 401) return { ok: false, error: 'auth_required' };
      return { ok: false, error: 'network', message: error?.message || 'Gagal menghubungi server.' };
    }
  }, [saveProgress]);

  // Upload and save a new account avatar. The server validates the file and
  // stores its URL on the logged-in user row; the returned URL is broadcast to
  // every hook instance (navbar, dashboard, profile) without a page refresh.
  const uploadAvatar = useCallback(async (file) => {
    const currentUser = userRef.current;
    if (!currentUser) return { ok: false, error: 'auth_required' };

    const result = await api.uploadAvatar(file);
    const avatarUrl = result?.avatarUrl;
    if (!avatarUrl) throw new Error('Server tidak mengembalikan URL avatar.');

    updateUser?.({ avatarUrl });
    const current = progressRef.current || getDefaultProgress();
    persistLocal({ ...current, avatar: avatarUrl }, { sync: true });
    return { ok: true, avatarUrl };
  }, [persistLocal, updateUser]);

  // Update username/avatar (legacy/local profile fields)
  const updateProfile = useCallback((updates) => {
    if (!progressRef.current) return;
    const updatedProgress = { ...progressRef.current, ...updates };
    saveProgress(updatedProgress);
  }, [saveProgress]);

  // Update settings
  const updateSettings = useCallback((settings) => {
    if (!progressRef.current) return;
    const current = progressRef.current;
    const updatedProgress = {
      ...current,
      settings: { ...current.settings, ...settings }
    };
    saveProgress(updatedProgress);
  }, [saveProgress]);

  // Reset local progress (guest/testing). Server claim rewards are never removed by this.
  const resetProgress = useCallback(() => {
    const fresh = getDefaultProgress();
    fresh.ownerId = userRef.current?.id || null;
    persistLocal(fresh, { sync: false });
    setNewAchievements([]);
    setLevelUp(null);
  }, [persistLocal]);

  // Computed values
  const xpToNext = progress ? getXPToNextLevel(progress.xp) : { current: 0, required: 100, percentage: 0 };
  const accuracy = progress && progress.totalQuestions > 0
    ? Math.round((progress.correctAnswers / progress.totalQuestions) * 100)
    : 0;
  const stats = {
    totalXP: progress?.xp || 0,
    level: progress?.level || 1,
    totalQuestions: progress?.totalQuestions || 0,
    correctAnswers: progress?.correctAnswers || 0,
    accuracy,
    bestStreak: progress?.bestStreak || 0,
    dailyStreak: progress?.dailyStreak || 0,
    totalTime: formatTime(progress?.totalTimeSpent || 0),
    achievementsCount: Array.isArray(progress?.claimedAchievements) ? progress.claimedAchievements.length : 0,
  };

  return {
    progress,
    loading,
    newAchievements,
    setNewAchievements,
    levelUp,
    setLevelUp,
    addXP,
    recordAnswer,
    recordGameComplete,
    recordLessonComplete,
    checkDailyLogin,
    completeDailyChallenge,
    claimAchievement,
    claimQuizChallenge,
    recordDuelResult,
    uploadAvatar,
    updateProfile,
    updateSettings,
    resetProgress,
    xpToNext,
    accuracy,
    stats,
    saveProgress
  };
};

export const formatTime = (seconds) => {
  if (seconds < 60) return `${seconds}s`;
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ${seconds % 60}s`;
  return `${Math.floor(seconds / 3600)}h ${Math.floor((seconds % 3600) / 60)}m`;
};

export const formatNumber = (num) => {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
  return num.toString();
};
