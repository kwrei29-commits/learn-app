export const generateMultiplicationTable = (max = 50) => {
  const table = [];
  for (let i = 1; i <= max; i++) {
    const row = [];
    for (let j = 1; j <= max; j++) {
      row.push(i * j);
    }
    table.push(row);
  }
  return table;
};

export const generateQuestion = (max = 50) => {
  const a = Math.floor(Math.random() * max) + 1;
  const b = Math.floor(Math.random() * max) + 1;
  return {
    a,
    b,
    answer: a * b,
    question: `${a} × ${b} = ?`
  };
};

export const generateOptions = (correctAnswer, max = 50) => {
  const options = new Set([correctAnswer]);
  while (options.size < 4) {
    const variation = Math.floor(Math.random() * 10) - 5;
    const option = Math.max(1, correctAnswer + variation);
    options.add(option);
  }
  return Array.from(options).sort(() => Math.random() - 0.5);
};

export const MULTIPLICATION_TIPS = [
  { pattern: "× 10", tip: "Tambahkan 0 di belakang angka (contoh: 7 × 10 = 70)" },
  { pattern: "× 5", tip: "Kalian 10 lalu bagi 2 (contoh: 6 × 5 = 60 ÷ 2 = 30)" },
  { pattern: "× 9", tip: "Kalian 10 kurangi angka itu (contoh: 9 × 7 = 70 - 7 = 63)" },
  { pattern: "× 11", tip: "Ulangi angka 2x untuk 1-9 (contoh: 11 × 3 = 33)" },
  { pattern: "× 12", tip: "Kalian 10 + kalian 2 (contoh: 12 × 4 = 40 + 8 = 48)" },
];

export const GAME_LEVELS = [
  { level: 1, name: "Pemula", range: 10, questions: 5, timePerQuestion: 15, lives: 3 },
  { level: 2, name: "Mudah", range: 12, questions: 7, timePerQuestion: 12, lives: 3 },
  { level: 3, name: "Sedang", range: 15, questions: 10, timePerQuestion: 10, lives: 3 },
  { level: 4, name: "Sulit", range: 20, questions: 12, timePerQuestion: 8, lives: 2 },
  { level: 5, name: "Ahli", range: 30, questions: 15, timePerQuestion: 6, lives: 2 },
  { level: 6, name: "Master", range: 50, questions: 20, timePerQuestion: 5, lives: 1 },
];

export const ACHIEVEMENTS = [
  { id: "first_correct", name: "Pemula Beruntung", desc: "Menjawab soal pertama dengan benar", icon: "🌟" },
  { id: "streak_5", name: "Seri 5", desc: "Menjawab 5 soal berturut-turut benar", icon: "🔥" },
  { id: "streak_10", name: "Seri 10", desc: "Menjawab 10 soal berturut-turut benar", icon: "🚀" },
  { id: "perfect_game", name: "Sempurna", desc: "Menyelesaikan level tanpa kesalahan", icon: "💯" },
  { id: "speed_demon", name: "Cepat", desc: "Menjawab dalam waktu < 3 detik", icon: "⚡" },
  { id: "master_50", name: "Master 50", desc: "Menyelesaikan level Master (sampai 50)", icon: "👑" },
];