// English display names for module content. Materials and quiz text are still
// authored in Indonesian, so this only localizes the module titles shown in
// navigation, lesson headers, statistics and the profile summary.
import { MODULE_CONTENT_EN } from './categoryContent.en.js';

export const MODULE_NAMES_EN = {
  multiplication: 'Multiplication',
  division: 'Division',
  addition: 'Addition',
  subtraction: 'Subtraction',
  fractions: 'Fractions',
  algebra: 'Basic Algebra',
  vocabulary: 'Vocabulary',
  grammar: 'Grammar',
  tenses: 'Tenses',
  reading: 'Reading',
  listening: 'Listening',
  'computer-basics': 'Computer Basics',
  networking: 'Computer Networking',
  programming: 'Programming Basics',
  'web-basics': 'HTML & CSS',
  algorithms: 'Algorithms & Logic',
  database: 'Database',
  biology: 'Biology',
  physics: 'Physics',
  chemistry: 'Chemistry',
  'solar-system': 'Solar System',
  ecosystem: 'Ecosystem',
  'human-body': 'Human Body',
  'energy-force': 'Energy & Force',
  experiments: 'Simple Experiments',
  discoveries: 'Scientific Discoveries',
  technology: 'Technology',
  astronomy: 'Astronomy',
  environment: 'Environment',
  'science-facts': 'Science Facts',
};

export const localizedModuleName = (moduleId, fallback, language) => (
  language === 'en' ? MODULE_NAMES_EN[moduleId] || fallback : fallback
);

// Returns the module with its English overlay applied when available. Fields
// without a translation fall back to the Indonesian source.
export const localizedModule = (categoryId, moduleId, fallback, language) => {
  if (!fallback || language !== 'en') return fallback;
  const overlay = MODULE_CONTENT_EN[`${categoryId}:${moduleId}`];
  if (!overlay) return fallback;
  return {
    ...fallback,
    name: overlay.name || fallback.name,
    desc: overlay.desc || fallback.desc,
    materials: overlay.materials || fallback.materials,
    quiz: overlay.quiz || fallback.quiz,
  };
};

// English display text for achievement and daily-challenge content.
export const ACHIEVEMENT_I18N_EN = {
  first_steps: { name: 'First Step', description: 'Complete your first practice' },
  getting_started: { name: 'Getting Started', description: 'Complete 50 practice questions' },
  dedicated_learner: { name: 'Dedicated Learner', description: 'Complete 500 practice questions' },
  master_scholar: { name: 'Master Scholar', description: 'Complete 5000 practice questions' },
  sharp_mind: { name: 'Sharp Mind', description: 'Reach 90% accuracy over 100 questions' },
  perfectionist: { name: 'Perfectionist', description: 'Reach 100% accuracy over 50 questions' },
  streak_3: { name: 'Warming Up', description: 'Answer 3 questions correctly in a row' },
  streak_10: { name: 'On Fire', description: 'Answer 10 questions correctly in a row' },
  streak_25: { name: 'Unstoppable', description: 'Answer 25 questions correctly in a row' },
  streak_50: { name: 'Streak Legend', description: 'Answer 50 questions correctly in a row' },
  level_5: { name: 'Rising Potential', description: 'Reach Level 5' },
  level_10: { name: 'Rising Star', description: 'Reach Level 10' },
  level_25: { name: 'Math Expert', description: 'Reach Level 25' },
  level_50: { name: 'Learning Master', description: 'Reach Level 50' },
  level_100: { name: 'Grandmaster', description: 'Reach Level 100' },
  game_first_win: { name: 'First Winner', description: 'Complete Level 1 of Game Mode' },
  game_master: { name: 'Game Master', description: 'Complete Level 6 of Game Mode' },
  game_perfect_all: { name: 'Flawless Victory', description: 'Finish every game level without losing a life' },
  table_explorer: { name: 'Table Explorer', description: 'Explore 100 cells of the multiplication table' },
  table_master: { name: 'Table Master', description: 'Explore every cell of the 1-50 table' },
  quiz_ace: { name: 'Table Quiz Ace', description: 'Finish the table quiz with a perfect score' },
  daily_streak_7: { name: 'Consistent Week', description: 'Learn 7 days in a row' },
  daily_streak_30: { name: 'Full Month', description: 'Learn 30 days in a row' },
  daily_streak_100: { name: 'Lifelong Habit', description: 'Learn 100 days in a row' },
  early_bird: { name: 'Early Bird', description: 'Study before 7 a.m.' },
  night_owl: { name: 'Night Owl', description: 'Study after 10 p.m.' },
  multiplication_master: { name: 'Multiplication Master', description: 'Master every multiplication mode' },
  speed_demon: { name: 'Speed Demon', description: 'Answer 20 questions in 1 minute with 90% accuracy' },
  weekend_warrior: { name: 'Weekend Warrior', description: 'Complete 50 questions on the weekend' },
  xp_hunter: { name: 'XP Hunter', description: 'Collect 1,000 XP in total' },
  quiz_master: { name: 'Quiz Master', description: 'Complete 10 quizzes' },
  math_expert: { name: 'Mathematics Expert', description: 'Master every math module (score >= 70%)' },
  learning_champion: { name: 'Learning Champion', description: 'Reach Level 15 and keep learning' },
  duel_first_win: { name: 'Duel Rookie', description: 'Win 1 Quiz Duel' },
  duel_champion: { name: 'Duel Champion', description: 'Win 10 Quiz Duels' },
};

export const DAILY_CHALLENGE_I18N_EN = {
  daily_modules_3: { name: 'Complete 3 Modules', description: 'Complete 3 learning modules today' },
  daily_xp_100: { name: 'Earn 100 XP', description: 'Collect 100 XP today' },
  daily_quiz_1: { name: 'Complete 1 Quiz', description: 'Complete 1 quiz today' },
};

export const localizedAchievement = (achievement, language) => {
  if (!achievement || language !== 'en') return achievement;
  const translation = ACHIEVEMENT_I18N_EN[achievement.id];
  return translation ? { ...achievement, ...translation } : achievement;
};

export const localizedDailyChallenge = (challenge, language) => {
  if (!challenge || language !== 'en') return challenge;
  const translation = DAILY_CHALLENGE_I18N_EN[challenge.id];
  return translation ? { ...challenge, ...translation } : challenge;
};
