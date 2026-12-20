// ============ LEARNING CATEGORIES & CONTENT ============

export const LEARNING_CATEGORIES = [
  {
    id: 'matematika',
    name: 'Matematika',
    icon: '📐',
    color: '#3b82f6',
    gradient: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
    description: 'Perkalian, pembagian, pecahan, aljabar, dan latihan interaktif',
    order: 1,
    modules: ['multiplication', 'division', 'addition', 'subtraction', 'fractions', 'algebra']
  },
  {
    id: 'bahasa-inggris',
    name: 'Bahasa Inggris',
    icon: '🇬🇧',
    color: '#10b981',
    gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    description: 'Vocabulary, grammar, tenses, reading, listening',
    order: 2,
    modules: ['vocabulary', 'grammar', 'tenses', 'reading', 'listening']
  },
  {
    id: 'informatika',
    name: 'Informatika',
    icon: '💻',
    color: '#8b5cf6',
    gradient: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
    description: 'Komputer, jaringan, pemrograman, web, algoritma, dan database',
    order: 3,
    modules: ['computer-basics', 'networking', 'programming', 'web-basics', 'algorithms', 'database']
  },
  {
    id: 'ipa',
    name: 'IPA',
    icon: '🔬',
    color: '#ec4899',
    gradient: 'linear-gradient(135deg, #ec4899 0%, #be185d 100%)',
    description: 'Biologi, fisika, kimia, tata surya, ekosistem, tubuh manusia',
    order: 4,
    modules: ['biology', 'physics', 'chemistry', 'solar-system', 'ecosystem', 'human-body', 'energy-force']
  },
  {
    id: 'sains',
    name: 'Sains',
    icon: '🔭',
    color: '#f59e0b',
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
    description: 'Eksperimen, penemuan, teknologi, astronomi, dan lingkungan',
    order: 5,
    modules: ['experiments', 'discoveries', 'technology', 'astronomy', 'environment', 'science-facts']
  }
];

// Division Module
export const DIVISION_LEVELS = [
  { level: 1, name: 'Pemula', range: '1-10', divisor: '1-5', questions: 10, time: 15, lives: 3 },
  { level: 2, name: 'Mudah', range: '1-20', divisor: '1-10', questions: 12, time: 12, lives: 3 },
  { level: 3, name: 'Sedang', range: '1-50', divisor: '1-12', questions: 15, time: 10, lives: 3 },
  { level: 4, name: 'Sulit', range: '1-100', divisor: '1-15', questions: 15, time: 8, lives: 2 },
  { level: 5, name: 'Ahli', range: '1-200', divisor: '1-20', questions: 20, time: 6, lives: 2 },
  { level: 6, name: 'Master', range: '1-500', divisor: '1-25', questions: 25, time: 5, lives: 1 }
];

export const generateDivisionQuestion = (maxDividend = 50, maxDivisor = 10) => {
  const divisor = Math.floor(Math.random() * maxDivisor) + 1;
  const quotient = Math.floor(Math.random() * (maxDividend / divisor)) + 1;
  const dividend = divisor * quotient;
  return {
    a: dividend,
    b: divisor,
    answer: quotient,
    question: `${dividend} ÷ ${divisor}`,
    type: 'division'
  };
};

// Decimal Module
export const DECIMAL_LEVELS = [
  { level: 1, name: 'Pemula', operations: ['add', 'subtract'], decimals: 1, range: '0.1-10', questions: 10, time: 15, lives: 3 },
  { level: 2, name: 'Mudah', operations: ['add', 'subtract'], decimals: 2, range: '0.01-20', questions: 12, time: 12, lives: 3 },
  { level: 3, name: 'Sedang', operations: ['add', 'subtract', 'multiply'], decimals: 2, range: '0.01-50', questions: 15, time: 10, lives: 3 },
  { level: 4, name: 'Sulit', operations: ['add', 'subtract', 'multiply', 'divide'], decimals: 2, range: '0.01-100', questions: 15, time: 8, lives: 2 },
  { level: 5, name: 'Ahli', operations: ['add', 'subtract', 'multiply', 'divide'], decimals: 3, range: '0.001-200', questions: 20, time: 6, lives: 2 },
  { level: 6, name: 'Master', operations: ['all'], decimals: 3, range: '0.001-1000', questions: 25, time: 5, lives: 1 }
];

export const generateDecimalQuestion = (level = 1) => {
  const config = DECIMAL_LEVELS[level - 1] || DECIMAL_LEVELS[0];
  const ops = config.operations.includes('all') 
    ? ['add', 'subtract', 'multiply', 'divide'] 
    : config.operations;
  const op = ops[Math.floor(Math.random() * ops.length)];
  const maxVal = parseFloat(config.range.split('-')[1]);
  const decimals = config.decimals;
  const factor = Math.pow(10, decimals);
  
  let a, b, answer, question;
  
  switch (op) {
    case 'add':
      a = Math.floor(Math.random() * maxVal * factor) / factor;
      b = Math.floor(Math.random() * maxVal * factor) / factor;
      answer = Math.round((a + b) * factor) / factor;
      question = `${a.toFixed(decimals)} + ${b.toFixed(decimals)}`;
      break;
    case 'subtract':
      a = Math.floor(Math.random() * maxVal * factor) / factor;
      b = Math.floor(Math.random() * a * factor) / factor;
      answer = Math.round((a - b) * factor) / factor;
      question = `${a.toFixed(decimals)} - ${b.toFixed(decimals)}`;
      break;
    case 'multiply':
      a = Math.floor(Math.random() * (maxVal * factor) * 0.3) / factor;
      b = Math.floor(Math.random() * (maxVal * factor) * 0.3) / factor;
      answer = Math.round(a * b * factor) / factor;
      question = `${a.toFixed(decimals)} × ${b.toFixed(decimals)}`;
      break;
    case 'divide':
      b = (Math.floor(Math.random() * (maxVal * factor) * 0.5) / factor) + 0.1;
      a = (Math.floor(Math.random() * (maxVal * factor)) / factor) * b;
      answer = Math.round((a / b) * factor) / factor;
      question = `${a.toFixed(decimals)} ÷ ${b.toFixed(decimals)}`;
      break;
  }
  
  return { a, b, answer, question, type: 'decimal', operation: op };
};

// Fractions Module
export const FRACTION_LEVELS = [
  { level: 1, name: 'Pemula', operations: ['add', 'subtract'], denominators: [2, 3, 4, 5, 6, 8, 10], questions: 10, time: 20, lives: 3 },
  { level: 2, name: 'Mudah', operations: ['add', 'subtract', 'multiply'], denominators: [2, 3, 4, 5, 6, 8, 10, 12], questions: 12, time: 15, lives: 3 },
  { level: 3, name: 'Sedang', operations: ['add', 'subtract', 'multiply', 'divide'], denominators: [2, 3, 4, 5, 6, 8, 10, 12, 15, 16, 20], questions: 15, time: 12, lives: 3 },
  { level: 4, name: 'Sulit', operations: ['all'], denominators: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 18, 20], questions: 15, time: 10, lives: 2 },
  { level: 5, name: 'Ahli', operations: ['all'], denominators: 'up-to-50', questions: 20, time: 8, lives: 2 },
  { level: 6, name: 'Master', operations: ['all'], denominators: 'up-to-100', questions: 25, time: 6, lives: 1 }
];

export const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
export const simplifyFraction = (num, den) => {
  const g = gcd(Math.abs(num), Math.abs(den));
  return { num: num / g, den: den / g };
};

export const generateFractionQuestion = (level = 1) => {
  const config = FRACTION_LEVELS[level - 1] || FRACTION_LEVELS[0];
  const ops = config.operations.includes('all') 
    ? ['add', 'subtract', 'multiply', 'divide'] 
    : config.operations;
  const op = ops[Math.floor(Math.random() * ops.length)];
  
  const getDenom = () => {
    if (config.denominators === 'up-to-50') return Math.floor(Math.random() * 49) + 2;
    if (config.denominators === 'up-to-100') return Math.floor(Math.random() * 99) + 2;
    return config.denominators[Math.floor(Math.random() * config.denominators.length)];
  };
  
  const d1 = getDenom();
  const d2 = getDenom();
  const n1 = Math.floor(Math.random() * d1) + 1;
  const n2 = Math.floor(Math.random() * d2) + 1;
  
  let num, den, question;
  
  switch (op) {
    case 'add':
      num = n1 * d2 + n2 * d1;
      den = d1 * d2;
      question = `\\frac{${n1}}{${d1}} + \\frac{${n2}}{${d2}}`;
      break;
    case 'subtract':
      num = n1 * d2 - n2 * d1;
      den = d1 * d2;
      question = `\\frac{${n1}}{${d1}} - \\frac{${n2}}{${d2}}`;
      break;
    case 'multiply':
      num = n1 * n2;
      den = d1 * d2;
      question = `\\frac{${n1}}{${d1}} \\times \\frac{${n2}}{${d2}}`;
      break;
    case 'divide':
      num = n1 * d2;
      den = d1 * n2;
      question = `\\frac{${n1}}{${d1}} \\div \\frac{${n2}}{${d2}}`;
      break;
  }
  
  const simplified = simplifyFraction(num, den);
  return {
    a: `${n1}/${d1}`,
    b: `${n2}/${d2}`,
    answer: `${simplified.num}/${simplified.den}`,
    answerDecimal: (simplified.num / simplified.den).toFixed(4),
    question,
    type: 'fraction',
    operation: op
  };
};

// Geometry basics
export const GEOMETRY_TOPICS = [
  { id: 'shapes-2d', name: 'Bangun Datar', icon: '▭', subtopics: ['persegi', 'persegi_panjang', 'segitiga', 'lingkaran', 'trapesium', 'jajar_genjang', 'belah_ketupat', 'layang_layang'] },
  { id: 'shapes-3d', name: 'Bangun Ruang', icon: '📦', subtopics: ['kubus', 'balok', 'prisma', 'limas', 'tabung', 'kerucut', 'bola'] },
  { id: 'angles', name: 'Sudut', icon: '📐', subtopics: ['jenis_sudut', 'sudut_bersebelahan', 'sudut_bertolak_belakang', 'sudut_siku_siku'] },
  { id: 'perimeter_area', name: 'Keliling & Luas', icon: '📏', subtopics: ['keliling_2d', 'luas_2d', 'luas_permukaan_3d', 'volume_3d'] },
  { id: 'pythagoras', name: 'Teorema Pythagoras', icon: '📐', subtopics: ['rumus', 'penerapan', 'tripel_pythagoras'] }
];

// English modules
export const ENGLISH_MODULES = {
  vocabulary: {
    name: 'Kosa Kata',
    levels: ['Beginner (A1)', 'Elementary (A2)', 'Intermediate (B1)', 'Upper Intermediate (B2)', 'Advanced (C1)'],
    topics: ['daily-life', 'travel', 'business', 'technology', 'academic', 'idioms', 'phrasal-verbs']
  },
  grammar: {
    name: 'Tata Bahasa',
    topics: ['tenses', 'modals', 'conditionals', 'passive-voice', 'reported-speech', 'relative-clauses', 'gerunds-infinitives']
  },
  listening: {
    name: 'Mendengarkan',
    types: ['conversations', 'lectures', 'news', 'podcasts', 'songs']
  },
  speaking: {
    name: 'Berbicara',
    activities: ['pronunciation', 'conversation-practice', 'presentation', 'roleplay', 'debate']
  }
};

// Informatika modules
export const INFORMATIKA_MODULES = {
  logic: {
    name: 'Logika & Algoritma',
    topics: ['boolean-algebra', 'truth-tables', 'logic-gates', 'flowcharts', 'pseudocode', 'big-o-notation']
  },
  algorithms: {
    name: 'Algoritma Dasar',
    topics: ['sorting', 'searching', 'recursion', 'dynamic-programming', 'greedy', 'graph-basics']
  },
  programming: {
    name: 'Pemrograman Dasar',
    languages: ['python', 'javascript', 'html-css'],
    concepts: ['variables', 'loops', 'functions', 'arrays', 'objects', 'dom-manipulation']
  },
  web: {
    name: 'Web Development',
    topics: ['html', 'css', 'javascript', 'react-basics', 'api-basics', 'deployment']
  }
};

// Pengetahuan Umum
export const GENERAL_KNOWLEDGE = {
  history: { name: 'Sejarah', topics: ['indonesia', 'dunia', 'peradaban-kuno', 'perang-dunia', 'tokoh-sejarah'] },
  geography: { name: 'Geografi', topics: ['negara-ibukota', 'benua-samudra', 'gunung-sungai', 'iklim', 'zona-waktu'] },
  science: { name: 'Fakta Sains', topics: ['fisika-hidup', 'kimia-sehari-hari', 'biologi-manusia', 'ruang-angka', 'teknologi'] },
  culture: { name: 'Budaya', topics: ['budaya-indonesia', 'budaya-dunia', 'bahasa', 'seni', 'tradisi'] },
  trivia: { name: 'Trivia', topics: ['hewan', 'tumbuhan', 'teknologi', 'hiburan', 'olahraga', 'acara'] }
};

// Sains modules
export const SCIENCE_MODULES = {
  physics: { name: 'Fisika', topics: ['mekanika', 'termodinamika', 'gelombang', 'optik', 'listrik-magnet', 'fisika-modern'] },
  chemistry: { name: 'Kimia', topics: ['strukhur-atom', 'ikatan-kimia', 'reaksi-kimia', 'stoikiometri', 'asam-basa', 'oksidasi-reduksi'] },
  biology: { name: 'Biologi', topics: ['sel', 'genetika', 'evolusi', 'ekologi', 'anatomi-manusia', 'mikrobiologi'] },
  astronomy: { name: 'Astronomi', topics: ['tata-surya', 'bintang', 'galaksi', 'kosmologi', 'eksoplanet', 'teleskop'] },
  experiments: { name: 'Eksperimen', topics: ['fisika-sederhana', 'kimia-dapur', 'biologi-rumah', 'proyek-stem'] }
};

export const getCategoryById = (id) => LEARNING_CATEGORIES.find(c => c.id === id);
export const getModuleByCategory = (categoryId, moduleId) => {
  const category = getCategoryById(categoryId);
  if (!category) return null;
  
  const moduleMap = {
    'matematika': { multiplication: 'Perkalian', division: 'Pembagian', decimals: 'Desimal', fractions: 'Pecahan', geometry: 'Geometri' },
    'bahasa-inggris': { vocabulary: 'Vocabulary', grammar: 'Grammar', tenses: 'Tenses', reading: 'Reading', listening: 'Listening' },
    'informatika': { logic: 'Logika', algorithms: 'Algoritma', 'programming-basics': 'Pemrograman', 'web-basics': 'Web Dev' },
    'pengetahuan-umum': { history: 'Sejarah', geography: 'Geografi', 'science-facts': 'Fakta Sains', culture: 'Budaya', trivia: 'Trivia' },
    'sains': { physics: 'Fisika', chemistry: 'Kimia', biology: 'Biologi', astronomy: 'Astronomi', experiments: 'Eksperimen' }
  };
  
  return moduleMap[categoryId]?.[moduleId] || moduleId;
};