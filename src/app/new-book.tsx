import { Stack, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import FormField from '@/components/FormField';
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
              <Text
                style={[styles.cancelText, { color: theme.primary }]}
              >
                Cancel
              </Text>
            </Pressable>
          ),
        }}
      />

      <ShelfScreen>
        <View style={styles.content}>
          <Text style={[styles.title, { color: theme.text }]}>
            Add a New Book
          </Text>

          <FormField
            label="Title"
            placeholder="Enter book title"
          />

          <FormField
            label="Author"
            placeholder="Enter author name"
            error="Author is required."
          />

          <Pressable
            onPress={closeModal}
            accessibilityRole="button"
            style={({ pressed }) => [
              styles.button,
              { backgroundColor: theme.primary },
              pressed && styles.pressed,
            ]}
          >
            <Text
              style={[styles.buttonText, { color: theme.onPrimary }]}
            >
              Done
            </Text>
          </Pressable>
        </View>
      </ShelfScreen>
    </>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: Spacing.lg,
  },
  title: {
    fontSize: FontSize.hero,
    fontWeight: '700',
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