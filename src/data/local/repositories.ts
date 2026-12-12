import type { SQLiteDatabase } from 'expo-sqlite';

export type GoalType = 'strength' | 'weight' | 'consistency';
export type Language = 'en' | 'te';

export type Goal = {
  id: string;
  goal_type: GoalType;
  created_at: string;
  updated_at: string;
};

export async function getGoal(db: SQLiteDatabase) {
  return db.getFirstAsync<Goal>("SELECT * FROM goals WHERE id = 'local'");
}

export async function saveGoal(db: SQLiteDatabase, goalType: GoalType) {
  const now = new Date().toISOString();
  await db.runAsync(
    `INSERT INTO goals (id, goal_type, created_at, updated_at)
     VALUES ('local', ?, ?, ?)
     ON CONFLICT(id) DO UPDATE SET goal_type = excluded.goal_type, updated_at = excluded.updated_at`,
    goalType,
    now,
    now,
  );
}

export async function getSetting(db: SQLiteDatabase, key: string) {
  const row = await db.getFirstAsync<{ value: string }>(
    'SELECT value FROM settings WHERE key = ?',
    key,
  );
  return row?.value ?? null;
}

export async function setSetting(db: SQLiteDatabase, key: string, value: string) {
  await db.runAsync(
    'INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value',
    key,
    value,
  );
}
