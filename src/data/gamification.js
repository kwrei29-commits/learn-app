// XP required for each level (exponential curve)
export const XP_PER_LEVEL = Array.from({ length: 100 }, (_, i) => {
  const level = i + 1;
  if (level <= 10) return Math.round(100 * Math.pow(1.3, level - 1));
  if (level <= 25) return Math.round(500 * Math.pow(1.2, level - 11));
  if (level <= 50) return Math.round(2000 * Math.pow(1.15, level - 26));
  return Math.round(10000 * Math.pow(1.1, level - 51));
});

// Total XP needed to reach each level (cumulative)
export const TOTAL_XP_PER_LEVEL = XP_PER_LEVEL.reduce((acc, xp, i) => {
  acc[i] = (acc[i - 1] || 0) + xp;
  return acc;
}, []);

export const getLevelFromXP = (xp) => {
  for (let i = 0; i < TOTAL_XP_PER_LEVEL.length; i++) {
    if (xp < TOTAL_XP_PER_LEVEL[i]) return i + 1;
  }
  return 100;
};

export const getXPForLevel = (level) => {
  if (level <= 1) return 0;
  return TOTAL_XP_PER_LEVEL[level - 2] || 0;
};

export const getXPToNextLevel = (xp) => {
  const level = getLevelFromXP(xp);
  const currentLevelXP = getXPForLevel(level);
  const nextLevelXP = getXPForLevel(level + 1);
  return {
    current: xp - currentLevelXP,
    required: nextLevelXP - currentLevelXP,
    percentage: Math.min(100, ((xp - currentLevelXP) / (nextLevelXP - currentLevelXP)) * 100)
  };
};

// XP rewards for activities
export const XP_REWARDS = {
  // Practice mode
  practice_correct: 10,
  practice_streak_bonus: (streak) => Math.min(streak * 2, 50),
  practice_perfect_round: 100,
  practice_session_complete: 50,
  
  // Table mode
  table_quiz_correct: 5,
  table_quiz_perfect: 50,
  table_explore_cell: 1,
  
  // Game mode
  game_level_complete: (level) => 200 * level,
  game_perfect_level: (level) => 500 * level,
  game_answer_correct: (level, speed) => 20 * level + (speed ? 10 : 0),
  game_life_bonus: (lives) => lives * 50,
  
  // Daily
  daily_login: 25,
  daily_streak_bonus: (streak) => Math.min(streak * 10, 500),
  daily_challenge_complete: 200,
  daily_goal_complete: 100,
  
  // General
  first_time_bonus: 100,
  achievement_unlock: 200,
  level_up: (level) => level * 100,
};

// Achievement definitions
export const ACHIEVEMENTS = [
  // Learning milestones
  {
    id: 'first_steps',
    name: 'Langkah Pertama',
    description: 'Selesaikan latihan pertama Anda',
    icon: '👶',
    category: 'milestone',
    condition: { type: 'total_questions', value: 1 },
    xpReward: 50,
    rarity: 'common'
  },
  {
    id: 'getting_started',
    name: 'Memulai Perjalanan',
    description: 'Selesaikan 50 soal latihan',
    icon: '🚀',
    category: 'milestone',
    condition: { type: 'total_questions', value: 50 },
    xpReward: 200,
    rarity: 'common'
  },
  {
    id: 'dedicated_learner',
    name: 'Pelajar Dedikasi',
    description: 'Selesaikan 500 soal latihan',
    icon: '📚',
    category: 'milestone',
    condition: { type: 'total_questions', value: 500 },
    xpReward: 1000,
    rarity: 'rare'
  },
  {
    id: 'master_scholar',
    name: 'Master Scholar',
    description: 'Selesaikan 5000 soal latihan',
    icon: '🎓',
    category: 'milestone',
    condition: { type: 'total_questions', value: 5000 },
    xpReward: 5000,
    rarity: 'epic'
  },
  
  // Accuracy achievements
  {
    id: 'sharp_mind',
    name: 'Pikiran Tajam',
    description: 'Capai 90% akurasi dalam 100 soal',
    icon: '🎯',
    category: 'accuracy',
    condition: { type: 'accuracy', value: 90, minQuestions: 100 },
    xpReward: 500,
    rarity: 'rare'
  },
  {
    id: 'perfectionist',
    name: 'Perfeksionis',
    description: 'Capai 100% akurasi dalam 50 soal',
    icon: '💯',
    category: 'accuracy',
    condition: { type: 'accuracy', value: 100, minQuestions: 50 },
    xpReward: 1000,
    rarity: 'epic'
  },
  
  // Streak achievements
  {
    id: 'streak_3',
    name: 'Mulai Menyala',
    description: 'Jawab 3 soal benar berturut-turut',
    icon: '🔥',
    category: 'streak',
    condition: { type: 'streak', value: 3 },
    xpReward: 50,
    rarity: 'common'
  },
  {
    id: 'streak_10',
    name: 'Api Terus Menyala',
    description: 'Jawab 10 soal benar berturut-turut',
    icon: '🔥🔥',
    category: 'streak',
    condition: { type: 'streak', value: 10 },
    xpReward: 200,
    rarity: 'rare'
  },
  {
    id: 'streak_25',
    name: 'Tak Terbendung',
    description: 'Jawab 25 soal benar berturut-turut',
    icon: '🔥🔥🔥',
    category: 'streak',
    condition: { type: 'streak', value: 25 },
    xpReward: 1000,
    rarity: 'epic'
  },
  {
    id: 'streak_50',
    name: 'Legenda Streak',
    description: 'Jawab 50 soal benar berturut-turut',
    icon: '🌟',
    category: 'streak',
    condition: { type: 'streak', value: 50 },
    xpReward: 5000,
    rarity: 'legendary'
  },
  
  // Level achievements
  {
    id: 'level_5',
    name: 'Pemula Berpotensi',
    description: 'Capai Level 5',
    icon: '⭐',
    category: 'level',
    condition: { type: 'level', value: 5 },
    xpReward: 200,
    rarity: 'common'
  },
  {
    id: 'level_10',
    name: 'Bintang Muda',
    description: 'Capai Level 10',
    icon: '⭐⭐',
    category: 'level',
    condition: { type: 'level', value: 10 },
    xpReward: 500,
    rarity: 'rare'
  },
  {
    id: 'level_25',
    name: 'Ahli Matematika',
    description: 'Capai Level 25',
    icon: '⭐⭐⭐',
    category: 'level',
    condition: { type: 'level', value: 25 },
    xpReward: 2000,
    rarity: 'epic'
  },
  {
    id: 'level_50',
    name: 'Master Belajar',
    description: 'Capai Level 50',
    icon: '👑',
    category: 'level',
    condition: { type: 'level', value: 50 },
    xpReward: 10000,
    rarity: 'legendary'
  },
  {
    id: 'level_100',
    name: 'Grandmaster',
    description: 'Capai Level 100',
    icon: '🏆',
    category: 'level',
    condition: { type: 'level', value: 100 },
    xpReward: 50000,
    rarity: 'mythic'
  },
  
  // Game mode achievements
  {
    id: 'game_first_win',
    name: 'Pemenang Pertama',
    description: 'Selesaikan Level 1 Game Mode',
    icon: '🎮',
    category: 'game',
    condition: { type: 'game_level', value: 1 },
    xpReward: 100,
    rarity: 'common'
  },
  {
    id: 'game_master',
    name: 'Game Master',
    description: 'Selesaikan Level 6 Game Mode',
    icon: '🎮👑',
    category: 'game',
    condition: { type: 'game_level', value: 6 },
    xpReward: 2000,
    rarity: 'epic'
  },
  {
    id: 'game_perfect_all',
    name: 'Flawless Victory',
    description: 'Selesaikan semua level game tanpa kehilangan nyawa',
    icon: '💎',
    category: 'game',
    condition: { type: 'game_perfect_all', value: true },
    xpReward: 10000,
    rarity: 'legendary'
  },
  
  // Table achievements
  {
    id: 'table_explorer',
    name: 'Penjelajah Tabel',
    description: 'Eksplorasi 100 sel di tabel perkalian',
    icon: '🗺️',
    category: 'table',
    condition: { type: 'table_cells_explored', value: 100 },
    xpReward: 200,
    rarity: 'common'
  },
  {
    id: 'table_master',
    name: 'Master Tabel',
    description: 'Eksplorasi semua sel tabel 1-50',
    icon: '🗺️👑',
    category: 'table',
    condition: { type: 'table_cells_explored', value: 2500 },
    xpReward: 5000,
    rarity: 'epic'
  },
  {
    id: 'quiz_ace',
    name: 'Kuasai Kuis Tabel',
    description: 'Selesaikan kuis tabel dengan skor sempurna',
    icon: '💯',
    category: 'table',
    condition: { type: 'table_quiz_perfect', value: true },
    xpReward: 500,
    rarity: 'rare'
  },
  
  // Daily achievements
  {
    id: 'daily_streak_7',
    name: 'Minggu Konsisten',
    description: 'Belajar 7 hari berturut-turut',
    icon: '📅',
    category: 'daily',
    condition: { type: 'daily_streak', value: 7 },
    xpReward: 500,
    rarity: 'rare'
  },
  {
    id: 'daily_streak_30',
    name: 'Bulan Penuh Semangat',
    description: 'Belajar 30 hari berturut-turut',
    icon: '📅🔥',
    category: 'daily',
    condition: { type: 'daily_streak', value: 30 },
    xpReward: 5000,
    rarity: 'epic'
  },
  {
    id: 'daily_streak_100',
    name: 'Kebiasaan Seumur Hidup',
    description: 'Belajar 100 hari berturut-turut',
    icon: '📅👑',
    category: 'daily',
    condition: { type: 'daily_streak', value: 100 },
    xpReward: 25000,
    rarity: 'legendary'
  },
  {
    id: 'early_bird',
    name: 'Burung Pagi',
    description: 'Belajar sebelum jam 7 pagi',
    icon: '🌅',
    category: 'daily',
    condition: { type: 'early_bird', value: true },
    xpReward: 100,
    rarity: 'rare'
  },
  {
    id: 'night_owl',
    name: 'Keluarga Malam',
    description: 'Belajar setelah jam 10 malam',
    icon: '🦉',
    category: 'daily',
    condition: { type: 'night_owl', value: true },
    xpReward: 100,
    rarity: 'rare'
  },
  
  // Special achievements
  {
    id: 'multiplication_master',
    name: 'Master Perkalian',
    description: 'Kuasai semua mode perkalian',
    icon: '✖️👑',
    category: 'special',
    condition: { type: 'multiplication_master', value: true },
    xpReward: 5000,
    rarity: 'epic'
  },
  {
    id: 'speed_demon',
    name: 'Speed Demon',
    description: 'Jawab 20 soal dalam 1 menit dengan 90% akurasi',
    icon: '⚡',
    category: 'special',
    condition: { type: 'speed', value: 20, time: 60, accuracy: 90 },
    xpReward: 1000,
    rarity: 'epic'
  },
  {
    id: 'weekend_warrior',
    name: 'Weekend Warrior',
    description: 'Selesaikan 50 soal di akhir pekan',
    icon: '⚔️',
    category: 'special',
    condition: { type: 'weekend_questions', value: 50 },
    xpReward: 500,
    rarity: 'rare'
  },
  {
    id: 'xp_hunter',
    name: 'XP Hunter',
    description: 'Kumpulkan total 1.000 XP',
    icon: '💎',
    category: 'milestone',
    condition: { type: 'xp_total', value: 1000 },
    xpReward: 300,
    rarity: 'rare'
  },
  {
    id: 'quiz_master',
    name: 'Quiz Master',
    description: 'Selesaikan 10 kuis',
    icon: '🧠',
    category: 'milestone',
    condition: { type: 'quiz_completed', value: 10 },
    xpReward: 300,
    rarity: 'rare'
  },
  {
    id: 'math_expert',
    name: 'Mathematics Expert',
    description: 'Kuasai semua modul matematika (skor >= 70%)',
    icon: '📐',
    category: 'special',
    condition: { type: 'modules_mastered', value: 6 },
    xpReward: 1000,
    rarity: 'epic'
  },
  {
    id: 'learning_champion',
    name: 'Learning Champion',
    description: 'Capai Level 15 dan terus belajar',
    icon: '👑',
    category: 'level',
    condition: { type: 'level', value: 15 },
    xpReward: 750,
    rarity: 'epic'
  },
  {
    id: 'duel_first_win',
    name: 'Duel Rookie',
    description: 'Menang 1 Quiz Duel',
    icon: '⚔️',
    category: 'special',
    condition: { type: 'duel_wins', value: 1 },
    xpReward: 150,
    rarity: 'common'
  },
  {
    id: 'duel_champion',
    name: 'Duel Champion',
    description: 'Menang 10 Quiz Duel',
    icon: '🏆',
    category: 'special',
    condition: { type: 'duel_wins', value: 10 },
    xpReward: 1000,
    rarity: 'epic'
  }
];

// ============ SHARED ACHIEVEMENT EVALUATION ============
// Pure functions shared by the React client and the server so eligibility is
// always computed from the same rules. Progress is 0..99 while in progress and
// exactly 100 only when every requirement of the achievement is satisfied.
const safeNumber = (value) => {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? n : 0;
};

const safeArray = (value) => (Array.isArray(value) ? value : []);

const clampPercent = (value) => Math.max(0, Math.min(100, Number.isFinite(value) ? value : 0));

const ratioPercent = (current, target) => {
  const t = safeNumber(target);
  if (t === 0) return 0;
  return clampPercent((safeNumber(current) / t) * 100);
};

const countLevels = (levels, targetLevels) => {
  const set = new Set(safeArray(levels).map(Number));
  return targetLevels.filter((level) => set.has(level)).length;
};

export const evaluateAchievement = (progress, achievement) => {
  const p = progress && typeof progress === 'object' ? progress : {};
  const modules = p.modules && typeof p.modules === 'object' ? p.modules : {};
  const condition = achievement?.condition || {};
  const target = safeNumber(condition.value);
  let rawPercent = 0;
  let eligible = false;

  switch (condition.type) {
    case 'total_questions': {
      const total = safeNumber(p.totalQuestions);
      rawPercent = ratioPercent(total, target);
      eligible = target > 0 && total >= target;
      break;
    }
    case 'accuracy': {
      const total = safeNumber(p.totalQuestions);
      const correct = safeNumber(p.correctAnswers);
      const minQuestions = safeNumber(condition.minQuestions);
      const accuracy = total > 0 ? (correct / total) * 100 : 0;
      eligible = target > 0 && total >= minQuestions && accuracy >= target;
      rawPercent = Math.min(ratioPercent(total, minQuestions || 1), ratioPercent(accuracy, target));
      break;
    }
    case 'streak': {
      const bestStreak = safeNumber(p.bestStreak);
      rawPercent = ratioPercent(bestStreak, target);
      eligible = target > 0 && bestStreak >= target;
      break;
    }
    case 'level': {
      const level = safeNumber(p.level);
      rawPercent = ratioPercent(level, target);
      eligible = target > 0 && level >= target;
      break;
    }
    case 'game_level': {
      let maxLevel = 0;
      Object.values(modules).forEach((mod) => {
        const levels = safeArray(mod?.game?.levelsCompleted).map(Number);
        if (levels.length) maxLevel = Math.max(maxLevel, ...levels.filter((n) => Number.isFinite(n)));
      });
      rawPercent = ratioPercent(maxLevel, target);
      eligible = target > 0 && maxLevel >= target;
      break;
    }
    case 'game_perfect_all': {
      const targetLevels = [1, 2, 3, 4, 5, 6];
      let best = 0;
      Object.values(modules).forEach((mod) => {
        const game = mod?.game;
        if (!game) return;
        const completed = countLevels(game.levelsCompleted, targetLevels);
        const perfect = countLevels(game.perfectLevels, targetLevels);
        const score = (Math.min(completed, perfect) / targetLevels.length) * 100;
        if (score > best) best = score;
      });
      rawPercent = best;
      eligible = best >= 100;
      break;
    }
    case 'table_cells_explored': {
      const cells = safeNumber(modules.multiplication?.table?.cellsExplored);
      rawPercent = ratioPercent(cells, target);
      eligible = target > 0 && cells >= target;
      break;
    }
    case 'table_quiz_perfect': {
      const bestScore = safeNumber(modules.multiplication?.table?.bestScore);
      rawPercent = ratioPercent(Math.min(bestScore, 100), 100);
      eligible = bestScore >= 100;
      break;
    }
    case 'daily_streak': {
      const streak = safeNumber(p.dailyStreak);
      rawPercent = ratioPercent(streak, target);
      eligible = target > 0 && streak >= target;
      break;
    }
    case 'xp_total': {
      const xp = safeNumber(p.xp);
      rawPercent = ratioPercent(xp, target);
      eligible = target > 0 && xp >= target;
      break;
    }
    case 'quiz_completed': {
      let count = 0;
      Object.values(modules).forEach((mod) => { if (mod?.quiz?.attempts) count += safeNumber(mod.quiz.attempts); });
      rawPercent = ratioPercent(count, target);
      eligible = target > 0 && count >= target;
      break;
    }
    case 'modules_mastered': {
      const mathIds = ['multiplication','division','addition','subtraction','fractions','algebra'];
      const done = mathIds.filter((id) => (safeNumber(modules?.[id]?.quiz?.bestScore) >= 70)).length;
      rawPercent = ratioPercent(done, target || mathIds.length);
      eligible = done >= (target || mathIds.length);
      break;
    }
    case 'category_modules_completed': {
      const catKey = condition.categoryId ? `__category_${condition.categoryId}` : null;
      const done = catKey ? safeArray(modules?.[catKey]?.lessonsCompleted).length : 0;
      rawPercent = ratioPercent(done, target);
      eligible = target > 0 && done >= target;
      break;
    }
    case 'duel_wins': {
      const wins = safeNumber(p.duelWins);
      rawPercent = ratioPercent(wins, target);
      eligible = target > 0 && wins >= target;
      break;
    }
    case 'early_bird': {
      eligible = p.flags?.earlyBird === true;
      rawPercent = eligible ? 100 : 0;
      break;
    }
    case 'night_owl': {
      eligible = p.flags?.nightOwl === true;
      rawPercent = eligible ? 100 : 0;
      break;
    }
    case 'multiplication_master': {
      const mult = modules.multiplication || {};
      const practiceDone = safeNumber(mult.practice?.completed);
      const tableQuizzes = safeNumber(mult.table?.quizzesCompleted);
      const gameLevels = countLevels(mult.game?.levelsCompleted, [1, 2, 3, 4, 5, 6]);
      rawPercent = Math.min(
        ratioPercent(practiceDone, 100),
        ratioPercent(tableQuizzes, 10),
        ratioPercent(gameLevels, 6)
      );
      eligible = practiceDone >= 100 && tableQuizzes >= 10 && gameLevels >= 6;
      break;
    }
    case 'speed': {
      eligible = p.flags?.speedDemon === true;
      if (eligible) {
        rawPercent = 100;
      } else {
        const window = safeArray(p.answerWindow).slice(-target);
        rawPercent = Math.min(99, ratioPercent(window.length, target));
      }
      break;
    }
    case 'weekend_questions': {
      const count = safeNumber(p.weekendQuestions);
      rawPercent = ratioPercent(count, target);
      eligible = target > 0 && count >= target;
      break;
    }
    default:
      rawPercent = 0;
      eligible = false;
  }

  const progressPercent = eligible ? 100 : Math.max(0, Math.min(99, Math.floor(rawPercent)));
  return { progressPercent, eligible };
};

export const ACHIEVEMENT_RARITIES = {
  common: { color: '#94a3b8', glow: 'rgba(148, 163, 184, 0.3)', label: 'Umum' },
  rare: { color: '#3b82f6', glow: 'rgba(59, 130, 246, 0.4)', label: 'Langka' },
  epic: { color: '#a855f7', glow: 'rgba(168, 85, 247, 0.4)', label: 'Epik' },
  legendary: { color: '#f59e0b', glow: 'rgba(245, 158, 11, 0.5)', label: 'Legendaris' },
  mythic: { color: '#ec4899', glow: 'rgba(236, 72, 153, 0.5)', label: 'Mitologis' }
};

// Daily challenges (reset daily; progress derived from real user data)
export const DAILY_CHALLENGES = [
  { id: 'daily_modules_3', name: 'Selesaikan 3 Modul', description: 'Selesaikan 3 modul pembelajaran hari ini', xp: 150, type: 'modules', target: 3 },
  { id: 'daily_xp_100', name: 'Raih 100 XP', description: 'Kumpulkan 100 XP hari ini', xp: 100, type: 'daily_xp', target: 100 },
  { id: 'daily_quiz_1', name: 'Selesaikan 1 Kuis', description: 'Selesaikan 1 kuis hari ini', xp: 100, type: 'quiz', target: 1 },
];

// Rarity colors for UI
export const RARITY_STYLES = {
  common: { border: 'var(--border-light)', bg: 'var(--bg-card)', text: 'var(--text-secondary)' },
  rare: { border: '#3b82f6', bg: '#eff6ff', text: '#1d4ed8' },
  epic: { border: '#a855f7', bg: '#faf5ff', text: '#7e22ce' },
  legendary: { border: '#f59e0b', bg: '#fffbeb', text: '#b45309' },
  mythic: { border: '#ec4899', bg: '#fdf2f8', text: '#be185d' }
};

export const getRarityStyle = (rarity) => RARITY_STYLES[rarity] || RARITY_STYLES.common;