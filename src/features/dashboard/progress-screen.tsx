import { useCallback, useState } from 'react';
import { useFocusEffect } from 'expo-router';
import { Text, View } from 'react-native';

import { useFitnessRepository } from '@/data/repositories/fitness-repository-provider';
import { useAppState } from '@/shared/app-state';
import { Body, BrandMark, Page, SectionHeading, SurfaceCard, Title, useAppColors } from '@/shared/ui';

export function ProgressScreen() {
  const repository = useFitnessRepository();
  const { t } = useAppState();
  const colors = useAppColors();
  const [counts, setCounts] = useState({ workouts: 0, meals: 0, minutes: 0 });

  useFocusEffect(useCallback(() => {
    let active = true;
    const load = async () => {
      try {
        const today = await repository.getTodaySummary();
        if (!active) return;
        setCounts(today);
      } catch {
        // Keep the empty summary visible when local data cannot be read.
      }
    };
    void load();
    return () => { active = false; };
  }, [repository]));

  return (
    <Page>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingTop: 8 }}>
        <BrandMark />
        <Text style={{ color: colors.text, fontSize: 17, fontWeight: '800' }}>{t('appName')}</Text>
      </View>
      <Title>{t('progress')}</Title>
      <Body>{t('keepGoing')}</Body>
      <SurfaceCard>
        <SectionHeading>{t('todaySummary')}</SectionHeading>
        {[
          [t('workoutCount'), String(counts.workouts)],
          [t('mealCount'), String(counts.meals)],
          [t('totalMinutes'), String(counts.minutes)],
        ].map(([label, value]) => (
          <View key={label} style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: colors.border }}>
            <Text style={{ color: colors.muted, fontSize: 15 }}>{label}</Text>
            <Text style={{ color: colors.primary, fontSize: 21, fontWeight: '800' }}>{value}</Text>
          </View>
        ))}
      </SurfaceCard>
      <SurfaceCard style={{ minHeight: 120, justifyContent: 'center' }}>
        <Body>{t('progressBody')}</Body>
      </SurfaceCard>
    </Page>
  );
}
