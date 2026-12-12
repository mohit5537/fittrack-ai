import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import { useSQLiteContext } from 'expo-sqlite';

import { getGoal, type GoalType } from '@/data/local/repositories';
import { useAppState } from '@/shared/app-state';
import { Body, BrandMark, Eyebrow, GoalLabel, Page, SurfaceCard, Title, useAppColors } from '@/shared/ui';

export function DashboardScreen() {
  const db = useSQLiteContext();
  const { t } = useAppState();
  const colors = useAppColors();
  const [goal, setGoal] = useState<GoalType | null>(null);

  useEffect(() => {
    let active = true;
    getGoal(db).then((savedGoal) => {
      if (!active) return;
      if (savedGoal) setGoal(savedGoal.goal_type);
      else router.replace('/onboarding');
    });
    return () => {
      active = false;
    };
  }, [db]);

  return (
    <Page>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingTop: 8 }}>
        <BrandMark />
        <View style={{ flex: 1, gap: 3 }}>
          <Text style={{ color: colors.text, fontSize: 17, fontWeight: '800' }}>{t('appName')}</Text>
          <Text style={{ color: colors.muted, fontSize: 13 }}>{t('goodMorning')}</Text>
        </View>
        <View style={{ width: 42, height: 42, borderRadius: 15, backgroundColor: colors.surfaceMuted, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ color: colors.primary, fontSize: 20, fontWeight: '700' }}>✦</Text>
        </View>
      </View>

      <View style={{ gap: 9, paddingTop: 6 }}>
        <Eyebrow>{t('today')}</Eyebrow>
        <Title>{t('today')}</Title>
      </View>

      <SurfaceCard style={{ backgroundColor: colors.primary, borderColor: colors.primary, padding: 23, minHeight: 170, justifyContent: 'space-between' }}>
        <Text style={{ color: '#E5F7EC', fontSize: 12, fontWeight: '800', letterSpacing: 1.4 }}>{t('todayFocus').toUpperCase()}</Text>
        <View style={{ gap: 7 }}>
          <Text style={{ color: '#FFFFFF', fontSize: 26, lineHeight: 32, fontWeight: '800' }}>
            {goal ? <GoalLabel goal={goal} /> : ' '}
          </Text>
          <Text style={{ color: '#E5F7EC', fontSize: 14 }}>{t('dashboardFocusBody')}</Text>
        </View>
      </SurfaceCard>

      <View style={{ gap: 12 }}>
        <Text style={{ color: colors.text, fontSize: 18, fontWeight: '800' }}>{t('movement')}</Text>
        <SurfaceCard style={{ flexDirection: 'row', alignItems: 'center', minHeight: 112 }}>
          <View style={{ width: 46, height: 46, borderRadius: 16, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center', marginRight: 14 }}>
            <Text style={{ color: colors.primary, fontSize: 22, fontWeight: '700' }}>↗</Text>
          </View>
          <Body style={{ flex: 1 }}>{t('movementEmpty')}</Body>
        </SurfaceCard>
      </View>

      <View style={{ gap: 12 }}>
        <Text style={{ color: colors.text, fontSize: 18, fontWeight: '800' }}>{t('nutrition')}</Text>
        <SurfaceCard style={{ flexDirection: 'row', alignItems: 'center', minHeight: 112 }}>
          <View style={{ width: 46, height: 46, borderRadius: 16, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center', marginRight: 14 }}>
            <Text style={{ color: colors.primary, fontSize: 22, fontWeight: '700' }}>◉</Text>
          </View>
          <Body style={{ flex: 1 }}>{t('nutritionEmpty')}</Body>
        </SurfaceCard>
      </View>
    </Page>
  );
}
