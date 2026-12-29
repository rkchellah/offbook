import { openDatabaseAsync, type SQLiteDatabase } from 'expo-sqlite';
import { DEFAULT_PACE } from './scriptText';

export type Script = { id: number; title: string; body: string; updatedAt: number };
export type ReadingSettings = {
  /** Words per minute. */
  pace: number;
  fontSize: number;
  /** 0 is next to the camera, 1 is just above the record button. */
  position: number;
};

export const DEFAULT_SETTINGS: ReadingSettings = {
  pace: DEFAULT_PACE,
  fontSize: 28,
  position: 0,
};

let database: Promise<SQLiteDatabase> | null = null;

function open(): Promise<SQLiteDatabase> {
  database ??= prepare().catch((error) => {
    database = null; // Let the next call try again.
    throw error;
  });
  return database;
}

async function prepare(): Promise<SQLiteDatabase> {
  const db = await openDatabaseAsync('me.db');
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS scripts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      body TEXT NOT NULL,
      updatedAt INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value REAL NOT NULL);
  `);
  return db;
}

export async function listScripts(): Promise<Script[]> {
  const db = await open();
  return db.getAllAsync<Script>('SELECT * FROM scripts ORDER BY updatedAt DESC, id DESC');
}

export async function saveScript(
  id: number | null,
  title: string,
  body: string,
): Promise<Script> {
  const db = await open();
  const updatedAt = Date.now();
  if (id !== null) {
    await db.runAsync(
      'UPDATE scripts SET title = ?, body = ?, updatedAt = ? WHERE id = ?',
      title, body, updatedAt, id,
    );
    return { id, title, body, updatedAt };
  }
  const result = await db.runAsync(
    'INSERT INTO scripts (title, body, updatedAt) VALUES (?, ?, ?)',
    title, body, updatedAt,
  );
  return { id: result.lastInsertRowId, title, body, updatedAt };
}

export async function deleteScript(id: number): Promise<void> {
  const db = await open();
  await db.runAsync('DELETE FROM scripts WHERE id = ?', id);
}

export async function loadSettings(): Promise<ReadingSettings> {
  const db = await open();
  const rows = await db.getAllAsync<{ key: string; value: number }>('SELECT * FROM settings');
  return { ...DEFAULT_SETTINGS, ...Object.fromEntries(rows.map((row) => [row.key, row.value])) };
}

export async function saveSettings(settings: ReadingSettings): Promise<void> {
  const db = await open();
  await db.runAsync(
    "INSERT OR REPLACE INTO settings (key, value) VALUES ('pace', ?), ('fontSize', ?), ('position', ?)",
    settings.pace, settings.fontSize, settings.position,
  );
}
