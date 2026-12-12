import { Text, View } from 'react-native';

import { useAppState } from '@/shared/app-state';
import { Body, BrandMark, Page, SurfaceCard, Title, useAppColors } from '@/shared/ui';

export function ProgressScreen() {
  const { t } = useAppState();
  const colors = useAppColors();

  return (
    <Page>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingTop: 8 }}>
        <BrandMark />
        <Text style={{ color: colors.text, fontSize: 17, fontWeight: '800' }}>{t('appName')}</Text>
      </View>
      <Title>{t('progress')}</Title>
      <SurfaceCard style={{ minHeight: 200, justifyContent: 'center', alignItems: 'center', padding: 28 }}>
        <View style={{ width: 66, height: 66, borderRadius: 23, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center', marginBottom: 8 }}>
          <Text style={{ color: colors.primary, fontSize: 28, fontWeight: '800' }}>↗</Text>
        </View>
        <Body style={{ textAlign: 'center' }}>{t('progressBody')}</Body>
      </SurfaceCard>
    </Page>
  );
}
