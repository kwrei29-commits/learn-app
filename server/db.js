// Database layer for LearnHub.
//
// - Local development / self-hosting: Node's built-in SQLite file in ./data.
// - Production (Vercel): Turso / libSQL over HTTP, configured with the
//   TURSO_DATABASE_URL + TURSO_AUTH_TOKEN environment variables.
//
// Both drivers expose the same small async interface so route handlers do not
// care where the data lives: all(), get(), run(), exec() and transaction(fn).
import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createClient } from '@libsql/client/web';

const serverDir = path.dirname(fileURLToPath(import.meta.url));
const defaultDbPath = path.join(serverDir, '..', 'data', 'learnhub.sqlite');

const getDbPath = () => process.env.LEARNHUB_DB_PATH || defaultDbPath;

const getRemoteConfig = () => {
  const url = process.env.TURSO_DATABASE_URL || process.env.LIBSQL_URL || process.env.LEARNHUB_DB_URL || '';
  if (!url) return null;
  const authToken = process.env.TURSO_AUTH_TOKEN || process.env.LIBSQL_AUTH_TOKEN || process.env.LEARNHUB_DB_TOKEN || '';
  return { url, authToken };
};

export const isRemoteDb = () => Boolean(getRemoteConfig());

const SCHEMA_STATEMENTS = [
  `CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    username TEXT NOT NULL,
    username_lower TEXT NOT NULL UNIQUE,
    email TEXT,
    email_lower TEXT,
    full_name TEXT,
    password_hash TEXT NOT NULL,
    password_salt TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'siswa',
    base_xp INTEGER NOT NULL DEFAULT 0,
    claimed_xp INTEGER NOT NULL DEFAULT 0,
    xp INTEGER NOT NULL DEFAULT 0,
    snapshot_json TEXT,
    avatar_url TEXT,
    created_at INTEGER NOT NULL,
    updated_at INTEGER NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS sessions (
    token_hash TEXT PRIMARY KEY,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created_at INTEGER NOT NULL,
    expires_at INTEGER NOT NULL
  )`,
  'CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_id)',
  `CREATE TABLE IF NOT EXISTS achievement_claims (
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    achievement_id TEXT NOT NULL,
    reward_xp INTEGER NOT NULL,
    claimed_at INTEGER NOT NULL,
    PRIMARY KEY (user_id, achievement_id)
  )`,
  'CREATE INDEX IF NOT EXISTS idx_claims_user ON achievement_claims(user_id)',
  `CREATE TABLE IF NOT EXISTS quiz_claims (
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    attempt_id TEXT NOT NULL,
    category_id TEXT NOT NULL,
    difficulty TEXT NOT NULL,
    correct_count INTEGER NOT NULL,
    total_count INTEGER NOT NULL,
    reward_xp INTEGER NOT NULL,
    reward_coins INTEGER NOT NULL,
    claimed_at INTEGER NOT NULL,
    PRIMARY KEY (user_id, attempt_id)
  )`,
  'CREATE INDEX IF NOT EXISTS idx_quiz_claims_user ON quiz_claims(user_id)',
  `CREATE TABLE IF NOT EXISTS avatars (
    id TEXT PRIMARY KEY,
    user_id TEXT,
    mime TEXT NOT NULL,
    size INTEGER NOT NULL,
    bytes BLOB NOT NULL,
    created_at INTEGER NOT NULL
  )`,
  'CREATE INDEX IF NOT EXISTS idx_avatars_user ON avatars(user_id)',
];

const EMAIL_INDEX_SQL = `CREATE UNIQUE INDEX IF NOT EXISTS idx_users_email_lower
  ON users(email_lower) WHERE email_lower IS NOT NULL`;

// Lightweight migrations for local databases created before email / avatar support.
const COLUMN_MIGRATIONS = [
  ['avatar_url', 'ALTER TABLE users ADD COLUMN avatar_url TEXT'],
  ['email', 'ALTER TABLE users ADD COLUMN email TEXT'],
  ['email_lower', 'ALTER TABLE users ADD COLUMN email_lower TEXT'],
  ['full_name', 'ALTER TABLE users ADD COLUMN full_name TEXT'],
];

// ---------- Local SQLite (node:sqlite) ----------

const createLocalDb = (dbPath) => {
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  const raw = new DatabaseSync(dbPath);
  raw.exec('PRAGMA journal_mode = WAL');
  raw.exec('PRAGMA busy_timeout = 5000');
  raw.exec('PRAGMA foreign_keys = ON');

  for (const statement of SCHEMA_STATEMENTS) raw.exec(statement);

  const columns = raw.prepare('PRAGMA table_info(users)').all().map((column) => column.name);
  for (const [name, sql] of COLUMN_MIGRATIONS) {
    if (!columns.includes(name)) raw.exec(sql);
  }
  raw.exec(EMAIL_INDEX_SQL);
  raw.exec("UPDATE users SET full_name = username WHERE full_name IS NULL OR TRIM(full_name) = ''");

  // Local SQLite has a single connection, so every operation is serialized
  // through a promise queue. That keeps transactions isolated from concurrent
  // requests while still letting handlers use the async API.
  let queue = Promise.resolve();
  const withLock = (task) => {
    const result = queue.then(task, task);
    queue = result.then(() => {}, () => {});
    return result;
  };

  const all = (sql, params = []) => raw.prepare(sql).all(...params);
  const get = (sql, params = []) => raw.prepare(sql).get(...params);
  const run = (sql, params = []) => {
    const result = raw.prepare(sql).run(...params);
    return {
      changes: Number(result.changes || 0),
      lastInsertRowid: Number(result.lastInsertRowid || 0),
    };
  };
  const exec = (sql) => { raw.exec(sql); };

  const runner = {
    all: async (sql, params = []) => all(sql, params),
    get: async (sql, params = []) => get(sql, params),
    run: async (sql, params = []) => run(sql, params),
  };

  const transaction = (fn) => withLock(async () => {
    raw.exec('BEGIN IMMEDIATE');
    try {
      const result = await fn({ ...runner, exec: async (sql) => exec(sql) });
      raw.exec('COMMIT');
      return result;
    } catch (error) {
      try { raw.exec('ROLLBACK'); } catch { /* ignore */ }
      throw error;
    }
  });

  return {
    driver: 'sqlite',
    all: (sql, params) => withLock(() => runner.all(sql, params)),
    get: (sql, params) => withLock(() => runner.get(sql, params)),
    run: (sql, params) => withLock(() => runner.run(sql, params)),
    exec: (sql) => withLock(async () => exec(sql)),
    transaction,
  };
};

// ---------- Remote Turso / libSQL ----------

const createRemoteDb = (config) => {
  const client = createClient({ url: config.url, authToken: config.authToken || undefined });
  const toArgs = (params = []) => params.map((value) => (value === undefined ? null : value));

  const runnerFor = (target) => ({
    all: async (sql, params = []) => (await target.execute({ sql, args: toArgs(params) })).rows,
    get: async (sql, params = []) => (await target.execute({ sql, args: toArgs(params) })).rows[0],
    run: async (sql, params = []) => {
      const result = await target.execute({ sql, args: toArgs(params) });
      return {
        changes: Number(result.rowsAffected || 0),
        lastInsertRowid: result.lastInsertRowid != null ? Number(result.lastInsertRowid) : 0,
      };
    },
  });

  let readyPromise = null;
  const ready = () => {
    if (!readyPromise) {
      readyPromise = (async () => {
        await client.executeMultiple(`${SCHEMA_STATEMENTS.join(';\n')};`);
        const base = runnerFor(client);
        const columns = (await base.all("SELECT name FROM pragma_table_info('users')")).map((column) => column.name);
        for (const [name, sql] of COLUMN_MIGRATIONS) {
          if (!columns.includes(name)) await base.run(sql);
        }
        await client.executeMultiple(`${EMAIL_INDEX_SQL};`);
      })().catch((error) => {
        readyPromise = null;
        throw error;
      });
    }
    return readyPromise;
  };

  const base = runnerFor(client);
  const withReady = (fn) => async (...args) => {
    await ready();
    return fn(...args);
  };

  const transaction = async (fn) => {
    await ready();
    const tx = await client.transaction('write');
    try {
      const result = await fn({ ...runnerFor(tx), exec: async (sql) => { await tx.executeMultiple(sql); } });
      await tx.commit();
      return result;
    } catch (error) {
      try { await tx.rollback(); } catch { /* ignore */ }
      throw error;
    } finally {
      try { tx.close(); } catch { /* ignore */ }
    }
  };

  return {
    driver: 'libsql',
    all: withReady(base.all),
    get: withReady(base.get),
    run: withReady(base.run),
    exec: withReady(async (sql) => { await client.executeMultiple(sql); }),
    transaction,
  };
};

export const getDb = () => {
  if (globalThis.__learnhubDb) return globalThis.__learnhubDb;
  const remote = getRemoteConfig();
  const db = remote ? createRemoteDb(remote) : createLocalDb(getDbPath());
  globalThis.__learnhubDb = db;
  return db;
};

export const getDbPathInfo = () => getDbPath();
