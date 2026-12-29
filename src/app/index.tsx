import { Redirect } from 'expo-router';
import { useEffect, useState } from 'react';

import { useFitnessRepository } from '@/data/repositories/fitness-repository-provider';
import { LoadingScreen } from '@/shared/ui';

export default function IndexRoute() {
  const repository = useFitnessRepository();
  const [destination, setDestination] = useState<'/(tabs)' | '/onboarding' | null>(null);

  useEffect(() => {
    let active = true;
    repository.getGoal().then((goal) => {
      if (active) setDestination(goal ? '/(tabs)' : '/onboarding');
    }).catch(() => {
      if (active) setDestination('/onboarding');
    });
    return () => {
      active = false;
    };
  }, [repository]);

  if (!destination) return <LoadingScreen />;
  return <Redirect href={destination} />;
}
