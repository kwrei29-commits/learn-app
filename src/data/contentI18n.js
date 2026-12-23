// English display names for module content. Materials and quiz text are still
// authored in Indonesian, so this only localizes the module titles shown in
// navigation, lesson headers, statistics and the profile summary.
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
