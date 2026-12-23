import test from 'node:test';
import assert from 'node:assert/strict';
import { CATEGORY_CONTENT } from '../src/data/categoryContent.js';
import { ACHIEVEMENTS, DAILY_CHALLENGES } from '../src/data/gamification.js';
import { ACHIEVEMENT_I18N_EN, DAILY_CHALLENGE_I18N_EN } from '../src/data/contentI18n.js';
import { MODULE_CONTENT_EN } from '../src/data/categoryContent.en.js';

const MIN_QUESTIONS_PER_MODULE = 15;

const modules = [];
for (const [categoryId, category] of Object.entries(CATEGORY_CONTENT)) {
  for (const [moduleId, module] of Object.entries(category.modules)) {
    modules.push({ categoryId, moduleId, module });
  }
}

test('setiap kategori punya minimal satu modul', () => {
  for (const category of Object.values(CATEGORY_CONTENT)) {
    assert.ok(Object.keys(category.modules).length > 0);
  }
});

test(`setiap modul punya minimal ${MIN_QUESTIONS_PER_MODULE} soal`, () => {
  for (const { categoryId, moduleId, module } of modules) {
    assert.ok(Array.isArray(module.quiz), `${categoryId}/${moduleId} tidak punya quiz`);
    assert.ok(
      module.quiz.length >= MIN_QUESTIONS_PER_MODULE,
      `${categoryId}/${moduleId} hanya punya ${module.quiz.length} soal`,
    );
  }
});

test('struktur tiap soal valid (opsi unik, answer valid, explain ada)', () => {
  for (const { categoryId, moduleId, module } of modules) {
    module.quiz.forEach((item, index) => {
      const label = `${categoryId}/${moduleId} soal #${index + 1}`;
      assert.equal(typeof item.q, 'string', `${label}: q harus string`);
      assert.ok(item.q.trim().length > 0, `${label}: q kosong`);
      assert.ok(Array.isArray(item.options), `${label}: options harus array`);
      assert.equal(item.options.length, 4, `${label}: harus 4 opsi`);
      assert.equal(
        new Set(item.options).size,
        item.options.length,
        `${label}: opsi duplikat`,
      );
      assert.ok(
        Number.isInteger(item.answer) && item.answer >= 0 && item.answer < item.options.length,
        `${label}: answer di luar jangkauan`,
      );
      assert.equal(typeof item.explain, 'string', `${label}: explain harus string`);
      assert.ok(item.explain.trim().length > 0, `${label}: explain kosong`);
    });
  }
});

test('tidak ada soal duplikat dalam satu modul', () => {
  for (const { categoryId, moduleId, module } of modules) {
    const seen = new Set();
    for (const item of module.quiz) {
      const key = item.q.trim().toLowerCase();
      assert.ok(!seen.has(key), `${categoryId}/${moduleId}: soal duplikat "${item.q}"`);
      seen.add(key);
    }
  }
});

test('semua achievement dan tantangan harian punya terjemahan Inggris', () => {
  for (const achievement of ACHIEVEMENTS) {
    const translation = ACHIEVEMENT_I18N_EN[achievement.id];
    assert.ok(translation, `achievement "${achievement.id}" belum diterjemahkan`);
    assert.ok(translation.name && translation.description, `terjemahan "${achievement.id}" tidak lengkap`);
  }
  for (const challenge of DAILY_CHALLENGES) {
    const translation = DAILY_CHALLENGE_I18N_EN[challenge.id];
    assert.ok(translation, `tantangan "${challenge.id}" belum diterjemahkan`);
    assert.ok(translation.name && translation.description, `terjemahan "${challenge.id}" tidak lengkap`);
  }
});

test('overlay konten Inggris cocok dengan modul aslinya', () => {
  for (const [key, overlay] of Object.entries(MODULE_CONTENT_EN)) {
    const [categoryId, moduleId] = key.split(':');
    const source = CATEGORY_CONTENT[categoryId]?.modules?.[moduleId];
    assert.ok(source, `overlay "${key}" tidak punya modul asal`);
    if (overlay.quiz) {
      assert.equal(overlay.quiz.length, source.quiz.length, `jumlah soal "${key}" berbeda`);
      overlay.quiz.forEach((item, i) => {
        assert.equal(item.answer, source.quiz[i].answer, `jawaban benar "${key}" #${i + 1} berubah posisi`);
        assert.equal(item.options.length, 4, `"${key}" #${i + 1} harus 4 opsi`);
        assert.ok(item.explain, `"${key}" #${i + 1} tanpa penjelasan`);
      });
    }
    if (overlay.materials) {
      assert.equal(overlay.materials.length, source.materials.length, `jumlah materi "${key}" berbeda`);
    }
  }
});
