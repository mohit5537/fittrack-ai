import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { useSQLiteContext } from 'expo-sqlite';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { getSetting, setSetting, type Language } from '@/data/local/repositories';
import { translate, type MessageKey } from '@/shared/i18n';

type AppState = {
  language: Language;
  ready: boolean;
  setLanguage: (language: Language) => Promise<void>;
  t: (key: MessageKey) => string;
};

const AppStateContext = createContext<AppState | null>(null);

export function AppStateProvider({ children }: { children: ReactNode }) {
  const db = useSQLiteContext();
  const [language, updateLanguage] = useState<Language>('en');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    getSetting(db, 'language').then((value) => {
      if (!active) return;
      if (value === 'en' || value === 'te') updateLanguage(value);
      setReady(true);
    });
    return () => {
      active = false;
    };
  }, [db]);

  const setLanguage = useCallback(async (nextLanguage: Language) => {
    await setSetting(db, 'language', nextLanguage);
    updateLanguage(nextLanguage);
  }, [db]);

  const value = useMemo<AppState>(() => ({
    language,
    ready,
    setLanguage,
    t: (key) => translate(language, key),
  }), [language, ready, setLanguage]);

  if (!ready) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator color="#167A57" />
      </View>
    );
  }

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const context = useContext(AppStateContext);
  if (!context) throw new Error('useAppState must be used inside AppStateProvider');
  return context;
}

const styles = StyleSheet.create({
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F4F7F2' },
});
