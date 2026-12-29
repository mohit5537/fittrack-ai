import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { useFitnessRepository } from '@/data/repositories/fitness-repository-provider';
import { useAppState } from '@/shared/app-state';
import { Body, BrandMark, Page, PrimaryButton, SectionHeading, SurfaceCard, TextField, Title, useAppColors } from '@/shared/ui';
import { CoachServiceUnavailableError, HttpCoachService, type CoachInputStyle, type CoachSuggestion } from '@/features/coach/coach-service';

const coachService = new HttpCoachService();
const inputStyles: CoachInputStyle[] = ['english', 'telugu', 'transliteration', 'mixed'];
type Exchange = { id: number; role: 'user' | 'coach'; text: string };

export function CoachScreen() {
  const repository = useFitnessRepository();
  const { language, t } = useAppState();
  const colors = useAppColors();
  const [inputStyle, setInputStyle] = useState<CoachInputStyle>(language === 'te' ? 'telugu' : 'english');
  const [message, setMessage] = useState('');
  const [exchanges, setExchanges] = useState<Exchange[]>([]);
  const [suggestion, setSuggestion] = useState<CoachSuggestion | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  const inputStyleLabels: Record<CoachInputStyle, string> = {
    english: t('englishInput'),
    telugu: t('teluguInput'),
    transliteration: t('transliterationInput'),
    mixed: t('mixedInput'),
  };

  async function sendMessage() {
    const trimmed = message.trim();
    if (!trimmed || busy) return;
    setBusy(true);
    setError('');
    setSavedNotice(false);
    setSuggestion(null);
    setExchanges((current) => [...current, { id: Date.now(), role: 'user', text: trimmed }]);
    setMessage('');
    try {
      const result = await coachService.ask(trimmed, inputStyle, language);
      setExchanges((current) => [...current, { id: Date.now() + 1, role: 'coach', text: result.reply }]);
      setSuggestion(result.suggestion ?? null);
    } catch (cause) {
      setError(cause instanceof CoachServiceUnavailableError ? t('coachUnavailable') : t('coachError'));
    } finally {
      setBusy(false);
    }
  }

  async function confirmSuggestion() {
    if (!suggestion || busy) return;
    setBusy(true);
    setError('');
    try {
      if (suggestion.kind === 'workout') {
        await repository.addWorkout({
          title: suggestion.title,
          durationMinutes: suggestion.durationMinutes,
          notes: suggestion.notes,
          source: 'coach',
          confirmed: true,
        });
      } else {
        await repository.addMeal({
          description: suggestion.description,
          notes: suggestion.notes,
          source: 'coach',
          confirmed: true,
        });
      }
      setSuggestion(null);
      setSavedNotice(true);
    } catch {
      setError(t('saveError'));
    } finally {
      setBusy(false);
    }
  }

  return (
    <Page>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <BrandMark />
        <Text style={{ color: colors.text, fontSize: 17, fontWeight: '800' }}>{t('appName')}</Text>
      </View>
      <Title>{t('coachTitle')}</Title>
      <Body>{t('coachIntro')}</Body>

      <SurfaceCard style={{ gap: 14 }}>
        <SectionHeading>{t('coachInputStyle')}</SectionHeading>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {inputStyles.map((style) => {
            const selected = inputStyle === style;
            return (
              <Pressable
                key={style}
                accessibilityRole="radio"
                accessibilityState={{ checked: selected }}
                onPress={() => setInputStyle(style)}
                style={{ borderRadius: 999, borderWidth: 1, borderColor: selected ? colors.primary : colors.border, backgroundColor: selected ? colors.primarySoft : colors.surface, paddingHorizontal: 13, paddingVertical: 10 }}>
                <Text style={{ color: colors.text, fontSize: 13, fontWeight: '600' }}>{inputStyleLabels[style]}</Text>
              </Pressable>
            );
          })}
        </View>
        <TextField
          accessibilityLabel={t('coachPlaceholder')}
          value={message}
          onChangeText={setMessage}
          placeholder={t('coachPlaceholder')}
          multiline
        />
        <PrimaryButton label={busy ? '…' : t('coachSend')} disabled={!message.trim() || busy} onPress={sendMessage} />
      </SurfaceCard>

      {error ? <Text accessibilityRole="alert" style={{ color: '#B54747', fontSize: 14 }}>{error}</Text> : null}
      {savedNotice ? <Text accessibilityRole="status" style={{ color: colors.primary, fontSize: 14, fontWeight: '700' }}>{t('suggestionSaved')}</Text> : null}

      {exchanges.map((exchange) => (
        <SurfaceCard key={exchange.id} style={{ backgroundColor: exchange.role === 'coach' ? colors.primarySoft : colors.surface }}>
          <Text style={{ color: colors.primary, fontSize: 12, fontWeight: '800', textTransform: 'uppercase' }}>{exchange.role === 'coach' ? t('coach') : t('youLabel')}</Text>
          <Body style={{ color: colors.text }}>{exchange.text}</Body>
        </SurfaceCard>
      ))}

      {suggestion ? (
        <SurfaceCard style={{ borderColor: colors.accent }}>
          <Text style={{ color: colors.primary, fontSize: 12, fontWeight: '800', textTransform: 'uppercase' }}>{t('coachReview')}</Text>
          <SectionHeading>{suggestion.kind === 'workout' ? t('coachWorkout') : t('coachMeal')}</SectionHeading>
          {suggestion.kind === 'workout' ? (
            <>
              <Body style={{ color: colors.text }}>{suggestion.title}</Body>
              <Body>{`${suggestion.durationMinutes} ${t('minutesShort')}${suggestion.notes ? ` · ${suggestion.notes}` : ''}`}</Body>
            </>
          ) : (
            <>
              <Body style={{ color: colors.text }}>{suggestion.description}</Body>
              {suggestion.notes ? <Body>{suggestion.notes}</Body> : null}
            </>
          )}
          <PrimaryButton label={busy ? '…' : t('confirmSuggestion')} disabled={busy} onPress={confirmSuggestion} />
        </SurfaceCard>
      ) : null}
    </Page>
  );
}
