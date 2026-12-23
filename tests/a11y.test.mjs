// Accessibility regression test: runs axe-core (WCAG A/AA) on the main views
// in both light and dark themes and fails on serious/critical violations.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright-core');
const axePath = require.resolve('axe-core/axe.min.js');

const PORT = Number(process.env.A11Y_TEST_PORT || 4212);
const BASE = `http://127.0.0.1:${PORT}`;
const dbPath = path.join(os.tmpdir(), `learnhub-a11y-test-${process.pid}.sqlite`);
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';

const VIEWS = [
  ['dashboard', null, '.dashboard'],
  ['friends', 'Teman', '.social-page'],
  ['profile', 'Profil Saya', '.profile-page'],
  ['achievements', 'Pencapaian', '.achievements-gallery'],
  ['statistics', 'Statistik Belajar', '.statistics-page'],
  ['settings', 'Pengaturan', '.settings-page'],
];

let server;
let browser;
let cookie = '';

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
  const reg = await fetch(`${BASE}/api/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ fullName: 'Axe User', email: 'axe@a11y.test', password: 'Password123!' }),
  });
  cookie = reg.headers.get('set-cookie').split(';')[0];
  browser = await chromium.launch({ executablePath: CHROME, headless: true });
});

after(async () => {
  if (browser) await browser.close();
  if (server) server.kill('SIGTERM');
});

const auditTheme = async (theme) => {
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, serviceWorkers: 'block' });
  await context.addInitScript((value) => {
    try { localStorage.setItem('learnhub-theme', value); } catch { /* blocked */ }
  }, theme);
  const index = cookie.indexOf('=');
  await context.addCookies([{ name: cookie.slice(0, index), value: cookie.slice(index + 1), url: BASE }]);
  const page = await context.newPage();

  for (const [name, menuLabel, selector] of VIEWS) {
    await page.goto(BASE, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.dashboard');
    if (menuLabel) {
      await page.click('[data-testid="user-trigger"]');
      await page.click(`[data-testid="user-dropdown"] button:has-text("${menuLabel}")`);
    }
    await page.waitForSelector(selector, { timeout: 15000 }).catch(() => {});
    await page.waitForTimeout(500);
    await page.addScriptTag({ path: axePath });
    const violations = await page.evaluate(async () => {
      const result = await window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa'] } });
      return result.violations
        .filter((v) => v.impact === 'serious' || v.impact === 'critical')
        .map((v) => ({ id: v.id, impact: v.impact, targets: v.nodes.map((n) => n.target.join(' ')) }));
    });
    assert.deepEqual(violations, [], `${theme}/${name} has accessibility violations: ${JSON.stringify(violations)}`);
  }
  await context.close();
};

test('no serious accessibility violations in light theme', async () => {
  await auditTheme('light');
});

test('no serious accessibility violations in dark theme', async () => {
  await auditTheme('dark');
});
