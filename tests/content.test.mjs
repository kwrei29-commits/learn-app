import test from 'node:test';
import assert from 'node:assert/strict';
import { CATEGORY_CONTENT } from '../src/data/categoryContent.js';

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
