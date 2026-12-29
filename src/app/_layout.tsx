import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { SQLiteProvider } from 'expo-sqlite';
import { Suspense } from 'react';
import { useColorScheme } from 'react-native';

import { migrateDatabase } from '@/data/local/database';
import { FitnessRepositoryProvider } from '@/data/repositories/fitness-repository-provider';
import { AppStateProvider } from '@/shared/app-state';
import { LoadingScreen } from '@/shared/ui';

function RootNavigator() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <FitnessRepositoryProvider>
        <AppStateProvider>
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" />
            <Stack.Screen name="onboarding" />
            <Stack.Screen name="(tabs)" />
          </Stack>
        </AppStateProvider>
      </FitnessRepositoryProvider>
    </ThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <Suspense fallback={<LoadingScreen />}>
      <SQLiteProvider databaseName="fittrack.db" onInit={migrateDatabase} useSuspense>
        <RootNavigator />
      </SQLiteProvider>
    </Suspense>
  );
}
