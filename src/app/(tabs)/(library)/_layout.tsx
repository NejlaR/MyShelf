import { Link, Stack } from 'expo-router';

import { FontSize, Spacing } from '@/constants/theme';
import { useHeaderOptions } from '@/hooks/use-header-options';
import { useTheme } from '@/hooks/use-theme';

export default function LibraryLayout() {
  const headerOptions = useHeaderOptions();
  const theme = useTheme();

  return (
    <Stack screenOptions={headerOptions}>
      <Stack.Screen
        name="index"
        options={{
          title: 'MyShelf',
          headerRight: () => (
            <Link
              href="/about"
              style={{
                color: theme.primary,
                fontSize: FontSize.body,
                fontWeight: '600',
                paddingHorizontal: Spacing.md,
                paddingVertical: Spacing.sm,
              }}
            >
              About
            </Link>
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