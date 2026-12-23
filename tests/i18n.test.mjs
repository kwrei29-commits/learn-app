// Guards the i18n foundation: every key used in the UI must exist in both
// languages, and the two dictionaries must stay in sync.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { getTranslationKeys, LANGUAGES } from '../src/i18n.js';

const SRC = path.resolve('src');
const EXTENSIONS = new Set(['.js', '.jsx']);

const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
  const full = path.join(dir, entry.name);
  if (entry.isDirectory()) return walk(full);
  return EXTENSIONS.has(path.extname(entry.name)) ? [full] : [];
});

const usedKeys = () => {
  const keys = new Set();
  const patterns = [
    /\bt\(\s*['"]([A-Za-z0-9_.]+)['"]/g,
    /\btranslate\([^,]+,\s*['"]([A-Za-z0-9_.]+)['"]/g,
  ];
  for (const file of walk(SRC)) {
    const code = fs.readFileSync(file, 'utf8');
    for (const pattern of patterns) {
      for (const match of code.matchAll(pattern)) keys.add(match[1]);
    }
  }
  return keys;
};

const keysByLanguage = Object.fromEntries(
  LANGUAGES.map((lang) => [lang.id, new Set(getTranslationKeys(lang.id))]),
);

test('semua bahasa punya daftar kunci yang sama', () => {
  const [first, ...rest] = LANGUAGES.map((lang) => lang.id);
  for (const language of rest) {
    const missing = [...keysByLanguage[first]].filter((key) => !keysByLanguage[language].has(key));
    const extra = [...keysByLanguage[language]].filter((key) => !keysByLanguage[first].has(key));
    assert.deepEqual(missing, [], `kunci hilang di ${language}: ${missing.join(', ')}`);
    assert.deepEqual(extra, [], `kunci berlebih di ${language}: ${extra.join(', ')}`);
  }
});

test('setiap kunci yang dipakai UI ada di semua bahasa', () => {
  for (const key of usedKeys()) {
    for (const lang of LANGUAGES) {
      assert.ok(keysByLanguage[lang.id].has(key), `kunci "${key}" tidak ada di bahasa ${lang.id}`);
    }
  }
});
