import { useCallback, useState } from 'react';
import { useFocusEffect } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

import { useFitnessRepository } from '@/data/repositories/fitness-repository-provider';
import type { MealEntry, WorkoutEntry } from '@/data/repositories/fitness-repository';
import { useAppState } from '@/shared/app-state';
import { Body, BrandMark, Page, PrimaryButton, SectionHeading, SurfaceCard, TextField, Title, useAppColors } from '@/shared/ui';

type RecentEntry =
  | { kind: 'workout'; id: string; title: string; time: string; detail: string }
  | { kind: 'meal'; id: string; title: string; time: string; detail: string };

function InlineAction({ label, onPress, color }: { label: string; onPress: () => void; color: string }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} hitSlop={8}>
      <Text style={{ color, fontSize: 14, fontWeight: '700', paddingVertical: 8 }}>{label}</Text>
    </Pressable>
  );
}

export function ActivityScreen() {
  const repository = useFitnessRepository();
  const { language, t } = useAppState();
  const colors = useAppColors();
  const [workouts, setWorkouts] = useState<WorkoutEntry[]>([]);
  const [meals, setMeals] = useState<MealEntry[]>([]);
  const [workoutName, setWorkoutName] = useState('');
  const [workoutMinutes, setWorkoutMinutes] = useState('');
  const [workoutNote, setWorkoutNote] = useState('');
  const [mealDescription, setMealDescription] = useState('');
  const [mealPortion, setMealPortion] = useState('');
  const [mealCalories, setMealCalories] = useState('');
  const [mealNote, setMealNote] = useState('');
  const [editingWorkoutId, setEditingWorkoutId] = useState<string | null>(null);
  const [editingMealId, setEditingMealId] = useState<string | null>(null);
  const [editWorkoutName, setEditWorkoutName] = useState('');
  const [editWorkoutMinutes, setEditWorkoutMinutes] = useState('');
  const [editWorkoutNote, setEditWorkoutNote] = useState('');
  const [editMealDescription, setEditMealDescription] = useState('');
  const [editMealPortion, setEditMealPortion] = useState('');
  const [editMealCalories, setEditMealCalories] = useState('');
  const [editMealNote, setEditMealNote] = useState('');
  const [pendingDelete, setPendingDelete] = useState<{ kind: 'workout' | 'meal'; id: string } | null>(null);
  const [saving, setSaving] = useState<string | null>(null);
  const [message, setMessage] = useState('');

  const reload = useCallback(async () => {
    const [nextWorkouts, nextMeals] = await Promise.all([
      repository.listWorkouts(),
      repository.listMeals(),
    ]);
    setWorkouts(nextWorkouts);
    setMeals(nextMeals);
  }, [repository]);

  useFocusEffect(useCallback(() => {
    let active = true;
    const load = async () => {
      try {
        const [nextWorkouts, nextMeals] = await Promise.all([
          repository.listWorkouts(),
          repository.listMeals(),
        ]);
        if (!active) return;
        setWorkouts(nextWorkouts);
        setMeals(nextMeals);
      } catch {
        if (active) setMessage(t('saveError'));
      }
    };
    void load();
    return () => { active = false; };
  }, [repository, t]));

  async function saveWorkout() {
    const duration = Number(workoutMinutes);
    if (!workoutName.trim() || !Number.isInteger(duration) || duration < 1) {
      setMessage(t('enterWorkout'));
      return;
    }
    setSaving('workout');
    setMessage('');
    try {
      await repository.addWorkout({
        title: workoutName,
        durationMinutes: duration,
        notes: workoutNote,
        source: 'manual',
      });
      setWorkoutName('');
      setWorkoutMinutes('');
      setWorkoutNote('');
      await reload();
    } catch {
      setMessage(t('saveError'));
    } finally {
      setSaving(null);
    }
  }

  async function saveMeal() {
    const calories = mealCalories.trim() ? Number(mealCalories) : null;
    if (!mealDescription.trim()) {
      setMessage(t('enterMeal'));
      return;
    }
    if (calories !== null && (!Number.isInteger(calories) || calories < 0)) {
      setMessage(t('invalidCalories'));
      return;
    }
    setSaving('meal');
    setMessage('');
    try {
      await repository.addMeal({
        description: mealDescription,
        portion: mealPortion,
        calories,
        notes: mealNote,
        source: 'manual',
      });
      setMealDescription('');
      setMealPortion('');
      setMealCalories('');
      setMealNote('');
      await reload();
    } catch {
      setMessage(t('saveError'));
    } finally {
      setSaving(null);
    }
  }

  function beginWorkoutEdit(entry: WorkoutEntry) {
    setEditingMealId(null);
    setEditingWorkoutId(entry.id);
    setEditWorkoutName(entry.title);
    setEditWorkoutMinutes(String(entry.durationMinutes));
    setEditWorkoutNote(entry.notes);
    setPendingDelete(null);
    setMessage('');
  }

  function beginMealEdit(entry: MealEntry) {
    setEditingWorkoutId(null);
    setEditingMealId(entry.id);
    setEditMealDescription(entry.description);
    setEditMealPortion(entry.portion);
    setEditMealCalories(entry.calories === null ? '' : String(entry.calories));
    setEditMealNote(entry.notes);
    setPendingDelete(null);
    setMessage('');
  }

  async function saveWorkoutEdit(id: string) {
    const duration = Number(editWorkoutMinutes);
    if (!editWorkoutName.trim() || !Number.isInteger(duration) || duration < 1) {
      setMessage(t('enterWorkout'));
      return;
    }
    setSaving(`edit-workout-${id}`);
    setMessage('');
    try {
      await repository.updateWorkout(id, {
        title: editWorkoutName,
        durationMinutes: duration,
        notes: editWorkoutNote,
      });
      setEditingWorkoutId(null);
      await reload();
    } catch {
      setMessage(t('saveError'));
    } finally {
      setSaving(null);
    }
  }

  async function saveMealEdit(id: string) {
    const calories = editMealCalories.trim() ? Number(editMealCalories) : null;
    if (!editMealDescription.trim()) {
      setMessage(t('enterMeal'));
      return;
    }
    if (calories !== null && (!Number.isInteger(calories) || calories < 0)) {
      setMessage(t('invalidCalories'));
      return;
    }
    setSaving(`edit-meal-${id}`);
    setMessage('');
    try {
      await repository.updateMeal(id, {
        description: editMealDescription,
        portion: editMealPortion,
        calories,
        notes: editMealNote,
      });
      setEditingMealId(null);
      await reload();
    } catch {
      setMessage(t('saveError'));
    } finally {
      setSaving(null);
    }
  }

  async function deleteEntry() {
    if (!pendingDelete || saving) return;
    const entry = pendingDelete;
    setSaving(`delete-${entry.kind}-${entry.id}`);
    setMessage('');
    try {
      if (entry.kind === 'workout') await repository.deleteWorkout(entry.id);
      else await repository.deleteMeal(entry.id);
      setPendingDelete(null);
      if (editingWorkoutId === entry.id) setEditingWorkoutId(null);
      if (editingMealId === entry.id) setEditingMealId(null);
      await reload();
      setMessage(t('entryDeleted'));
    } catch {
      setMessage(t('saveError'));
    } finally {
      setSaving(null);
    }
  }

  const recent: RecentEntry[] = [
    ...workouts.map((entry) => ({
      kind: 'workout' as const,
      id: entry.id,
      title: entry.title,
      time: entry.loggedAt,
      detail: `${entry.durationMinutes} ${t('minutesShort')}${entry.notes ? ` · ${entry.notes}` : ''}`,
    })),
    ...meals.map((entry) => ({
      kind: 'meal' as const,
      id: entry.id,
      title: entry.description,
      time: entry.loggedAt,
      detail: [entry.portion, entry.calories === null ? '' : `${entry.calories} kcal`, entry.notes]
        .filter(Boolean)
        .join(' · '),
    })),
  ].sort((a, b) => b.time.localeCompare(a.time)).slice(0, 12);

  function formatLoggedAt(value: string) {
    return new Date(value).toLocaleDateString(language === 'te' ? 'te-IN' : 'en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  }

  return (
    <Page>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <BrandMark />
        <View style={{ gap: 3 }}>
          <Text style={{ color: colors.text, fontSize: 17, fontWeight: '800' }}>{t('appName')}</Text>
          <Text style={{ color: colors.muted, fontSize: 13 }}>{t('activity')}</Text>
        </View>
      </View>
      <Title>{t('activityTitle')}</Title>

      <SurfaceCard>
        <SectionHeading>{t('workoutLog')}</SectionHeading>
        <TextField accessibilityLabel={t('workoutName')} value={workoutName} onChangeText={setWorkoutName} placeholder={t('workoutName')} />
        <TextField accessibilityLabel={t('workoutMinutes')} value={workoutMinutes} onChangeText={setWorkoutMinutes} placeholder={t('workoutMinutes')} keyboardType="numeric" />
        <TextField accessibilityLabel={t('workoutNote')} value={workoutNote} onChangeText={setWorkoutNote} placeholder={t('workoutNote')} />
        <PrimaryButton label={saving === 'workout' ? '…' : t('saveWorkout')} disabled={saving !== null} onPress={saveWorkout} />
      </SurfaceCard>

      <SurfaceCard>
        <SectionHeading>{t('mealLog')}</SectionHeading>
        <TextField accessibilityLabel={t('mealDescription')} value={mealDescription} onChangeText={setMealDescription} placeholder={t('mealDescription')} multiline />
        <TextField accessibilityLabel={t('portion')} value={mealPortion} onChangeText={setMealPortion} placeholder={t('portion')} />
        <TextField accessibilityLabel={t('calories')} value={mealCalories} onChangeText={setMealCalories} placeholder={t('calories')} keyboardType="numeric" />
        <TextField accessibilityLabel={t('mealNote')} value={mealNote} onChangeText={setMealNote} placeholder={t('mealNote')} />
        <PrimaryButton label={saving === 'meal' ? '…' : t('saveMeal')} disabled={saving !== null} onPress={saveMeal} />
      </SurfaceCard>

      {message ? <Text accessibilityRole="alert" style={{ color: message === t('entryDeleted') ? colors.primary : '#B54747', fontSize: 14 }}>{message}</Text> : null}

      <View style={{ gap: 12 }}>
        <SectionHeading>{t('recentActivity')}</SectionHeading>
        {recent.length === 0 ? (
          <Body>{t('emptyActivity')}</Body>
        ) : recent.map((entry) => {
          const editing = entry.kind === 'workout'
            ? editingWorkoutId === entry.id
            : editingMealId === entry.id;
          const deletePending = pendingDelete?.id === entry.id && pendingDelete.kind === entry.kind;
          return (
            <SurfaceCard key={`${entry.kind}-${entry.id}`} style={{ padding: 16 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <View style={{ width: 42, height: 42, borderRadius: 14, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{ color: colors.primary, fontSize: 19, fontWeight: '800' }}>{entry.kind === 'workout' ? '↗' : '•'}</Text>
                </View>
                <View style={{ flex: 1, gap: 3 }}>
                  <Text style={{ color: colors.text, fontSize: 15, fontWeight: '700' }}>{entry.title}</Text>
                  {entry.detail ? <Text style={{ color: colors.muted, fontSize: 13 }}>{entry.detail}</Text> : null}
                  <Text style={{ color: colors.muted, fontSize: 12 }}>{formatLoggedAt(entry.time)}</Text>
                </View>
              </View>

              {editing && entry.kind === 'workout' ? (
                <View style={{ gap: 10, paddingTop: 8 }}>
                  <TextField accessibilityLabel={t('workoutName')} value={editWorkoutName} onChangeText={setEditWorkoutName} placeholder={t('workoutName')} />
                  <TextField accessibilityLabel={t('workoutMinutes')} value={editWorkoutMinutes} onChangeText={setEditWorkoutMinutes} placeholder={t('workoutMinutes')} keyboardType="numeric" />
                  <TextField accessibilityLabel={t('workoutNote')} value={editWorkoutNote} onChangeText={setEditWorkoutNote} placeholder={t('workoutNote')} />
                  <PrimaryButton label={saving === `edit-workout-${entry.id}` ? '…' : t('saveChanges')} disabled={saving !== null} onPress={() => saveWorkoutEdit(entry.id)} />
                </View>
              ) : null}

              {editing && entry.kind === 'meal' ? (
                <View style={{ gap: 10, paddingTop: 8 }}>
                  <TextField accessibilityLabel={t('mealDescription')} value={editMealDescription} onChangeText={setEditMealDescription} placeholder={t('mealDescription')} multiline />
                  <TextField accessibilityLabel={t('portion')} value={editMealPortion} onChangeText={setEditMealPortion} placeholder={t('portion')} />
                  <TextField accessibilityLabel={t('calories')} value={editMealCalories} onChangeText={setEditMealCalories} placeholder={t('calories')} keyboardType="numeric" />
                  <TextField accessibilityLabel={t('mealNote')} value={editMealNote} onChangeText={setEditMealNote} placeholder={t('mealNote')} />
                  <PrimaryButton label={saving === `edit-meal-${entry.id}` ? '…' : t('saveChanges')} disabled={saving !== null} onPress={() => saveMealEdit(entry.id)} />
                </View>
              ) : null}

              {deletePending ? (
                <View style={{ gap: 10, paddingTop: 10 }}>
                  <Body>{t('confirmDelete')}</Body>
                  <View style={{ flexDirection: 'row', gap: 20, alignItems: 'center' }}>
                    <InlineAction label={t('cancel')} onPress={() => setPendingDelete(null)} color={colors.text} />
                    <InlineAction label={saving?.startsWith('delete-') ? '…' : t('deleteEntry')} onPress={deleteEntry} color="#B54747" />
                  </View>
                </View>
              ) : (
                <View style={{ flexDirection: 'row', gap: 20, alignItems: 'center', paddingTop: 8 }}>
                  <InlineAction
                    label={editing ? t('cancel') : t('editEntry')}
                    onPress={() => {
                      setPendingDelete(null);
                      if (editing) {
                        setEditingWorkoutId(null);
                        setEditingMealId(null);
                      } else if (entry.kind === 'workout') {
                        const workout = workouts.find((item) => item.id === entry.id);
                        if (workout) beginWorkoutEdit(workout);
                      } else {
                        const meal = meals.find((item) => item.id === entry.id);
                        if (meal) beginMealEdit(meal);
                      }
                    }}
                    color={colors.primary}
                  />
                  <InlineAction
                    label={t('deleteEntry')}
                    onPress={() => {
                      setEditingWorkoutId(null);
                      setEditingMealId(null);
                      setPendingDelete({ kind: entry.kind, id: entry.id });
                    }}
                    color="#B54747"
                  />
                </View>
              )}
            </SurfaceCard>
          );
        })}
      </View>
    </Page>
  );
}
