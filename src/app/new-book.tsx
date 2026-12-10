import { Stack, useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import {
  Keyboard,
  Pressable,
  StyleSheet,
  Text,
  View,
  type TextInputInstance,
} from 'react-native';

import FormField from '@/components/FormField';
import { ShelfScreen } from '@/components/shelf-screen';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type BookFormValues = {
  title: string;
  author: string;
  pages: string;
  description: string;
};

export default function NewBookScreen() {
  const router = useRouter();
  const theme = useTheme();

  const authorRef = useRef<TextInputInstance>(null);
  const descriptionRef = useRef<TextInputInstance>(null);
  const pagesRef = useRef<TextInputInstance>(null);

  const [values, setValues] = useState<BookFormValues>({
    title: '',
    author: '',
    pages: '',
    description: '',
  });

  function setField<K extends keyof BookFormValues>(
    key: K,
    value: BookFormValues[K]
  ) {
    setValues((current) => ({
      ...current,
      [key]: value,
    }));
  }

  function closeModal() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  }

  function save() {
    Keyboard.dismiss();
    console.log('Book form values:', values);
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
            value={values.title}
            onChangeText={(text) => setField('title', text)}
            keyboardType="default"
            autoCapitalize="words"
            returnKeyType="next"
            submitBehavior="submit"
            onSubmitEditing={() => authorRef.current?.focus()}
          />

          <FormField
            ref={authorRef}
            label="Author"
            placeholder="Enter author name"
            value={values.author}
            onChangeText={(text) => setField('author', text)}
            keyboardType="default"
            autoCapitalize="words"
            autoCorrect={false}
            returnKeyType="next"
            submitBehavior="submit"
            onSubmitEditing={() => descriptionRef.current?.focus()}
          />

          <FormField
            ref={descriptionRef}
            label="Description"
            placeholder="Write a short description"
            value={values.description}
            onChangeText={(text) => setField('description', text)}
            keyboardType="default"
            autoCapitalize="sentences"
            returnKeyType="next"
            submitBehavior="submit"
            onSubmitEditing={() => pagesRef.current?.focus()}
            multiline
            style={styles.description}
          />

          <FormField
            ref={pagesRef}
            label="Pages"
            placeholder="Enter page count"
            value={values.pages}
            onChangeText={(text) => setField('pages', text)}
            keyboardType="decimal-pad"
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="done"
            onSubmitEditing={save}
          />

          <Pressable
            onPress={save}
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
              Save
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
  description: {
    minHeight: 100,
    textAlignVertical: 'top',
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