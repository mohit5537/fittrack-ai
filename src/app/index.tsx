import { Redirect } from 'expo-router';
import { useEffect, useState } from 'react';
import { useSQLiteContext } from 'expo-sqlite';

import { getGoal } from '@/data/local/repositories';
import { LoadingScreen } from '@/shared/ui';

export default function IndexRoute() {
  const db = useSQLiteContext();
  const [destination, setDestination] = useState<'/(tabs)' | '/onboarding' | null>(null);

  useEffect(() => {
    let active = true;
    getGoal(db).then((goal) => {
      if (active) setDestination(goal ? '/(tabs)' : '/onboarding');
    });
    return () => {
      active = false;
    };
  }, [db]);

  if (!destination) return <LoadingScreen />;
  return <Redirect href={destination} />;
}
