import { Redirect } from 'expo-router';

/** Keeps old links to the starter's Explore route pointing into the app. */
export default function LegacyExploreRoute() {
  return <Redirect href="/(tabs)" />;
}
