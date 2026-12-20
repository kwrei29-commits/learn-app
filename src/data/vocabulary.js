// ============ VOCABULARY DATA FOR SRS ============
// Indonesian - English vocabulary organized by level/category

export const VOCABULARY_CATEGORIES = {
  // Essential/beginner
  essential: [
    { id: 'vocab-1', word: 'hello', translation: 'halo', example: 'Hello, how are you?', category: 'greeting', level: 1 },
    { id: 'vocab-2', word: 'goodbye', translation: 'selamat tinggal', example: 'Goodbye, see you tomorrow!', category: 'greeting', level: 1 },
    { id: 'vocab-3', word: 'please', translation: 'tolong/silakan', example: 'Please help me.', category: 'polite', level: 1 },
    { id: 'vocab-4', word: 'thank you', translation: 'terima kasih', example: 'Thank you for your help.', category: 'polite', level: 1 },
    { id: 'vocab-5', word: 'sorry', translation: 'maaf', example: 'Sorry, I made a mistake.', category: 'polite', level: 1 },
    { id: 'vocab-6', word: 'yes', translation: 'ya', example: 'Yes, I understand.', category: 'basic', level: 1 },
    { id: 'vocab-7', word: 'no', translation: 'tidak', example: 'No, I don\'t know.', category: 'basic', level: 1 },
    { id: 'vocab-8', word: 'okay', translation: 'baik/siap', example: 'Okay, let\'s start.', category: 'basic', level: 1 },
    { id: 'vocab-9', word: 'good', translation: 'baik/bagus', example: 'Good job!', category: 'basic', level: 1 },
    { id: 'vocab-10', word: 'bad', translation: 'buruk/jelek', example: 'That\'s a bad idea.', category: 'basic', level: 1 },
  ],

  // Numbers & time
  numbers: [
    { id: 'vocab-11', word: 'one', translation: 'satu', example: 'I have one brother.', category: 'number', level: 1 },
    { id: 'vocab-12', word: 'two', translation: 'dua', example: 'Two apples, please.', category: 'number', level: 1 },
    { id: 'vocab-13', word: 'three', translation: 'tiga', example: 'Three little pigs.', category: 'number', level: 1 },
    { id: 'vocab-14', word: 'four', translation: 'empat', example: 'Four seasons.', category: 'number', level: 1 },
    { id: 'vocab-15', word: 'five', translation: 'lima', example: 'Five fingers.', category: 'number', level: 1 },
    { id: 'vocab-16', word: 'ten', translation: 'sepuluh', example: 'Ten minutes.', category: 'number', level: 1 },
    { id: 'vocab-17', word: 'twenty', translation: 'dua puluh', example: 'Twenty dollars.', category: 'number', level: 1 },
    { id: 'vocab-18', word: 'hundred', translation: 'seratus', example: 'One hundred percent.', category: 'number', level: 2 },
    { id: 'vocab-19', word: 'time', translation: 'waktu/jam', example: 'What time is it?', category: 'time', level: 1 },
    { id: 'vocab-20', word: 'today', translation: 'hari ini', example: 'Today is Monday.', category: 'time', level: 1 },
    { id: 'vocab-21', word: 'tomorrow', translation: 'besok', example: 'See you tomorrow.', category: 'time', level: 1 },
    { id: 'vocab-22', word: 'yesterday', translation: 'kemarin', example: 'Yesterday was Sunday.', category: 'time', level: 1 },
    { id: 'vocab-23', word: 'morning', translation: 'pagi', example: 'Good morning!', category: 'time', level: 1 },
    { id: 'vocab-24', word: 'evening', translation: 'sore/malam', example: 'Good evening.', category: 'time', level: 1 },
    { id: 'vocab-25', word: 'night', translation: 'malam', example: 'Good night.', category: 'time', level: 1 },
  ],

  // Family & people
  family: [
    { id: 'vocab-26', word: 'father', translation: 'ayah', example: 'My father is a teacher.', category: 'family', level: 1 },
    { id: 'vocab-27', word: 'mother', translation: 'ibu', example: 'My mother cooks well.', category: 'family', level: 1 },
    { id: 'vocab-28', word: 'brother', translation: 'saudara laki-laki', example: 'I have two brothers.', category: 'family', level: 1 },
    { id: 'vocab-29', word: 'sister', translation: 'saudara perempuan', example: 'My sister is older.', category: 'family', level: 1 },
    { id: 'vocab-30', word: 'friend', translation: 'teman', example: 'He is my best friend.', category: 'people', level: 1 },
    { id: 'vocab-31', word: 'teacher', translation: 'guru', example: 'The teacher explains well.', category: 'people', level: 1 },
    { id: 'vocab-32', word: 'student', translation: 'siswa/mahasiswa', example: 'I am a student.', category: 'people', level: 1 },
    { id: 'vocab-33', word: 'doctor', translation: 'dokter', example: 'The doctor helps sick people.', category: 'people', level: 2 },
    { id: 'vocab-34', word: 'police', translation: 'polisi', example: 'The police keep us safe.', category: 'people', level: 2 },
  ],

  // Common verbs
  verbs: [
    { id: 'vocab-35', word: 'be', translation: 'adalah/merupakan', example: 'I am happy.', category: 'verb', level: 1 },
    { id: 'vocab-36', word: 'have', translation: 'memiliki', example: 'I have a car.', category: 'verb', level: 1 },
    { id: 'vocab-37', word: 'do', translation: 'melakukan', example: 'What do you do?', category: 'verb', level: 1 },
    { id: 'vocab-38', word: 'say', translation: 'mengatakan', example: 'She says hello.', category: 'verb', level: 1 },
    { id: 'vocab-39', word: 'go', translation: 'pergi', example: 'Let\'s go home.', category: 'verb', level: 1 },
    { id: 'vocab-40', word: 'come', translation: 'datang', example: 'Come here please.', category: 'verb', level: 1 },
    { id: 'vocab-41', word: 'see', translation: 'melihat', example: 'I see a bird.', category: 'verb', level: 1 },
    { id: 'vocab-42', word: 'know', translation: 'tahu/kenal', example: 'I know the answer.', category: 'verb', level: 1 },
    { id: 'vocab-43', word: 'think', translation: 'berpikir', example: 'I think so.', category: 'verb', level: 1 },
    { id: 'vocab-44', word: 'take', translation: 'mengambil', example: 'Take this book.', category: 'verb', level: 1 },
    { id: 'vocab-45', word: 'give', translation: 'memberi', example: 'Give me water.', category: 'verb', level: 1 },
    { id: 'vocab-46', word: 'make', translation: 'membuat', example: 'Make a cake.', category: 'verb', level: 1 },
    { id: 'vocab-47', word: 'eat', translation: 'makan', example: 'I eat rice.', category: 'verb', level: 1 },
    { id: 'vocab-48', word: 'drink', translation: 'minum', example: 'Drink water.', category: 'verb', level: 1 },
    { id: 'vocab-49', word: 'sleep', translation: 'tidur', example: 'Sleep early.', category: 'verb', level: 1 },
    { id: 'vocab-50', word: 'wake', translation: 'bangun', example: 'Wake up at 6.', category: 'verb', level: 1 },
  ],

  // Adjectives
  adjectives: [
    { id: 'vocab-51', word: 'big', translation: 'besar', example: 'A big house.', category: 'adjective', level: 1 },
    { id: 'vocab-52', word: 'small', translation: 'kecil', example: 'A small ant.', category: 'adjective', level: 1 },
    { id: 'vocab-53', word: 'hot', translation: 'panas', example: 'Hot coffee.', category: 'adjective', level: 1 },
    { id: 'vocab-54', word: 'cold', translation: 'dingin', example: 'Cold water.', category: 'adjective', level: 1 },
    { id: 'vocab-55', word: 'fast', translation: 'cepat', example: 'A fast car.', category: 'adjective', level: 1 },
    { id: 'vocab-56', word: 'slow', translation: 'lambat', example: 'A slow turtle.', category: 'adjective', level: 1 },
    { id: 'vocab-57', word: 'happy', translation: 'senang', example: 'I am happy.', category: 'adjective', level: 1 },
    { id: 'vocab-58', word: 'sad', translation: 'sedih', example: 'Don\'t be sad.', category: 'adjective', level: 1 },
    { id: 'vocab-59', word: 'beautiful', translation: 'indah/cantik', example: 'Beautiful flower.', category: 'adjective', level: 2 },
    { id: 'vocab-60', word: 'ugly', translation: 'jelek', example: 'Ugly duckling.', category: 'adjective', level: 2 },
    { id: 'vocab-61', word: 'easy', translation: 'mudah', example: 'Easy question.', category: 'adjective', level: 1 },
    { id: 'vocab-62', word: 'difficult', translation: 'sulit', example: 'Difficult exam.', category: 'adjective', level: 2 },
    { id: 'vocab-63', word: 'expensive', translation: 'mahal', example: 'Expensive watch.', category: 'adjective', level: 2 },
    { id: 'vocab-64', word: 'cheap', translation: 'murah', example: 'Cheap food.', category: 'adjective', level: 2 },
    { id: 'vocab-65', word: 'new', translation: 'baru', example: 'New phone.', category: 'adjective', level: 1 },
    { id: 'vocab-66', word: 'old', translation: 'lama/tua', example: 'Old book.', category: 'adjective', level: 1 },
  ],

  // Food & drink
  food: [
    { id: 'vocab-67', word: 'rice', translation: 'nasi', example: 'Fried rice.', category: 'food', level: 1 },
    { id: 'vocab-68', word: 'bread', translation: 'roti', example: 'Bread and butter.', category: 'food', level: 1 },
    { id: 'vocab-69', word: 'water', translation: 'air', example: 'Drink water.', category: 'drink', level: 1 },
    { id: 'vocab-70', word: 'milk', translation: 'susu', example: 'A glass of milk.', category: 'drink', level: 1 },
    { id: 'vocab-71', word: 'coffee', translation: 'kopi', example: 'Black coffee.', category: 'drink', level: 2 },
    { id: 'vocab-72', word: 'tea', translation: 'teh', example: 'Sweet tea.', category: 'drink', level: 2 },
    { id: 'vocab-73', word: 'fruit', translation: 'buah', example: 'Fresh fruit.', category: 'food', level: 1 },
    { id: 'vocab-74', word: 'vegetable', translation: 'sayur', example: 'Green vegetables.', category: 'food', level: 2 },
    { id: 'vocab-75', word: 'meat', translation: 'daging', example: 'Grilled meat.', category: 'food', level: 2 },
    { id: 'vocab-76', word: 'fish', translation: 'ikan', example: 'Fried fish.', category: 'food', level: 1 },
    { id: 'vocab-77', word: 'egg', translation: 'telur', example: 'Boiled egg.', category: 'food', level: 1 },
    { id: 'vocab-78', word: 'chicken', translation: 'ayam', example: 'Chicken soup.', category: 'food', level: 1 },
  ],

  // Places & travel
  places: [
    { id: 'vocab-79', word: 'home', translation: 'rumah', example: 'Go home.', category: 'place', level: 1 },
    { id: 'vocab-80', word: 'school', translation: 'sekolah', example: 'At school.', category: 'place', level: 1 },
    { id: 'vocab-81', word: 'office', translation: 'kantor', example: 'Office work.', category: 'place', level: 2 },
    { id: 'vocab-82', word: 'market', translation: 'pasar', example: 'Traditional market.', category: 'place', level: 2 },
    { id: 'vocab-83', word: 'hospital', translation: 'rumah sakit', example: 'Near the hospital.', category: 'place', level: 2 },
    { id: 'vocab-84', word: 'airport', translation: 'bandara', example: 'At the airport.', category: 'place', level: 2 },
    { id: 'vocab-85', word: 'station', translation: 'stasiun', example: 'Train station.', category: 'place', level: 2 },
    { id: 'vocab-86', word: 'hotel', translation: 'hotel', example: 'Stay at hotel.', category: 'place', level: 2 },
    { id: 'vocab-87', word: 'restaurant', translation: 'restoran', example: 'Italian restaurant.', category: 'place', level: 2 },
    { id: 'vocab-88', word: 'park', translation: 'taman', example: 'Walk in the park.', category: 'place', level: 1 },
    { id: 'vocab-89', word: 'beach', translation: 'pantai', example: 'Beautiful beach.', category: 'place', level: 1 },
    { id: 'vocab-90', word: 'mountain', translation: 'gunung', example: 'Climb the mountain.', category: 'place', level: 2 },
  ],

  // Intermediate verbs
  verbs2: [
    { id: 'vocab-91', word: 'work', translation: 'bekerja', example: 'I work hard.', category: 'verb', level: 2 },
    { id: 'vocab-92', word: 'study', translation: 'belajar', example: 'Study English.', category: 'verb', level: 1 },
    { id: 'vocab-93', word: 'learn', translation: 'mem pelajari', example: 'Learn new words.', category: 'verb', level: 1 },
    { id: 'vocab-94', word: 'teach', translation: 'mengajar', example: 'Teach me please.', category: 'verb', level: 2 },
    { id: 'vocab-95', word: 'help', translation: 'membantu', example: 'Can you help me?', category: 'verb', level: 1 },
    { id: 'vocab-96', word: 'wait', translation: 'menunggu', example: 'Wait for me.', category: 'verb', level: 1 },
    { id: 'vocab-97', word: 'call', translation: 'menelepon', example: 'Call me later.', category: 'verb', level: 2 },
    { id: 'vocab-98', word: 'write', translation: 'menulis', example: 'Write a letter.', category: 'verb', level: 1 },
    { id: 'vocab-99', word: 'read', translation: 'membaca', example: 'Read a book.', category: 'verb', level: 1 },
    { id: 'vocab-100', word: 'speak', translation: 'berbicara', example: 'Speak slowly.', category: 'verb', level: 1 },
    { id: 'vocab-101', word: 'listen', translation: 'mendengarkan', example: 'Listen carefully.', category: 'verb', level: 1 },
    { id: 'vocab-102', word: 'watch', translation: 'menonton', example: 'Watch TV.', category: 'verb', level: 1 },
    { id: 'vocab-103', word: 'play', translation: 'bermain', example: 'Play games.', category: 'verb', level: 1 },
    { id: 'vocab-104', word: 'run', translation: 'berlari', example: 'Run fast.', category: 'verb', level: 1 },
    { id: 'vocab-105', word: 'walk', translation: 'berjalan', example: 'Walk home.', category: 'verb', level: 1 },
  ],

  // Technology & modern
  tech: [
    { id: 'vocab-106', word: 'computer', translation: 'komputer', example: 'Use computer.', category: 'tech', level: 2 },
    { id: 'vocab-107', word: 'phone', translation: 'telepon/HP', example: 'Mobile phone.', category: 'tech', level: 1 },
    { id: 'vocab-108', word: 'internet', translation: 'internet', example: 'Browse internet.', category: 'tech', level: 2 },
    { id: 'vocab-109', word: 'email', translation: 'email', example: 'Send email.', category: 'tech', level: 2 },
    { id: 'vocab-110', word: 'message', translation: 'pesan', example: 'Text message.', category: 'tech', level: 2 },
    { id: 'vocab-111', word: 'app', translation: 'aplikasi', example: 'Download app.', category: 'tech', level: 2 },
    { id: 'vocab-112', word: 'website', translation: 'situs web', example: 'Visit website.', category: 'tech', level: 2 },
    { id: 'vocab-113', word: 'password', translation: 'kata sandi', example: 'Enter password.', category: 'tech', level: 2 },
    { id: 'vocab-114', word: 'username', translation: 'nama pengguna', example: 'Create username.', category: 'tech', level: 2 },
    { id: 'vocab-115', word: 'download', translation: 'unduh', example: 'Download file.', category: 'tech', level: 2 },
    { id: 'vocab-116', word: 'upload', translation: 'unggah', example: 'Upload photo.', category: 'tech', level: 2 },
    { id: 'vocab-117', word: 'click', translation: 'klik', example: 'Click here.', category: 'tech', level: 2 },
    { id: 'vocab-118', word: 'scroll', translation: 'gulir', example: 'Scroll down.', category: 'tech', level: 2 },
    { id: 'vocab-119', word: 'search', translation: 'cari', example: 'Search Google.', category: 'tech', level: 2 },
    { id: 'vocab-120', word: 'update', translation: 'perbarui', example: 'Update app.', category: 'tech', level: 2 },
  ],
};

// All vocabulary combined
export const ALL_VOCABULARY = [
  ...VOCABULARY_CATEGORIES.essential,
  ...VOCABULARY_CATEGORIES.numbers,
  ...VOCABULARY_CATEGORIES.family,
  ...VOCABULARY_CATEGORIES.verbs,
  ...VOCABULARY_CATEGORIES.adjectives,
  ...VOCABULARY_CATEGORIES.food,
  ...VOCABULARY_CATEGORIES.places,
  ...VOCABULARY_CATEGORIES.verbs2,
  ...VOCABULARY_CATEGORIES.tech,
];

// Get vocabulary by level
export const getVocabularyByLevel = (level) => {
  return ALL_VOCABULARY.filter(v => v.level === level);
};

// Get vocabulary by category
export const getVocabularyByCategory = (category) => {
  return ALL_VOCABULARY.filter(v => v.category === category);
};

// Convert vocabulary to SRS cards
export const vocabularyToSRSCards = (vocabList) => {
  return vocabList.map(v => ({
    id: v.id,
    front: v.word,
    back: v.translation,
    word: v.word,
    translation: v.translation,
    example: v.example,
    category: v.category,
    level: v.level,
  }));
};

// Stats
export const VOCABULARY_STATS = {
  total: ALL_VOCABULARY.length,
  byLevel: {
    1: ALL_VOCABULARY.filter(v => v.level === 1).length,
    2: ALL_VOCABULARY.filter(v => v.level === 2).length,
  },
  byCategory: Object.fromEntries(
    Object.entries(VOCABULARY_CATEGORIES).map(([cat, arr]) => [cat, arr.length])
  ),
};