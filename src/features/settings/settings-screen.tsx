import { useState } from 'react';
import { Text, View } from 'react-native';

import { useAppState } from '@/shared/app-state';
import { Body, BrandMark, Eyebrow, LanguageOption, Page, SurfaceCard, Title, useAppColors } from '@/shared/ui';

export function SettingsScreen() {
  const { language, setLanguage, t } = useAppState();
  const colors = useAppColors();
  const [languageError, setLanguageError] = useState(false);

  async function chooseLanguage(nextLanguage: typeof language) {
    setLanguageError(false);
    try {
      await setLanguage(nextLanguage);
    } catch {
      setLanguageError(true);
    }
  }

  return (
    <Page>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingTop: 8 }}>
        <BrandMark />
        <View style={{ gap: 3 }}>
          <Text style={{ color: colors.text, fontSize: 17, fontWeight: '800' }}>{t('appName')}</Text>
          <Text style={{ color: colors.muted, fontSize: 13 }}>{t('settings')}</Text>
        </View>
      </View>

      <View style={{ gap: 9, paddingTop: 8 }}>
        <Eyebrow>{t('preferences')}</Eyebrow>
        <Title>{t('settings')}</Title>
      </View>

      <SurfaceCard>
        <Text style={{ color: colors.text, fontSize: 17, fontWeight: '800' }}>{t('language')}</Text>
        <Body>{t('languageBody')}</Body>
        <View style={{ gap: 10, paddingTop: 6 }}>
          <LanguageOption language="en" label={t('english')} selected={language === 'en'} onPress={chooseLanguage} />
          <LanguageOption language="te" label={t('telugu')} selected={language === 'te'} onPress={chooseLanguage} />
          {languageError ? <Text accessibilityRole="alert" style={{ color: '#B54747' }}>{t('saveError')}</Text> : null}
        </View>
      </SurfaceCard>

      <View style={{ gap: 12 }}>
        <Eyebrow>{t('appSection')}</Eyebrow>
        <SurfaceCard>
          <Text style={{ color: colors.text, fontSize: 16, fontWeight: '700' }}>{t('appName')}</Text>
          <Body>{t('privacyNote')}</Body>
        </SurfaceCard>
      </View>
    </Page>
  );
}
