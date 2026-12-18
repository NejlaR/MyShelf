import {
  Stack,
  useLocalSearchParams,
  useRouter,
} from 'expo-router';
import { useRef, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import BookForm from '@/components/BookForm';
import EmptyState from '@/components/EmptyState';
import { ShelfScreen } from '@/components/shelf-screen';
import { FontSize, Radius, Spacing } from '@/constants/theme';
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
  const status = useBooksStore((state) => state.status);
  const error = useBooksStore((state) => state.error);
  const load = useBooksStore((state) => state.load);
  const updateBook = useBooksStore((state) => state.updateBook);

  const savingRef = useRef(false);
  const [saving, setSaving] = useState(false);

  const loading = status === 'idle' || status === 'loading';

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

  const title = loading
    ? 'Loading...'
    : status === 'error'
      ? 'Could not load book'
      : book
        ? 'Edit Book'
        : 'Book not found';

  return (
    <>
      <Stack.Screen
        options={{
          title,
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

      {loading ? (
        <ShelfScreen>
          <View style={styles.stateBox}>
            <ActivityIndicator
              size="large"
              color={theme.primary}
            />

            <Text
              style={[styles.message, { color: theme.muted }]}
            >
              Loading book...
            </Text>
          </View>
        </ShelfScreen>
      ) : status === 'error' ? (
        <ShelfScreen>
          <View style={styles.stateBox}>
            <EmptyState
              title="Could not load book"
              message={error || 'Please try again.'}
            />

            <Pressable
              onPress={() => void load()}
              accessibilityRole="button"
              style={[
                styles.button,
                { backgroundColor: theme.primary },
              ]}
            >
              <Text
                style={[
                  styles.buttonText,
                  { color: theme.onPrimary },
                ]}
              >
                Try again
              </Text>
            </Pressable>
          </View>
        </ShelfScreen>
      ) : book ? (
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
  stateBox: {
    alignItems: 'center',
    gap: Spacing.md,
    paddingVertical: Spacing.lg,
  },
  message: {
    fontSize: FontSize.body,
    textAlign: 'center',
  },
  button: {
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
    padding: Spacing.md,
    borderRadius: Radius.md,
  },
  buttonText: {
    fontSize: FontSize.body,
    fontWeight: '600',
    textAlign: 'center',
  },
});