import { Stack, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text } from 'react-native';

import { ShelfScreen } from '@/components/shelf-screen';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function NewBookScreen() {
  const router = useRouter();
  const theme = useTheme();

  function closeModal() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: 'Add Book',
          headerLeft: () => (
            <Pressable
              onPress={closeModal}
              accessibilityRole="button"
              style={styles.cancel}
            >
              <Text style={[styles.cancelText, { color: theme.primary }]}>
                Cancel
              </Text>
            </Pressable>
          ),
        }}
      />

      <ShelfScreen>
        <Text style={[styles.title, { color: theme.text }]}>
          Add a New Book
        </Text>

        <Text style={[styles.description, { color: theme.muted }]}>
          The book form will be added in Week 9.
          For now, this screen demonstrates a modal.
        </Text>

        <Pressable
          onPress={closeModal}
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.button,
            { backgroundColor: theme.primary },
            pressed && styles.pressed,
          ]}
        >
          <Text style={[styles.buttonText, { color: theme.onPrimary }]}>
            Done
          </Text>
        </Pressable>
      </ShelfScreen>
    </>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: FontSize.hero,
    fontWeight: '700',
  },
  description: {
    fontSize: FontSize.body,
    lineHeight: 26,
    marginTop: Spacing.md,
    marginBottom: Spacing.lg,
  },
  cancel: {
    paddingVertical: Spacing.sm,
    paddingRight: Spacing.md,
  },
  cancelText: {
    fontSize: FontSize.body,
    fontWeight: '600',
  },
  button: {
    padding: Spacing.md,
    borderRadius: Radius.md,
  },
  buttonText: {
    fontSize: FontSize.body,
    fontWeight: '600',
    textAlign: 'center',
  },
  pressed: {
    opacity: 0.7,
  },
});