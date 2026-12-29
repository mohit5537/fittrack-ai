/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://unistyl.es/), etc.
 */

import '@/global.css';

import { Platform } from 'react-native';

export const AppPalette = {
  light: {
    background: '#F7F6F1',
    surface: '#FFFFFF',
    surfaceMuted: '#E6F0E9',
    text: '#0F3D34',
    muted: '#62766E',
    primary: '#134E43',
    primarySoft: '#E6F0E9',
    accent: '#C8A96A',
    border: '#D9E5DC',
  },
  dark: {
    background: '#0B1714',
    surface: '#12231E',
    surfaceMuted: '#1C352D',
    text: '#F4F3EA',
    muted: '#AEC1B7',
    primary: '#78B7A1',
    primarySoft: '#1C352D',
    accent: '#D2B978',
    border: '#2A473C',
  },
} as const;

export const Colors = {
  light: {
    text: AppPalette.light.text,
    background: AppPalette.light.background,
    backgroundElement: AppPalette.light.surface,
    backgroundSelected: AppPalette.light.surfaceMuted,
    textSecondary: AppPalette.light.muted,
  },
  dark: {
    text: AppPalette.dark.text,
    background: AppPalette.dark.background,
    backgroundElement: AppPalette.dark.surface,
    backgroundSelected: AppPalette.dark.surfaceMuted,
    textSecondary: AppPalette.dark.muted,
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
