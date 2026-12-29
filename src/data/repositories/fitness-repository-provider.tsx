import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { useSQLiteContext } from 'expo-sqlite';

import { SQLiteFitnessRepository } from '@/data/local/sqlite-fitness-repository';
import type { FitnessRepository } from '@/data/repositories/fitness-repository';

const FitnessRepositoryContext = createContext<FitnessRepository | null>(null);

export function FitnessRepositoryProvider({ children }: { children: ReactNode }) {
  const database = useSQLiteContext();
  const repository = useMemo(() => new SQLiteFitnessRepository(database), [database]);

  return (
    <FitnessRepositoryContext.Provider value={repository}>
      {children}
    </FitnessRepositoryContext.Provider>
  );
}

export function useFitnessRepository() {
  const repository = useContext(FitnessRepositoryContext);
  if (!repository) {
    throw new Error('useFitnessRepository must be used inside FitnessRepositoryProvider');
  }
  return repository;
}
