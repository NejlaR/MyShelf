import { Link } from 'expo-router';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useShallow } from 'zustand/react/shallow';

import EmptyState from '@/components/EmptyState';
import { ShelfScreen } from '@/components/shelf-screen';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useBooksStore } from '@/store/books-store';

export default function StatsScreen() {
  const theme = useTheme();

  const { books, status } = useBooksStore(
    useShallow((state) => ({
      books: state.books,
      status: state.status,
    }))
  );

  const error = useBooksStore((state) => state.error);
  const load = useBooksStore((state) => state.load);

  if (status === 'idle' || status === 'loading') {
    return (
      <ShelfScreen>
        <View style={styles.stateBox}>
          <ActivityIndicator
            size="large"
            color={theme.primary}
          />

          <Text style={[styles.label, { color: theme.muted }]}>
            Loading statistics...
          </Text>
        </View>
      </ShelfScreen>
    );
  }

  if (status === 'error') {
    return (
      <ShelfScreen>
        <View style={styles.stateBox}>
          <EmptyState
            title="Could not load statistics"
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
    );
  }

  const reading = books.filter(
    (book) => book.status === 'Currently Reading'
  ).length;

  const finished = books.filter(
    (book) => book.status === 'Finished'
  ).length;

  const totalPages = books.reduce(
    (total, book) => total + book.pages,
    0
  );

  const longest = [...books].sort(
    (a, b) => b.pages - a.pages
  )[0];

  const statistics = [
    { label: 'Total Books', value: books.length },
    { label: 'Currently Reading', value: reading },
    { label: 'Finished', value: finished },
    { label: 'Pages in Collection', value: totalPages },
  ];

  return (
    <ShelfScreen>
      <Text style={[styles.title, { color: theme.text }]}>
        Your Reading Overview
      </Text>

      <Text style={[styles.note, { color: theme.muted }]}>
        Statistics from your current book collection.
      </Text>

      <View style={styles.grid}>
        {statistics.map((item) => (
          <View
            key={item.label}
            style={[
              styles.card,
              {
                backgroundColor: theme.card,
                borderColor: theme.border,
              },
            ]}
          >
            <Text
              style={[styles.number, { color: theme.primary }]}
            >
              {item.value}
            </Text>

            <Text
              style={[styles.label, { color: theme.muted }]}
            >
              {item.label}
            </Text>
          </View>
        ))}
      </View>

      {books.length === 0 ? (
        <View style={styles.empty}>
          <EmptyState
            title="No books yet"
            message="Add a book to see your reading statistics."
          />
        </View>
      ) : longest ? (
        <View
          style={[
            styles.longest,
            {
              backgroundColor: theme.card,
              borderColor: theme.border,
            },
          ]}
        >
          <Text
            style={[styles.sectionTitle, { color: theme.text }]}
          >
            Longest Book
          </Text>

          <Text
            style={[styles.bookTitle, { color: theme.text }]}
          >
            {longest.title}
          </Text>

          <Text style={[styles.label, { color: theme.muted }]}>
            {longest.pages} pages
          </Text>

          <Link
            href={{
              pathname: '/book/[id]',
              params: { id: longest.id },
            }}
            withAnchor
            style={[styles.link, { color: theme.primary }]}
          >
            Open Book Details
          </Link>
        </View>
      ) : null}
    </ShelfScreen>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: FontSize.hero,
    fontWeight: '700',
  },
  note: {
    fontSize: FontSize.body,
    marginTop: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  card: {
    flexGrow: 1,
    flexBasis: 140,
    padding: Spacing.md,
    borderWidth: 1,
    borderRadius: Radius.md,
    alignItems: 'center',
    gap: Spacing.sm,
  },
  number: {
    fontSize: FontSize.hero,
    fontWeight: '700',
  },
  label: {
    fontSize: FontSize.body,
    textAlign: 'center',
  },
  longest: {
    marginTop: Spacing.lg,
    padding: Spacing.lg,
    borderWidth: 1,
    borderRadius: Radius.md,
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    fontSize: FontSize.title,
    fontWeight: '600',
  },
  bookTitle: {
    fontSize: FontSize.title,
    fontWeight: '700',
  },
  link: {
    fontSize: FontSize.body,
    fontWeight: '600',
    paddingVertical: Spacing.sm,
  },
  stateBox: {
    alignItems: 'center',
    gap: Spacing.md,
    paddingVertical: Spacing.lg,
  },
  empty: {
    marginTop: Spacing.lg,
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
});