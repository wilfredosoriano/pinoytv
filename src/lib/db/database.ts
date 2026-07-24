import * as SQLite from 'expo-sqlite';
import type { SQLiteDatabase } from 'expo-sqlite';
import * as m001 from './migrations/001_init';
import * as m002 from './migrations/002_custom_streams';
import * as m003 from './migrations/003_custom_stream_category';
import * as m004 from './migrations/004_custom_stream_notify_state';
import * as m005 from './migrations/005_notifications';
import * as m006 from './migrations/006_drop_facebook_streams';
import * as m007 from './migrations/007_drop_tiktok_streams';

export const DB_NAME = 'pinoytv.db';

const migrations = [m001, m002, m003, m004, m005, m006, m007];

let dbPromise: Promise<SQLiteDatabase> | null = null;

async function runMigrations(db: SQLiteDatabase): Promise<void> {
  await db.execAsync(
    'CREATE TABLE IF NOT EXISTS _migrations (name TEXT PRIMARY KEY, applied_at INTEGER NOT NULL);'
  );

  for (const migration of migrations) {
    const existing = await db.getFirstAsync<{ name: string }>(
      'SELECT name FROM _migrations WHERE name = ?;',
      [migration.name]
    );
    if (existing) continue;

    await db.execAsync(migration.sql);
    await db.runAsync('INSERT INTO _migrations (name, applied_at) VALUES (?, ?);', [
      migration.name,
      Date.now(),
    ]);
  }
}

export function getDb(): Promise<SQLiteDatabase> {
  if (!dbPromise) {
    dbPromise = (async () => {
      const db = await SQLite.openDatabaseAsync(DB_NAME);
      await runMigrations(db);
      return db;
    })();
  }
  return dbPromise;
}
