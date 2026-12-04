import { NativeTabs } from 'expo-router/native-tabs';
import { useSyncExternalStore } from 'react';
import { Platform } from 'react-native';

import { useTheme } from '@/hooks/use-theme';

const subscribe = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;

export default function TabsLayout() {
  const theme = useTheme();

  const mounted = useSyncExternalStore(
    subscribe,
    clientSnapshot,
    serverSnapshot
  );

  if (Platform.OS === 'web' && !mounted) {
    return null;
  }

  return (
    <NativeTabs
      backgroundColor={theme.background}
      tintColor={theme.primary}
    >
      <NativeTabs.Trigger name="(library)">
        <NativeTabs.Trigger.Label>
          Library
        </NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf="books.vertical"
          md="menu_book"
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="stats">
        <NativeTabs.Trigger.Label>
          Stats
        </NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf="chart.bar"
          md="bar_chart"
        />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}