import {
  ActivityIndicator,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import BookDetails from '@/components/BookDetails';
import EmptyState from '@/components/EmptyState';
import { ShelfScreen } from '@/components/shelf-screen';
import { FontSize, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useBooksStore } from '@/store/books-store';

export default function ExploreScreen() {
  const theme = useTheme();

  const book = useBooksStore((state) => state.books[0]);
  const hydrated = useBooksStore((state) => state.hydrated);

  return (
    <ShelfScreen>
      {!hydrated ? (
        <View style={styles.loading}>
          <ActivityIndicator
            size="large"
            color={theme.primary}
          />

          <Text
            style={[styles.loadingText, { color: theme.muted }]}
          >
            Loading saved books...
          </Text>
        </View>
      ) : book ? (
        <BookDetails book={book} />
      ) : (
        <EmptyState
          title="No book available"
          message="Add a book from the Library."
        />
      )}
    </ShelfScreen>
  );
}

const styles = StyleSheet.create({
  loading: {
    alignItems: 'center',
    gap: Spacing.md,
    paddingVertical: Spacing.lg,
  },
  loadingText: {
    fontSize: FontSize.body,
    textAlign: 'center',
  },
});