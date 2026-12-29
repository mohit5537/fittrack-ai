import type { SQLiteDatabase } from 'expo-sqlite';

import type {
  FitnessRepository,
  Goal,
  GoalType,
  MealEntry,
  MealInput,
  RecordSource,
  TodaySummary,
  WorkoutEntry,
  WorkoutInput,
} from '@/data/repositories/fitness-repository';

type WorkoutRow = {
  id: string;
  title: string;
  duration_minutes: number;
  notes: string;
  logged_at: string;
  updated_at: string;
  source: RecordSource;
};

type MealRow = {
  id: string;
  description: string;
  portion: string;
  calories: number | null;
  notes: string;
  logged_at: string;
  updated_at: string;
  source: RecordSource;
};

type SummaryRow = { count: number; minutes?: number };

function getTodayBounds() {
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  const end = new Date(start);
  end.setDate(end.getDate() + 1);
  return { start: start.toISOString(), end: end.toISOString() };
}

function createId() {
  return `entry_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

function requireConfirmation(source: RecordSource, confirmed?: boolean) {
  if (source === 'coach' && confirmed !== true) {
    throw new Error('Coach suggestions must be reviewed and confirmed before saving.');
  }
}

export class SQLiteFitnessRepository implements FitnessRepository {
  constructor(private readonly db: SQLiteDatabase) {}

  getGoal() {
    return this.db.getFirstAsync<Goal>("SELECT * FROM goals WHERE id = 'local'");
  }

  async saveGoal(goalType: GoalType) {
    const now = new Date().toISOString();
    await this.db.runAsync(
      `INSERT INTO goals (id, goal_type, created_at, updated_at)
       VALUES ('local', ?, ?, ?)
       ON CONFLICT(id) DO UPDATE SET goal_type = excluded.goal_type, updated_at = excluded.updated_at`,
      goalType,
      now,
      now,
    );
  }

  async getSetting(key: string) {
    const row = await this.db.getFirstAsync<{ value: string }>(
      'SELECT value FROM settings WHERE key = ?',
      key,
    );
    return row?.value ?? null;
  }

  async setSetting(key: string, value: string) {
    await this.db.runAsync(
      'INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value',
      key,
      value,
    );
  }

  async listWorkouts(): Promise<WorkoutEntry[]> {
    const rows = await this.db.getAllAsync<WorkoutRow>(
      'SELECT * FROM workouts ORDER BY logged_at DESC',
    );
    return rows.map((row) => ({
      id: row.id,
      title: row.title,
      durationMinutes: row.duration_minutes,
      notes: row.notes,
      loggedAt: row.logged_at,
      updatedAt: row.updated_at,
      source: row.source,
    }));
  }

  async addWorkout(entry: WorkoutInput & { loggedAt?: string; confirmed?: boolean }) {
    requireConfirmation(entry.source, entry.confirmed);
    const title = entry.title.trim();
    if (!title || !Number.isInteger(entry.durationMinutes) || entry.durationMinutes < 1) {
      throw new Error('A workout title and a positive whole-number duration are required.');
    }
    const loggedAt = entry.loggedAt ?? new Date().toISOString();
    await this.db.runAsync(
      'INSERT INTO workouts (id, title, duration_minutes, notes, logged_at, updated_at, source) VALUES (?, ?, ?, ?, ?, ?, ?)',
      createId(),
      title,
      entry.durationMinutes,
      entry.notes.trim(),
      loggedAt,
      loggedAt,
      entry.source,
    );
  }

  async updateWorkout(id: string, entry: Omit<WorkoutInput, 'source'>) {
    const title = entry.title.trim();
    if (!title || !Number.isInteger(entry.durationMinutes) || entry.durationMinutes < 1) {
      throw new Error('A workout title and a positive whole-number duration are required.');
    }
    const result = await this.db.runAsync(
      'UPDATE workouts SET title = ?, duration_minutes = ?, notes = ?, updated_at = ? WHERE id = ?',
      title,
      entry.durationMinutes,
      entry.notes.trim(),
      new Date().toISOString(),
      id,
    );
    if (result.changes === 0) throw new Error('Workout was not found.');
  }

  async deleteWorkout(id: string) {
    const result = await this.db.runAsync(
      'DELETE FROM workouts WHERE id = ?',
      id,
    );
    if (result.changes === 0) throw new Error('Workout was not found.');
  }

  async listMeals(): Promise<MealEntry[]> {
    const rows = await this.db.getAllAsync<MealRow>(
      'SELECT * FROM meals ORDER BY logged_at DESC',
    );
    return rows.map((row) => ({
      id: row.id,
      description: row.description,
      portion: row.portion,
      calories: row.calories,
      notes: row.notes,
      loggedAt: row.logged_at,
      updatedAt: row.updated_at,
      source: row.source,
    }));
  }

  async addMeal(entry: MealInput & { loggedAt?: string; confirmed?: boolean }) {
    requireConfirmation(entry.source, entry.confirmed);
    const description = entry.description.trim();
    if (!description) throw new Error('A meal description is required.');
    if (entry.calories !== undefined && entry.calories !== null
      && (!Number.isInteger(entry.calories) || entry.calories < 0)) {
      throw new Error('Calories must be a non-negative whole number.');
    }
    const loggedAt = entry.loggedAt ?? new Date().toISOString();
    await this.db.runAsync(
      'INSERT INTO meals (id, description, portion, calories, notes, logged_at, updated_at, source) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      createId(),
      description,
      entry.portion?.trim() ?? '',
      entry.calories ?? null,
      entry.notes.trim(),
      loggedAt,
      loggedAt,
      entry.source,
    );
  }

  async updateMeal(id: string, entry: Omit<MealInput, 'source'>) {
    const description = entry.description.trim();
    if (!description) throw new Error('A meal description is required.');
    if (entry.calories !== undefined && entry.calories !== null
      && (!Number.isInteger(entry.calories) || entry.calories < 0)) {
      throw new Error('Calories must be a non-negative whole number.');
    }
    const result = await this.db.runAsync(
      'UPDATE meals SET description = ?, portion = ?, calories = ?, notes = ?, updated_at = ? WHERE id = ?',
      description,
      entry.portion?.trim() ?? '',
      entry.calories ?? null,
      entry.notes.trim(),
      new Date().toISOString(),
      id,
    );
    if (result.changes === 0) throw new Error('Meal was not found.');
  }

  async deleteMeal(id: string) {
    const result = await this.db.runAsync(
      'DELETE FROM meals WHERE id = ?',
      id,
    );
    if (result.changes === 0) throw new Error('Meal was not found.');
  }

  async getTodaySummary(): Promise<TodaySummary> {
    const { start, end } = getTodayBounds();
    const [workouts, meals] = await Promise.all([
      this.db.getFirstAsync<SummaryRow>(
        'SELECT COUNT(*) AS count, COALESCE(SUM(duration_minutes), 0) AS minutes FROM workouts WHERE deleted_at IS NULL AND logged_at >= ? AND logged_at < ?',
        start,
        end,
      ),
      this.db.getFirstAsync<SummaryRow>(
        'SELECT COUNT(*) AS count FROM meals WHERE deleted_at IS NULL AND logged_at >= ? AND logged_at < ?',
        start,
        end,
      ),
    ]);
    return {
      workouts: workouts?.count ?? 0,
      meals: meals?.count ?? 0,
      minutes: workouts?.minutes ?? 0,
    };
  }
}
