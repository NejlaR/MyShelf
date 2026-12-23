import { useRef, useState } from 'react';
import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { ShelfScreen } from '@/components/shelf-screen';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { books as sampleBooks } from '@/data/books';
import { useTheme } from '@/hooks/use-theme';
import { useBooksStore } from '@/store/books-store';

export default function AboutScreen() {
  const theme = useTheme();

  const hydrated = useBooksStore((state) => state.hydrated);

  const resettingRef = useRef(false);
  const [resetting, setResetting] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  async function resetBooks() {
    if (resettingRef.current || !hydrated) {
      return;
    }

    resettingRef.current = true;
    setResetting(true);
    setMessage('');
    setError('');

    try {
      await useBooksStore.persist.clearStorage();

      useBooksStore.setState({
        books: sampleBooks.map((book) => ({ ...book })),
      });

      setMessage('The five sample books have been restored.');
    } catch {
      setError('Could not reset books. Please try again.');
    } finally {
      resettingRef.current = false;
      setResetting(false);
    }
  }

  function confirmReset() {
    if (resettingRef.current || !hydrated) {
      return;
    }

    Alert.alert(
      'Reset library?',
      'Your saved books and changes will be replaced with the five sample books.',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => {
            void resetBooks();
          },
        },
      ]
    );
  }

  return (
    <ShelfScreen>
      <Text style={[styles.title, { color: theme.text }]}>
        About MyShelf
      </Text>

      <Text
        style={[styles.description, { color: theme.muted }]}
      >
        MyShelf is a personal book library and reading tracker.
        Browse your books, track reading statuses and view book
        details.
      </Text>

      <View
        style={[
          styles.section,
          {
            backgroundColor: theme.card,
            borderColor: theme.border,
          },
        ]}
      >
        <Text
          style={[styles.sectionTitle, { color: theme.text }]}
        >
          Device Storage
        </Text>

        <Text
          style={[styles.description, { color: theme.muted }]}
        >
          Your library is saved on this device and restored when
          you reopen the app.
        </Text>

        <Text
          style={[styles.description, { color: theme.muted }]}
        >
          For testing, you can reset the library to the five
          sample books. This replaces your added books, edits
          and deletions.
        </Text>

        <Pressable
          onPress={confirmReset}
          disabled={!hydrated || resetting}
          accessibilityRole="button"
          accessibilityLabel="Reset library to sample books"
          accessibilityState={{
            disabled: !hydrated || resetting,
            busy: resetting,
          }}
          style={({ pressed }) => [
            styles.button,
            { backgroundColor: theme.danger },
            (pressed || !hydrated || resetting) &&
              styles.dimmed,
          ]}
        >
          <Text
            style={[
              styles.buttonText,
              { color: theme.background },
            ]}
          >
            {resetting ? 'Resetting...' : 'Reset Library'}
          </Text>
        </Pressable>

        {message !== '' && (
          <Text
            accessibilityLiveRegion="polite"
            style={[styles.feedback, { color: theme.text }]}
          >
            {message}
          </Text>
        )}

        {error !== '' && (
          <Text
            accessibilityLiveRegion="polite"
            style={[styles.feedback, { color: theme.danger }]}
          >
            {error}
          </Text>
        )}
      </View>
    </ShelfScreen>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: FontSize.hero,
    fontWeight: '700',
    marginBottom: Spacing.md,
  },
  description: {
    fontSize: FontSize.body,
    lineHeight: 26,
  },
  section: {
    marginTop: Spacing.lg,
    padding: Spacing.md,
    borderWidth: 1,
    borderRadius: Radius.md,
    gap: Spacing.md,
  },
  sectionTitle: {
    fontSize: FontSize.title,
    fontWeight: '700',
  },
  button: {
    alignSelf: 'flex-start',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.md,
    minHeight: 44,
    justifyContent: 'center',
  },
  buttonText: {
    fontSize: FontSize.body,
    fontWeight: '600',
    textAlign: 'center',
  },
  feedback: {
    fontSize: FontSize.body,
    lineHeight: 24,
  },
  dimmed: {
    opacity: 0.6,
  },
});