import { Link, Stack } from 'expo-router';
import { View } from 'react-native';

import { FontSize, Spacing } from '@/constants/theme';
import { useHeaderOptions } from '@/hooks/use-header-options';
import { useTheme } from '@/hooks/use-theme';

export const unstable_settings = {
  initialRouteName: 'index',
};

export default function LibraryLayout() {
  const headerOptions = useHeaderOptions();
  const theme = useTheme();

  const linkStyle = {
    color: theme.primary,
    fontSize: FontSize.body,
    fontWeight: '600' as const,
    paddingVertical: Spacing.sm,
  };

  return (
    <Stack screenOptions={headerOptions}>
      <Stack.Screen
        name="index"
        options={{
          title: 'MyShelf',
          headerRight: () => (
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: Spacing.md,
              }}
            >
              <Link href="/about" style={linkStyle}>
                About
              </Link>

              <Link href="/new-book" style={linkStyle}>
                Add
              </Link>
            </View>
          ),
        }}
      />

      <Stack.Screen
        name="book/[id]"
        options={{ title: '' }}
      />
    </Stack>
  );
}