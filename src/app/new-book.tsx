import { Stack, useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

import BookForm from '@/components/BookForm';
import { FontSize, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useBooksStore } from '@/store/books-store';
import type { BookFormValues } from '@/utils/validate-book';

export default function NewBookScreen() {
  const router = useRouter();
  const theme = useTheme();

  const addBook = useBooksStore((state) => state.addBook);

  const savingRef = useRef(false);
  const [saving, setSaving] = useState(false);

  function closeModal() {
    if (savingRef.current) {
      return;
    }

    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  }

  async function submit(values: BookFormValues) {
    if (savingRef.current) {
      return;
    }

    if (values.status === '') {
      throw new Error('Choose a reading status.');
    }

    savingRef.current = true;
    setSaving(true);

    try {
      await addBook({
        title: values.title.trim(),
        author: values.author.trim(),
        pages: Number(values.pages.trim().replace(',', '.')),
        status: values.status,
        readingDate: values.readingDate?.trim() ?? '',
        description: values.addDescription
          ? values.description.trim()
          : '',
      });
    } finally {
      savingRef.current = false;
      setSaving(false);
    }

    closeModal();
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: 'Add Book',
          gestureEnabled: !saving,
          headerLeft: () => (
            <Pressable
              onPress={closeModal}
              disabled={saving}
              accessibilityRole="button"
              style={styles.cancel}
            >
              <Text
                style={[
                  styles.cancelText,
                  { color: theme.primary },
                ]}
              >
                Cancel
              </Text>
            </Pressable>
          ),
        }}
      />

      <BookForm
        initialValues={{
          title: '',
          author: '',
          readingDate: '',
          pages: '',
          status: '',
          addDescription: false,
          description: '',
        }}
        submitLabel="Save"
        onSubmit={submit}
      />
    </>
  );
}

const styles = StyleSheet.create({
  cancel: {
    paddingVertical: Spacing.sm,
    paddingRight: Spacing.md,
  },
  cancelText: {
    fontSize: FontSize.body,
    fontWeight: '600',
  },
});