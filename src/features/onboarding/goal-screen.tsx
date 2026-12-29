import { router } from 'expo-router';
import { useState } from 'react';
import { Text, View } from 'react-native';

import { useFitnessRepository } from '@/data/repositories/fitness-repository-provider';
import type { GoalType } from '@/data/repositories/fitness-repository';
import { useAppState } from '@/shared/app-state';
import { Body, Eyebrow, GoalOption, Page, PrimaryButton, Title } from '@/shared/ui';

export function GoalScreen() {
  const repository = useFitnessRepository();
  const { t } = useAppState();
  const [goal, setGoal] = useState<GoalType | null>(null);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState(false);

  async function finishSetup() {
    if (!goal || saving) return;
    setSaving(true);
    setSaveError(false);
    try {
      await repository.saveGoal(goal);
      router.replace('/(tabs)');
    } catch {
      setSaveError(true);
    } finally {
      setSaving(false);
    }
  }

  return (
    <Page>
      <View style={{ gap: 18, paddingTop: 14 }}>
        <Eyebrow>{t('stepTwo')}</Eyebrow>
        <Title>{t('goalTitle')}</Title>
        <Body>{t('goalBody')}</Body>
      </View>

      <View style={{ gap: 12 }}>
        <GoalOption goal="strength" title={t('strength')} description={t('strengthDescription')} selected={goal === 'strength'} onPress={setGoal} />
        <GoalOption goal="weight" title={t('weight')} description={t('weightDescription')} selected={goal === 'weight'} onPress={setGoal} />
        <GoalOption goal="consistency" title={t('consistency')} description={t('consistencyDescription')} selected={goal === 'consistency'} onPress={setGoal} />
      </View>

      {saveError && <Text accessibilityRole="alert" style={{ color: '#C44343', fontSize: 14 }}>{t('saveError')}</Text>}
      <PrimaryButton label={saving ? '…' : t('finishSetup')} disabled={!goal || saving} onPress={finishSetup} />
    </Page>
  );
}
