export type GoalType = 'strength' | 'weight' | 'consistency';
export type Language = 'en' | 'te';
export type RecordSource = 'manual' | 'coach';

export type Goal = {
  id: string;
  goal_type: GoalType;
  created_at: string;
  updated_at: string;
};

export type WorkoutEntry = {
  id: string;
  title: string;
  durationMinutes: number;
  notes: string;
  loggedAt: string;
  updatedAt: string;
  source: RecordSource;
};

export type MealEntry = {
  id: string;
  description: string;
  portion: string;
  calories: number | null;
  notes: string;
  loggedAt: string;
  updatedAt: string;
  source: RecordSource;
};

export type TodaySummary = {
  workouts: number;
  meals: number;
  minutes: number;
};

export type WorkoutInput = Pick<WorkoutEntry, 'title' | 'durationMinutes' | 'notes' | 'source'>;
export type MealInput = Pick<MealEntry, 'description' | 'notes' | 'source'>
  & Partial<Pick<MealEntry, 'portion' | 'calories'>>;

export interface FitnessRepository {
  getGoal(): Promise<Goal | null>;
  saveGoal(goalType: GoalType): Promise<void>;
  getSetting(key: string): Promise<string | null>;
  setSetting(key: string, value: string): Promise<void>;
  listWorkouts(): Promise<WorkoutEntry[]>;
  addWorkout(entry: WorkoutInput & { loggedAt?: string; confirmed?: boolean }): Promise<void>;
  updateWorkout(id: string, entry: Omit<WorkoutInput, 'source'>): Promise<void>;
  deleteWorkout(id: string): Promise<void>;
  listMeals(): Promise<MealEntry[]>;
  addMeal(entry: MealInput & { loggedAt?: string; confirmed?: boolean }): Promise<void>;
  updateMeal(id: string, entry: Omit<MealInput, 'source'>): Promise<void>;
  deleteMeal(id: string): Promise<void>;
  getTodaySummary(): Promise<TodaySummary>;
}
