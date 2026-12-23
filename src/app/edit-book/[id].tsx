import {
  Stack,
  useLocalSearchParams,
  useRouter,
} from 'expo-router';
import { useRef, useState } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

import BookForm from '@/components/BookForm';
import EmptyState from '@/components/EmptyState';
import { ShelfScreen } from '@/components/shelf-screen';
import { FontSize, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useBooksStore } from '@/store/books-store';
import { useBook } from '@/store/use-book';
import type { Book } from '@/types';
import type { BookFormValues } from '@/utils/validate-book';

function toFormValues(book: Book): BookFormValues {
  return {
    title: book.title,
    author: book.author,
    pages: String(book.pages),
    status: book.status,
    readingDate: book.readingDate ?? '',
    addDescription: Boolean(book.description.trim()),
    description: book.description,
  };
}

export default function EditBookScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const theme = useTheme();

  const book = useBook(id);
  const updateBook = useBooksStore((state) => state.updateBook);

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
      await updateBook(id, {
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
          title: book ? 'Edit Book' : 'Book not found',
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

      {book ? (
        <BookForm
          key={book.id}
          initialValues={toFormValues(book)}
          submitLabel="Save Changes"
          onSubmit={submit}
        />
      ) : (
        <ShelfScreen>
          <EmptyState
            title="Book not found"
            message="There is no book with this ID."
          />
        </ShelfScreen>
      )}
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