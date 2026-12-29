import { router } from 'expo-router';
import { useState } from 'react';
import { Text, View } from 'react-native';

import { useAppState } from '@/shared/app-state';
import { Body, BrandMark, Eyebrow, LanguageOption, Page, PrimaryButton, Title, useAppColors } from '@/shared/ui';

export function WelcomeScreen() {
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
      <View style={{ gap: 20, paddingTop: 12 }}>
        <BrandMark />
        <Eyebrow>{t('welcomeEyebrow')}</Eyebrow>
        <Title>{t('welcomeTitle')}</Title>
        <Body>{t('welcomeBody')}</Body>
        <View style={{ height: 134, borderRadius: 28, backgroundColor: colors.primarySoft, overflow: 'hidden', justifyContent: 'center', padding: 24 }}>
          <View style={{ width: 92, height: 92, borderRadius: 46, backgroundColor: colors.primary, opacity: 0.14, position: 'absolute', right: 30, top: -16 }} />
          <View style={{ width: 62, height: 62, borderRadius: 31, backgroundColor: colors.primary, opacity: 0.12, position: 'absolute', right: 96, bottom: -18 }} />
          <Text style={{ color: colors.primary, fontSize: 36, fontWeight: '800', letterSpacing: -1 }}>01<Text style={{ fontSize: 16, fontWeight: '600' }}> / ONE DAY AT A TIME</Text></Text>
        </View>
      </View>

      <View style={{ gap: 12 }}>
        <Text style={{ color: colors.text, fontSize: 14, fontWeight: '700', marginBottom: 2 }}>{t('chooseLanguage')}</Text>
        <LanguageOption language="en" label={t('english')} selected={language === 'en'} onPress={chooseLanguage} />
        <LanguageOption language="te" label={t('telugu')} selected={language === 'te'} onPress={chooseLanguage} />
        {languageError ? <Text accessibilityRole="alert" style={{ color: '#B54747' }}>{t('saveError')}</Text> : null}
      </View>

      <PrimaryButton label={t('continue')} onPress={() => router.push('/onboarding/goal')} />
    </Page>
  );
}
