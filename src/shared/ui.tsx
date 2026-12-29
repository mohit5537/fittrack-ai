import { useColorScheme, View, ScrollView, Text, TextInput, Pressable, StyleSheet, ActivityIndicator } from 'react-native';
import type { ReactNode } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { GoalType, Language } from '@/data/repositories/fitness-repository';
import { AppPalette } from '@/constants/theme';
import { useAppState } from '@/shared/app-state';

export function useAppColors() {
  return useColorScheme() === 'dark' ? AppPalette.dark : AppPalette.light;
}

export function LoadingScreen() {
  const colors = useAppColors();
  return (
    <SafeAreaView style={[styles.loading, { backgroundColor: colors.background }]}>
      <ActivityIndicator color={colors.primary} />
    </SafeAreaView>
  );
}

export function SectionHeading({ children }: { children: ReactNode }) {
  const colors = useAppColors();
  return <Text style={{ color: colors.text, fontSize: 19, fontWeight: '800' }}>{children}</Text>;
}

export function TextField({
  value,
  onChangeText,
  placeholder,
  keyboardType,
  multiline = false,
  accessibilityLabel,
}: {
  value: string;
  onChangeText: (value: string) => void;
  placeholder: string;
  keyboardType?: 'default' | 'numeric';
  multiline?: boolean;
  accessibilityLabel: string;
}) {
  const colors = useAppColors();
  return (
    <TextInput
      accessibilityLabel={accessibilityLabel}
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      placeholderTextColor={colors.muted}
      keyboardType={keyboardType}
      multiline={multiline}
      textAlignVertical={multiline ? 'top' : 'center'}
      style={{
        minHeight: multiline ? 100 : 54,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.surface,
        color: colors.text,
        paddingHorizontal: 16,
        paddingVertical: 14,
        fontSize: 16,
      }}
    />
  );
}

export function Page({ children, scroll = true }: { children: ReactNode; scroll?: boolean }) {
  const colors = useAppColors();
  const content = <View style={styles.pageContent}>{children}</View>;

  return (
    <SafeAreaView style={[styles.page, { backgroundColor: colors.background }]}>
      {scroll ? (
        <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
          {content}
        </ScrollView>
      ) : content}
    </SafeAreaView>
  );
}

export function BrandMark() {
  const colors = useAppColors();
  return (
    <View style={[styles.brandMark, { backgroundColor: colors.primary }]}>
      <Text style={styles.brandMarkText}>F</Text>
    </View>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  const colors = useAppColors();
  return <Text style={[styles.eyebrow, { color: colors.primary }]}>{children}</Text>;
}

export function Title({ children }: { children: ReactNode }) {
  const colors = useAppColors();
  return <Text style={[styles.title, { color: colors.text }]}>{children}</Text>;
}

export function Body({ children, style }: { children: ReactNode; style?: object }) {
  const colors = useAppColors();
  return <Text style={[styles.body, { color: colors.muted }, style]}>{children}</Text>;
}

export function PrimaryButton({
  label,
  onPress,
  disabled = false,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
}) {
  const colors = useAppColors();
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.primaryButton,
        { backgroundColor: colors.primary, opacity: disabled ? 0.45 : pressed ? 0.82 : 1 },
      ]}>
      <Text style={[styles.primaryButtonText, { color: '#FFFFFF' }]}>{label}</Text>
      <Text style={styles.buttonArrow}>→</Text>
    </Pressable>
  );
}

export function LanguageOption({
  language,
  label,
  selected,
  onPress,
}: {
  language: Language;
  label: string;
  selected: boolean;
  onPress: (language: Language) => void;
}) {
  const colors = useAppColors();
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ checked: selected }}
      onPress={() => onPress(language)}
      style={({ pressed }) => [
        styles.languageOption,
        {
          backgroundColor: selected ? colors.primarySoft : colors.surface,
          borderColor: selected ? colors.primary : colors.border,
          opacity: pressed ? 0.8 : 1,
        },
      ]}>
      <Text style={[styles.languageLabel, { color: colors.text }]}>{label}</Text>
      <View style={[styles.radio, { borderColor: selected ? colors.primary : colors.muted }]}>
        {selected && <View style={[styles.radioDot, { backgroundColor: colors.primary }]} />}
      </View>
    </Pressable>
  );
}

const goalIcons: Record<GoalType, string> = {
  strength: '↗',
  weight: '◉',
  consistency: '✓',
};

export function GoalOption({
  goal,
  title,
  description,
  selected,
  onPress,
}: {
  goal: GoalType;
  title: string;
  description: string;
  selected: boolean;
  onPress: (goal: GoalType) => void;
}) {
  const colors = useAppColors();
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ checked: selected }}
      onPress={() => onPress(goal)}
      style={({ pressed }) => [
        styles.goalOption,
        {
          backgroundColor: selected ? colors.primarySoft : colors.surface,
          borderColor: selected ? colors.primary : colors.border,
          opacity: pressed ? 0.82 : 1,
        },
      ]}>
      <View style={[styles.goalIcon, { backgroundColor: selected ? colors.primary : colors.surfaceMuted }]}>
        <Text style={[styles.goalIconText, { color: selected ? '#FFFFFF' : colors.primary }]}>
          {goalIcons[goal]}
        </Text>
      </View>
      <View style={styles.goalCopy}>
        <Text style={[styles.goalTitle, { color: colors.text }]}>{title}</Text>
        <Text style={[styles.goalDescription, { color: colors.muted }]}>{description}</Text>
      </View>
      <View style={[styles.radio, { borderColor: selected ? colors.primary : colors.muted }]}>
        {selected && <View style={[styles.radioDot, { backgroundColor: colors.primary }]} />}
      </View>
    </Pressable>
  );
}

export function SurfaceCard({ children, style }: { children: ReactNode; style?: object }) {
  const colors = useAppColors();
  return (
    <View style={[styles.surfaceCard, { backgroundColor: colors.surface, borderColor: colors.border }, style]}>
      {children}
    </View>
  );
}

export function GoalLabel({ goal }: { goal: GoalType }) {
  const { t } = useAppState();
  const labels: Record<GoalType, 'strengthGoal' | 'weightGoal' | 'consistencyGoal'> = {
    strength: 'strengthGoal',
    weight: 'weightGoal',
    consistency: 'consistencyGoal',
  };
  return <>{t(labels[goal])}</>;
}

const styles = StyleSheet.create({
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  page: { flex: 1 },
  scrollContent: { flexGrow: 1, alignItems: 'center' },
  pageContent: { width: '100%', maxWidth: 560, paddingHorizontal: 24, paddingTop: 20, paddingBottom: 36, gap: 22 },
  brandMark: { width: 46, height: 46, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  brandMarkText: { color: '#FFFFFF', fontSize: 24, fontWeight: '800' },
  eyebrow: { fontSize: 12, fontWeight: '800', letterSpacing: 1.5, textTransform: 'uppercase' },
  title: { fontSize: 34, lineHeight: 40, fontWeight: '800', letterSpacing: -0.8 },
  body: { fontSize: 16, lineHeight: 24 },
  primaryButton: { minHeight: 58, borderRadius: 18, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 },
  primaryButtonText: { fontSize: 16, fontWeight: '700' },
  buttonArrow: { color: '#FFFFFF', fontSize: 20, fontWeight: '600' },
  languageOption: { minHeight: 62, borderRadius: 17, borderWidth: 1, paddingHorizontal: 18, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  languageLabel: { fontSize: 16, fontWeight: '600' },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center' },
  radioDot: { width: 11, height: 11, borderRadius: 6 },
  goalOption: { minHeight: 92, borderRadius: 19, borderWidth: 1, padding: 15, flexDirection: 'row', alignItems: 'center', gap: 13 },
  goalIcon: { width: 48, height: 48, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  goalIconText: { fontSize: 22, fontWeight: '700' },
  goalCopy: { flex: 1, gap: 5 },
  goalTitle: { fontSize: 16, fontWeight: '700' },
  goalDescription: { fontSize: 13, lineHeight: 19 },
  surfaceCard: { borderRadius: 22, borderWidth: 1, padding: 20, gap: 12 },
});
