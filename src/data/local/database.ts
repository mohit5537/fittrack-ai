import type { SQLiteDatabase } from 'expo-sqlite';

export async function migrateDatabase(db: SQLiteDatabase) {
  const result = await db.getFirstAsync<{ user_version: number }>('PRAGMA user_version');
  const version = result?.user_version ?? 0;

  if (version < 1) {
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS settings (
        key TEXT PRIMARY KEY NOT NULL,
        value TEXT NOT NULL
      );
      CREATE TABLE IF NOT EXISTS goals (
        id TEXT PRIMARY KEY NOT NULL CHECK (id = 'local'),
        goal_type TEXT NOT NULL CHECK (goal_type IN ('strength', 'weight', 'consistency')),
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );
    `);
    await db.execAsync('PRAGMA user_version = 1');
  }

  if (version < 2) {
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS workouts (
        id TEXT PRIMARY KEY NOT NULL,
        title TEXT NOT NULL,
        duration_minutes INTEGER NOT NULL CHECK (duration_minutes > 0),
        notes TEXT NOT NULL DEFAULT '',
        logged_at TEXT NOT NULL,
        source TEXT NOT NULL CHECK (source IN ('manual', 'coach'))
      );
      CREATE INDEX IF NOT EXISTS workouts_logged_at_idx ON workouts (logged_at DESC);
      CREATE TABLE IF NOT EXISTS meals (
        id TEXT PRIMARY KEY NOT NULL,
        description TEXT NOT NULL,
        notes TEXT NOT NULL DEFAULT '',
        logged_at TEXT NOT NULL,
        source TEXT NOT NULL CHECK (source IN ('manual', 'coach'))
      );
      CREATE INDEX IF NOT EXISTS meals_logged_at_idx ON meals (logged_at DESC);
    `);
    await db.execAsync('PRAGMA user_version = 2');
  }

  if (version < 3) {
    await db.execAsync(`
      ALTER TABLE workouts ADD COLUMN updated_at TEXT NOT NULL DEFAULT '';
      ALTER TABLE meals ADD COLUMN portion TEXT NOT NULL DEFAULT '';
      ALTER TABLE meals ADD COLUMN calories INTEGER CHECK (calories IS NULL OR calories >= 0);
      ALTER TABLE meals ADD COLUMN updated_at TEXT NOT NULL DEFAULT '';
      UPDATE workouts SET updated_at = logged_at WHERE updated_at = '';
      UPDATE meals SET updated_at = logged_at WHERE updated_at = '';
    `);
    await db.execAsync('PRAGMA user_version = 3');
  }
}
