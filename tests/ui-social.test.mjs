// UI regression tests for the social features that depend on several
// lazy-loaded chunks: friend search and the duel match screen.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { DatabaseSync } from 'node:sqlite';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright-core');

const PORT = Number(process.env.SOCIAL_UI_TEST_PORT || 4177);
const BASE = `http://127.0.0.1:${PORT}`;
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const dbPath = path.join(os.tmpdir(), `learnhub-social-ui-${process.pid}.sqlite`);

let server;
let browser;
let seq = 0;

const waitForServer = async () => {
  for (let i = 0; i < 80; i += 1) {
    try {
      const response = await fetch(`${BASE}/api/health`);
      if (response.ok) return;
    } catch { /* not ready */ }
    await new Promise((resolve) => setTimeout(resolve, 150));
  }
  throw new Error('server did not become healthy');
};

const registerUser = async (fullName) => {
  seq += 1;
  const email = `${fullName.toLowerCase()}${seq}@uitest.dev`;
  const response = await fetch(`${BASE}/api/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ fullName, email, password: 'Password123!' }),
  });
  const cookie = response.headers.get('set-cookie')?.split(';')[0] || '';
  const data = await response.json();
  assert.ok(data?.user?.id, `register ${fullName} failed: ${JSON.stringify(data)}`);
  return { id: data.user.id, cookie, email };
};

const api = async (cookie, method, endpoint, body) => {
  const response = await fetch(BASE + endpoint, {
    method,
    headers: {
      Accept: 'application/json',
      ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
      ...(cookie ? { Cookie: cookie } : {}),
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  let data = null;
  try { data = await response.json(); } catch { /* empty body */ }
  return { status: response.status, data };
};

const openAs = async (cookie) => {
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, serviceWorkers: 'block' });
  const index = cookie.indexOf('=');
  await context.addCookies([{ name: cookie.slice(0, index), value: cookie.slice(index + 1), url: BASE }]);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto(BASE, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('.dashboard');
  return { context, page, errors };
};

const openMenuView = async (page, label) => {
  await page.click('[data-testid="user-trigger"]');
  await page.click(`[data-testid="user-dropdown"] button:has-text("${label}")`);
};

before(async () => {
  for (const suffix of ['', '-wal', '-shm']) {
    try { fs.unlinkSync(dbPath + suffix); } catch { /* no file */ }
  }
  server = spawn(process.execPath, ['server/index.js'], {
    cwd: process.cwd(),
    env: { ...process.env, PORT: String(PORT), LEARNHUB_DB_PATH: dbPath },
    stdio: 'ignore',
  });
  await waitForServer();
  browser = await chromium.launch({ executablePath: CHROME, headless: true });
});

after(async () => {
  if (browser) await browser.close();
  server?.kill('SIGTERM');
  for (const suffix of ['', '-wal', '-shm']) {
    try { fs.unlinkSync(dbPath + suffix); } catch { /* already gone */ }
  }
});

test('friend search shows each relationship and updates after accepting', async () => {
  const alice = await registerUser('Alice');
  const bob = await registerUser('Bob');
  const carol = await registerUser('Carol');

  // Bob has sent Alice a request; Alice and Carol are already friends.
  await api(bob.cookie, 'POST', '/api/friends/requests', { toUserId: alice.id });
  const aliceCarol = await api(alice.cookie, 'POST', '/api/friends/requests', { toUserId: carol.id });
  await api(carol.cookie, 'POST', `/api/friends/requests/${aliceCarol.data.requestId}/accept`, {});

  const { context, page, errors } = await openAs(alice.cookie);
  await openMenuView(page, 'Teman');
  await page.waitForSelector('.social-page');
  await page.click('.social-tab:has-text("Cari Pengguna")');
  await page.waitForSelector('.social-search');

  const search = async (term) => {
    await page.fill('.social-input', term);
    // Pencarian otomatis (debounce) bisa membuat tombol sementara disabled;
    // tunggu sampai bisa diklik supaya test tidak flaky.
    await page.waitForFunction(() => {
      const btn = document.querySelector('.social-search button[type="submit"]');
      return btn && !btn.disabled;
    });
    await page.click('.social-search button[type="submit"]');
    await page.waitForTimeout(700);
    return (await page.locator('.social-list .social-card').allInnerTexts()).map((text) => text.replace(/\s+/g, ' ').trim());
  };

  assert.match((await search('bob')).join(' '), /Terima/);
  await page.click('.social-card:has-text("Bob") button:has-text("Terima")');
  await page.waitForTimeout(900);
  const bobAfter = (await search('bob')).join(' ');
  assert.match(bobAfter, /Teman/);
  assert.doesNotMatch(bobAfter, /Terima/);
  assert.match((await search('carol')).join(' '), /Teman/);

  assert.deepEqual(errors, []);
  await context.close();
});

test('duel options are styled, answers lock, review lists questions and rematch works', async () => {
  const erin = await registerUser('Erin');
  const frank = await registerUser('Frank');
  const request = await api(erin.cookie, 'POST', '/api/friends/requests', { toUserId: frank.id });
  await api(frank.cookie, 'POST', `/api/friends/requests/${request.data.requestId}/accept`, {});

  const duel = await api(erin.cookie, 'POST', '/api/duels', { opponentId: frank.id, categoryId: 'matematika', difficulty: 'easy' });
  assert.equal(duel.status, 200);
  await api(frank.cookie, 'POST', `/api/duels/${duel.data.duelId}/accept`, {});

  const { context, page, errors } = await openAs(erin.cookie);
  await openMenuView(page, 'Quiz Duel');
  await page.waitForSelector('.duel-page');
  await page.click('.duel-history-item:has-text("vs Frank") button:has-text("Buka")');
  await page.waitForSelector('.quiz-question-card');
  await page.waitForTimeout(2200); // let the VS overlay disappear

  const widths = await page.locator('.quiz-question-card .quiz-option').evaluateAll((els) => els.map((el) => el.getBoundingClientRect().width));
  assert.ok(widths.length >= 2, 'expected answer options');
  assert.ok(widths.every((width) => width > 200), `options should be full width, got ${widths.join(',')}`);

  await page.locator('.quiz-question-card .quiz-option').first().click();
  await page.waitForTimeout(700);
  const allDisabled = await page.locator('.quiz-question-card .quiz-option').evaluateAll((els) => els.every((el) => el.disabled));
  assert.equal(allDisabled, true, 'all options should lock after answering');

  // Force the duel to finish like the timer would.
  const db = new DatabaseSync(dbPath);
  db.prepare("UPDATE duels SET started_at = ? WHERE status = 'active'").run(Date.now() - 200000);
  db.close();

  await page.waitForSelector('.duel-result-banner', { timeout: 12000 });
  await page.click('button:has-text("Review Jawaban")');
  await page.waitForSelector('.duel-review');
  assert.ok(await page.locator('.duel-review-item').count() >= 1, 'review should list questions');

  await page.click('button:has-text("Tantang Lagi")');
  await page.waitForSelector('.duel-wait:has-text("Menunggu lawan")', { timeout: 10000 });

  assert.deepEqual(errors, []);
  await context.close();
});
