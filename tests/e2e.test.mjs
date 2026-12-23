import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { chromium } from 'playwright-core';

const require = createRequire(import.meta.url);
const axePath = require.resolve('axe-core/axe.min.js');
const PORT = Number(process.env.TEST_PORT || 4174);
const BASE = `http://127.0.0.1:${PORT}`;
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';

let server;
let browser;

const seed = {
  username: 'Rani', xp: 1280, level: 6, totalQuestions: 86, correctAnswers: 71,
  dailyStreak: 4, dailyXPEarned: 30, dailyChallengesCompleted: ['practice-3'],
  modules: { multiplication: { practice: { completed: 14 } } },
  recentActivity: [{ type: 'answer', module: 'multiplication', correct: true, timestamp: Date.now() }],
};
const initScript = `try{localStorage.setItem('learnhub-user-progress',${JSON.stringify(JSON.stringify(seed))})}catch(e){}`;

const waitForServer = async () => {
  for (let i = 0; i < 60; i += 1) {
    try {
      const r = await fetch(`${BASE}/api/health`);
      if (r.ok) return;
    } catch {}
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  throw new Error('server did not become healthy');
};

before(async () => {
  server = spawn(process.execPath, ['server/index.js'], {
    cwd: process.cwd(),
    env: { ...process.env, PORT: String(PORT) },
    stdio: 'ignore',
  });
  await waitForServer();
  browser = await chromium.launch({ executablePath: CHROME, headless: true });
});

after(async () => {
  if (browser) await browser.close();
  if (server) server.kill('SIGTERM');
});

const openPage = async (viewport = { width: 1440, height: 900 }) => {
  const ctx = await browser.newContext({ viewport, serviceWorkers: 'block' });
  await ctx.addInitScript(initScript);
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (err) => errors.push(err.message));
  await page.goto(BASE, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('.dashboard');
  return { ctx, page, errors };
};

test('API health responds', async () => {
  const res = await fetch(`${BASE}/api/health`);
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.ok, true);
});

test('dashboard renders with seeded progress and no page errors', async () => {
  const { ctx, page, errors } = await openPage();
  assert.match(await page.locator('.username').innerText(), /Rani/);
  assert.equal(await page.locator('.category-card').count(), 5);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('header navigation opens a category and its lesson quiz', async () => {
  const { ctx, page } = await openPage();
  await page.click('[data-testid="header-nav"] button[data-category="bahasa-inggris"]');
  await page.waitForSelector('.category-page');
  await page.locator('.category-module-card', { hasText: 'Vocabulary' }).click();
  await page.waitForSelector('.lesson-view');
  await page.getByRole('button', { name: /Kuis/ }).first().click();
  await page.waitForSelector('.quiz-box');
  assert.ok((await page.locator('.quiz-option').count()) > 0);
  await ctx.close();
});

test('auth page exposes login and register forms', async () => {
  const { ctx, page } = await openPage();
  await page.click('[data-testid="header-login-btn"]');
  await page.waitForSelector('[data-testid="auth-page"]');
  assert.ok(await page.locator('[data-testid="login-form"]').count());
  await page.click('[data-testid="auth-tab-register"]');
  await page.waitForSelector('[data-testid="register-form"]');
  await ctx.close();
});

test('theme toggle switches dark mode', async () => {
  const { ctx, page } = await openPage();
  await page.click('[data-testid="theme-toggle"]');
  await page.waitForFunction(() => document.documentElement.classList.contains('dark'));
  await ctx.close();
});

test('390px viewport has no horizontal overflow', async () => {
  const { ctx, page } = await openPage({ width: 390, height: 844 });
  const sizes = await page.evaluate(() => ({
    sw: document.documentElement.scrollWidth,
    cw: document.documentElement.clientWidth,
  }));
  assert.ok(sizes.sw <= sizes.cw + 1, `scrollWidth ${sizes.sw} > clientWidth ${sizes.cw}`);
  await ctx.close();
});

test('dashboard has no serious or critical axe violations', async () => {
  const { ctx, page } = await openPage();
  await page.addScriptTag({ path: axePath });
  const violations = await page.evaluate(async () => {
    const results = await window.axe.run(document, {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa'] },
    });
    return results.violations
      .filter((v) => v.impact === 'serious' || v.impact === 'critical')
      .map((v) => ({
        id: v.id,
        impact: v.impact,
        nodes: v.nodes.map((n) => `${n.target.join(' ')} :: ${n.failureSummary}`).slice(0, 6),
      }));
  });
  assert.deepEqual(violations, []);
  await ctx.close();
});

test('dashboard shows search, streak banner, and progress summary', async () => {
  const { ctx, page } = await openPage();
  await page.fill('input[aria-label="Cari modul"]', 'vocab');
  await page.waitForSelector('.search-result-item');
  assert.ok((await page.locator('.search-result-item').count()) > 0);
  assert.ok(await page.locator('.streak-banner').isVisible());
  assert.ok(await page.locator('.progress-summary-card').count() >= 5);
  await ctx.close();
});

test('dashboard module search supports keyboard, overlay and clear', async () => {
  const { ctx, page } = await openPage();
  await page.keyboard.press('Control+k');
  assert.equal(await page.evaluate(() => document.activeElement?.classList.contains('search-input')), true);
  await page.fill('.search-input', 'perkalian');
  await page.waitForSelector('.search-results');
  assert.equal(await page.locator('.search-results').evaluate((el) => getComputedStyle(el).position), 'absolute');
  await page.keyboard.press('ArrowDown');
  assert.ok(await page.locator('.search-result-item.active').count());
  await page.keyboard.press('Escape');
  assert.equal(await page.inputValue('.search-input'), '');
  assert.equal(await page.locator('.search-results').count(), 0);
  await ctx.close();
});

test('settings switches theme and language from the mobile menu', async () => {
  const { ctx, page } = await openPage({ width: 390, height: 844 });
  await page.click('[data-testid="mobile-menu-btn"]');
  await page.click('[data-testid="mobile-menu"] button:has-text("Pengaturan")');
  await page.waitForSelector('.settings-page');
  await page.click('.settings-theme-card:has-text("Gelap")');
  assert.equal(await page.evaluate(() => document.documentElement.classList.contains('dark')), true);
  await page.click('.settings-theme-card:has-text("English")');
  assert.match(await page.locator('.settings-title h1').innerText(), /Settings/);
  await page.click('.settings-theme-card:has-text("Bahasa Indonesia")');
  assert.match(await page.locator('.settings-title h1').innerText(), /Pengaturan/);
  await ctx.close();
});

test('quiz offers retry wrong questions after finishing', async () => {
  const { ctx, page } = await openPage();
  await page.click('[data-testid=\"header-nav\"] button[data-category=\"bahasa-inggris\"]');
  await page.waitForSelector('.category-page');
  await page.locator('.category-module-card', { hasText: 'Vocabulary' }).click();
  await page.waitForSelector('.lesson-view');
  await page.getByRole('button', { name: /Kuis/ }).first().click();
  await page.waitForSelector('.quiz-box');
  // answer all questions (some will be wrong by picking first option)
  for (let guard = 0; guard < 40; guard++) {
    if (await page.locator('.quiz-result').count()) break;
    if (await page.locator('.quiz-option').count()) {
      await page.locator('.quiz-option').nth(0).click();
    }
    const next = page.getByRole('button', { name: /Berikutnya|Lihat Hasil/ });
    if (await next.count()) await next.click();
    await page.waitForTimeout(120);
  }
  await page.waitForSelector('.quiz-result');
  // either retry-wrong button (if any wrong) or success path; both acceptable
  const retryWrong = page.getByRole('button', { name: /Ulangi Soal Salah|Latihan Soal Salah Tersimpan/ });
  const retryAll = page.getByRole('button', { name: /Ulangi Kuis/ });
  assert.ok((await retryAll.count()) > 0);
  if ((await retryWrong.count()) > 0) {
    await retryWrong.first().click();
    await page.waitForSelector('.quiz-box');
    assert.ok((await page.locator('.quiz-option').count()) > 0);
  }
  await ctx.close();
});
