import { ActivityIndicator } from 'react-native';

import BookDetails from '@/components/BookDetails';
import EmptyState from '@/components/EmptyState';
import { ShelfScreen } from '@/components/shelf-screen';
import { useTheme } from '@/hooks/use-theme';
import { useBooksStore } from '@/store/books-store';

export default function ExploreScreen() {
  const theme = useTheme();

  const book = useBooksStore((state) => state.books[0]);
  const status = useBooksStore((state) => state.status);
  const error = useBooksStore((state) => state.error);

  return (
    <ShelfScreen>
      {status === 'idle' || status === 'loading' ? (
        <ActivityIndicator
          size="large"
          color={theme.primary}
        />
      ) : status === 'error' ? (
        <EmptyState
          title="Could not load books"
          message={error || 'Please try again from the Library.'}
        />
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