import {
  Link,
  Stack,
  useLocalSearchParams,
  useRouter,
} from 'expo-router';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import BookDetails from '@/components/BookDetails';
import EmptyState from '@/components/EmptyState';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useBooksStore } from '@/store/books-store';
import { useBook } from '@/store/use-book';

export default function BookDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  const book = useBook(id);
  const status = useBooksStore((state) => state.status);
  const error = useBooksStore((state) => state.error);
  const load = useBooksStore((state) => state.load);

  const loading = status === 'idle' || status === 'loading';

  function backToList() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  }

  const title = loading
    ? 'Loading...'
    : status === 'error'
      ? 'Could not load book'
      : book?.title ?? 'Book not found';

  return (
    <>
      <Stack.Screen
        options={{
          title,
          headerRight:
            status === 'ready' && book
              ? () => (
                  <Link
                    href={{
                      pathname: '/edit-book/[id]',
                      params: { id: book.id },
                    }}
                    style={{
                      color: theme.primary,
                      fontSize: FontSize.body,
                      fontWeight: '600',
                      paddingHorizontal: Spacing.md,
                      paddingVertical: Spacing.sm,
                    }}
                  >
                    Edit
                  </Link>
                )
              : undefined,
        }}
      />

      <ScrollView
        style={{ backgroundColor: theme.background }}
        contentContainerStyle={[
          styles.content,
          {
            paddingLeft: Spacing.md + insets.left,
            paddingRight: Spacing.md + insets.right,
            paddingBottom: Spacing.lg + insets.bottom,
          },
        ]}
      >
        {loading ? (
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
        ) : status === 'error' ? (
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
        ) : book ? (
          <BookDetails book={book} />
        ) : (
          <EmptyState
            title="Book not found"
            message="There is no book with this ID."
          />
        )}

        <Pressable
          onPress={backToList}
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.button,
            { backgroundColor: theme.primary },
            pressed && styles.pressed,
          ]}
        >
          <Text
            style={[
              styles.buttonText,
              { color: theme.onPrimary },
            ]}
          >
            Back to the list
          </Text>
        </Pressable>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    paddingTop: Spacing.md,
    gap: Spacing.lg,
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
  pressed: {
    opacity: 0.7,
  },
});