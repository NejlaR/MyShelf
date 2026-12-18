/*
Navigation tree:
Root Stack
  (tabs)
    (library) - Library tab, own Stack
      index - Book list
      book/[id] - Book details
    stats - Stats tab, own Stack
      index - Reading statistics
  about - About MyShelf
  new-book - Add Book modal
  edit-book/[id] - Edit Book modal
  +not-found - Unknown address
*/

import {
  DarkTheme,
  DefaultTheme,
  Stack,
  ThemeProvider,
} from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { useColorScheme } from 'react-native';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import { useHeaderOptions } from '@/hooks/use-header-options';
import { useTheme } from '@/hooks/use-theme';
import { useBooksStore } from '@/store/books-store';

SplashScreen.preventAutoHideAsync();

export const unstable_settings = {
  initialRouteName: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const theme = useTheme();
  const headerOptions = useHeaderOptions();
  const load = useBooksStore((state) => state.load);

  const isDark = colorScheme === 'dark';
  const baseTheme = isDark ? DarkTheme : DefaultTheme;

  useEffect(() => {
    void load();
  }, [load]);

  const navigationTheme = {
    ...baseTheme,
    colors: {
      ...baseTheme.colors,
      primary: theme.primary,
      background: theme.background,
      card: theme.card,
      text: theme.text,
      border: theme.border,
      notification: theme.primary,
    },
  };

  return (
    <ThemeProvider value={navigationTheme}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <AnimatedSplashOverlay />

      <Stack screenOptions={headerOptions}>
        <Stack.Screen
          name="(tabs)"
          options={{
          headerShown: false,
          title: 'MyShelf',
      }}
/>

        <Stack.Screen
          name="about"
          options={{ title: 'About MyShelf' }}
        />

        <Stack.Screen
          name="new-book"
          options={{
            title: 'Add Book',
            presentation: 'modal',
          }}
        />

        <Stack.Screen
          name="edit-book/[id]"
          options={{
            title: 'Edit Book',
            presentation: 'modal',
          }}
        />
      </Stack>
    </ThemeProvider>
  );
}