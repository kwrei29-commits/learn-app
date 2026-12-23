// API regression tests for the social/auth features that were added later:
// friends, duels, blocking, password change and session management.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const PORT = Number(process.env.SOCIAL_TEST_PORT || 4175);
const BASE = `http://127.0.0.1:${PORT}`;
const dbPath = path.join(os.tmpdir(), `learnhub-social-test-${process.pid}.sqlite`);

let server;

class Client {
  cookie = '';

  async req(method, endpoint, body) {
    const response = await fetch(BASE + endpoint, {
      method,
      headers: {
        Accept: 'application/json',
        ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
        ...(this.cookie ? { Cookie: this.cookie } : {}),
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
    const setCookie = response.headers.get('set-cookie');
    if (setCookie) this.cookie = setCookie.split(';')[0];
    let data = null;
    try { data = await response.json(); } catch { /* empty body */ }
    return { status: response.status, data };
  }
}

const waitForServer = async () => {
  for (let i = 0; i < 80; i += 1) {
    try {
      const response = await fetch(`${BASE}/api/health`);
      if (response.ok) return;
    } catch { /* not ready yet */ }
    await new Promise((resolve) => setTimeout(resolve, 150));
  }
  throw new Error('server did not become healthy');
};

let emailSeq = 0;
const register = async (fullName) => {
  const client = new Client();
  emailSeq += 1;
  const result = await client.req('POST', '/api/auth/register', {
    fullName,
    email: `${fullName.toLowerCase()}${emailSeq}@social.test`,
    password: 'Password123!',
  });
  assert.ok([200, 201].includes(result.status), `register failed: ${JSON.stringify(result)}`);
  return { client, id: result.data.user.id, email: `${fullName.toLowerCase()}${emailSeq}@social.test` };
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
});

after(() => {
  server?.kill('SIGTERM');
  for (const suffix of ['', '-wal', '-shm']) {
    try { fs.unlinkSync(dbPath + suffix); } catch { /* already gone */ }
  }
});

test('friend request, accept, and search relationship', async () => {
  const alice = await register('Alice');
  const bob = await register('Bob');

  const request = await alice.client.req('POST', '/api/friends/requests', { toUserId: bob.id });
  assert.equal(request.status, 200);
  assert.ok(request.data.requestId);

  const incoming = await bob.client.req('GET', '/api/friends/requests');
  assert.equal(incoming.data.incoming.length, 1);

  const accepted = await bob.client.req('POST', `/api/friends/requests/${request.data.requestId}/accept`, {});
  assert.equal(accepted.status, 200);

  const aliceFriends = await alice.client.req('GET', '/api/friends');
  assert.equal(aliceFriends.data.friends.length, 1);
  assert.equal(aliceFriends.data.friends[0].id, bob.id);

  const search = await alice.client.req('GET', '/api/users/search?q=bob');
  const found = search.data.users.find((u) => u.id === bob.id);
  assert.equal(found?.relationship, 'friend');
});

test('duel invite, accept, answer validation and rejected state', async () => {
  const carol = await register('Carol');
  const dave = await register('Dave');
  const fr = await carol.client.req('POST', '/api/friends/requests', { toUserId: dave.id });
  await dave.client.req('POST', `/api/friends/requests/${fr.data.requestId}/accept`, {});

  const invite = await carol.client.req('POST', '/api/duels', { opponentId: dave.id, categoryId: 'matematika', difficulty: 'easy' });
  assert.equal(invite.status, 200);
  const duelId = invite.data.duelId;

  const accepted = await dave.client.req('POST', `/api/duels/${duelId}/accept`, {});
  assert.equal(accepted.status, 200);

  const state = await carol.client.req('GET', `/api/duels/${duelId}`);
  assert.equal(state.data.duel.status, 'active');
  assert.equal(state.data.questions[0].answered, false);

  const invalid = await carol.client.req('POST', `/api/duels/${duelId}/answer`, { questionIndex: 0, selectedIndex: 99 });
  assert.equal(invalid.status, 400);
  assert.equal(invalid.data.error, 'invalid_answer');

  const valid = await carol.client.req('POST', `/api/duels/${duelId}/answer`, { questionIndex: 0, selectedIndex: 0 });
  assert.equal(valid.status, 200);
  assert.equal(valid.data.state.questions[0].answered, true);

  const second = await carol.client.req('POST', '/api/duels', { opponentId: dave.id, categoryId: 'matematika', difficulty: 'easy' });
  const pendingId = second.data.duelId;
  const rejected = await dave.client.req('POST', `/api/duels/${pendingId}/reject`, {});
  assert.equal(rejected.status, 200);
  const rejectedState = await carol.client.req('GET', `/api/duels/${pendingId}`);
  assert.equal(rejectedState.data.duel.status, 'rejected');
});

test('blocking hides users and removes friendship', async () => {
  const erin = await register('Erin');
  const frank = await register('Frank');
  const fr = await erin.client.req('POST', '/api/friends/requests', { toUserId: frank.id });
  await frank.client.req('POST', `/api/friends/requests/${fr.data.requestId}/accept`, {});

  const blocked = await erin.client.req('POST', `/api/users/${frank.id}/block`, {});
  assert.equal(blocked.status, 200);

  assert.equal((await erin.client.req('GET', '/api/friends')).data.friends.length, 0);
  assert.equal((await frank.client.req('GET', '/api/friends')).data.friends.length, 0);
  assert.equal((await erin.client.req('GET', '/api/users/search?q=frank')).data.users.length, 0);
  assert.equal((await frank.client.req('GET', '/api/users/search?q=erin')).data.users.length, 0);

  const request = await frank.client.req('POST', '/api/friends/requests', { toUserId: erin.id });
  assert.equal(request.status, 403);
  assert.equal(request.data.error, 'blocked');

  const unblocked = await erin.client.req('DELETE', `/api/users/${frank.id}/block`, {});
  assert.equal(unblocked.status, 200);
  const afterUnblock = await frank.client.req('POST', '/api/friends/requests', { toUserId: erin.id });
  assert.equal(afterUnblock.status, 200);
});

test('password change and logout from other devices', async () => {
  const gina = await register('Gina');
  const secondDevice = new Client();
  const login = await secondDevice.req('POST', '/api/auth/login', { email: gina.email, password: 'Password123!' });
  assert.equal(login.status, 200);

  const wrong = await gina.client.req('POST', '/api/auth/password', { currentPassword: 'wrong', newPassword: 'Password456!' });
  assert.equal(wrong.status, 400);
  assert.equal(wrong.data.error, 'invalid_current_password');

  const changed = await gina.client.req('POST', '/api/auth/password', { currentPassword: 'Password123!', newPassword: 'Password456!' });
  assert.equal(changed.status, 200);

  const oldLogin = await new Client().req('POST', '/api/auth/login', { email: gina.email, password: 'Password123!' });
  assert.equal(oldLogin.status, 401);
  const newLogin = await new Client().req('POST', '/api/auth/login', { email: gina.email, password: 'Password456!' });
  assert.equal(newLogin.status, 200);

  const logoutAll = await gina.client.req('POST', '/api/auth/logout-all', {});
  assert.equal(logoutAll.status, 200);
  assert.ok(logoutAll.data.removed >= 1);
  assert.equal((await secondDevice.req('GET', '/api/auth/me')).data.authenticated, false);
  assert.equal((await gina.client.req('GET', '/api/auth/me')).data.authenticated, true);
});

test('user reports are validated, deduplicated and admin-only for listing', async () => {
  const hana = await register('Hana');
  const ivan = await register('Ivan');

  const anon = await new Client().req('POST', `/api/users/${ivan.id}/report`, { reason: 'spam' });
  assert.equal(anon.status, 401);

  const self = await hana.client.req('POST', `/api/users/${hana.id}/report`, { reason: 'spam' });
  assert.equal(self.status, 400);

  const badReason = await hana.client.req('POST', `/api/users/${ivan.id}/report`, { reason: 'nonsense' });
  assert.equal(badReason.status, 400);
  assert.equal(badReason.data.error, 'invalid_reason');

  const missing = await hana.client.req('POST', '/api/users/usr_missing/report', { reason: 'spam' });
  assert.equal(missing.status, 404);

  const ok = await hana.client.req('POST', `/api/users/${ivan.id}/report`, { reason: 'harassment', details: 'Kata kasar di duel' });
  assert.equal(ok.status, 200);
  assert.equal(ok.data.ok, true);
  assert.equal(ok.data.alreadyReported, false);

  const again = await hana.client.req('POST', `/api/users/${ivan.id}/report`, { reason: 'spam' });
  assert.equal(again.status, 200);
  assert.equal(again.data.alreadyReported, true);

  const forbidden = await hana.client.req('GET', '/api/users/reports');
  assert.equal(forbidden.status, 403);
});

test('active sessions can be listed and revoked one by one', async () => {
  const jo = await register('Jo');
  const second = new Client();
  const login = await second.req('POST', '/api/auth/login', { email: jo.email, password: 'Password123!' });
  assert.equal(login.status, 200);

  const listed = await jo.client.req('GET', '/api/auth/sessions');
  assert.equal(listed.status, 200);
  const sessions = listed.data.sessions;
  assert.equal(sessions.length, 2);
  assert.equal(sessions.filter((s) => s.current).length, 1);
  const other = sessions.find((s) => !s.current);
  assert.ok(other?.id);

  const revoked = await jo.client.req('DELETE', `/api/auth/sessions/${other.id}`);
  assert.equal(revoked.status, 200);
  assert.equal(revoked.data.removed, 1);

  assert.equal((await second.req('GET', '/api/auth/me')).data.authenticated, false);
  assert.equal((await jo.client.req('GET', '/api/auth/me')).data.authenticated, true);

  const current = (await jo.client.req('GET', '/api/auth/sessions')).data.sessions.find((s) => s.current);
  const selfRevoke = await jo.client.req('DELETE', `/api/auth/sessions/${current.id}`);
  assert.equal(selfRevoke.status, 404);
});

test('email change requires password and enforces uniqueness', async () => {
  const kai = await register('Kai');
  const luna = await register('Luna');

  const wrongPw = await kai.client.req('POST', '/api/auth/email', { email: 'kai.new@social.test', currentPassword: 'wrong' });
  assert.equal(wrongPw.status, 400);
  assert.equal(wrongPw.data.error, 'invalid_current_password');

  const invalid = await kai.client.req('POST', '/api/auth/email', { email: 'bukan-email', currentPassword: 'Password123!' });
  assert.equal(invalid.status, 400);

  const same = await kai.client.req('POST', '/api/auth/email', { email: kai.email, currentPassword: 'Password123!' });
  assert.equal(same.status, 400);
  assert.equal(same.data.error, 'same_email');

  const taken = await kai.client.req('POST', '/api/auth/email', { email: luna.email, currentPassword: 'Password123!' });
  assert.equal(taken.status, 409);

  const ok = await kai.client.req('POST', '/api/auth/email', { email: 'kai.baru@social.test', currentPassword: 'Password123!' });
  assert.equal(ok.status, 200);
  assert.equal(ok.data.email, 'kai.baru@social.test');

  const oldLogin = await new Client().req('POST', '/api/auth/login', { email: kai.email, password: 'Password123!' });
  assert.equal(oldLogin.status, 401);
  const newLogin = await new Client().req('POST', '/api/auth/login', { email: 'kai.baru@social.test', password: 'Password123!' });
  assert.equal(newLogin.status, 200);
});

test('admin can list and resolve reports', async () => {
  const mia = await register('Mia');
  const noa = await register('Noa');

  const sent = await mia.client.req('POST', `/api/users/${noa.id}/report`, { reason: 'spam', details: 'Spam link' });
  assert.equal(sent.status, 200);

  assert.equal((await mia.client.req('GET', '/api/users/reports')).status, 403);

  const { DatabaseSync } = await import('node:sqlite');
  const raw = new DatabaseSync(dbPath);
  raw.prepare("UPDATE users SET role = 'admin' WHERE id = ?").run(mia.id);
  raw.close();

  const listed = await mia.client.req('GET', '/api/users/reports');
  assert.equal(listed.status, 200);
  const report = listed.data.reports.find((r) => r.reportedUser.id === noa.id);
  assert.ok(report);
  assert.equal(report.resolvedAt, null);

  const resolved = await mia.client.req('POST', `/api/users/reports/${report.id}/resolve`, {});
  assert.equal(resolved.status, 200);
  assert.ok(resolved.data.resolvedAt);

  const after = await mia.client.req('GET', '/api/users/reports');
  assert.ok(after.data.reports.find((r) => r.id === report.id).resolvedAt);

  const noaResolve = await noa.client.req('POST', `/api/users/reports/${report.id}/resolve`, {});
  assert.equal(noaResolve.status, 403);
});

test('account data can be exported and the account deleted with password', async () => {
  const zoe = await register('Zoe');

  const exported = await zoe.client.req('GET', '/api/auth/export');
  assert.equal(exported.status, 200);
  assert.equal(exported.data.user.id, zoe.id);
  assert.equal(exported.data.user.email, zoe.email);

  const wrong = await zoe.client.req('POST', '/api/auth/delete-account', { password: 'wrong' });
  assert.equal(wrong.status, 400);
  assert.equal(wrong.data.error, 'invalid_current_password');

  const deleted = await zoe.client.req('POST', '/api/auth/delete-account', { password: 'Password123!' });
  assert.equal(deleted.status, 200);
  assert.equal((await zoe.client.req('GET', '/api/auth/me')).data.authenticated, false);

  const login = await new Client().req('POST', '/api/auth/login', { email: zoe.email, password: 'Password123!' });
  assert.equal(login.status, 401);
});
