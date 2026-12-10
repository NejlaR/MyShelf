import { Stack, useRouter } from 'expo-router';
import { useHeaderHeight } from 'expo-router/react-navigation';
import { useRef, useState } from 'react';
import {
  ActivityIndicator,
  Keyboard,
  KeyboardAvoidingView,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
  type TextInputInstance,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import FilterChip from '@/components/FilterChip';
import FormField from '@/components/FormField';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { saveBook } from '@/data/api';
import { useTheme } from '@/hooks/use-theme';
import type { Book } from '@/types';
import {
  validateBook,
  type BookFormValues,
} from '@/utils/validate-book';

const statuses: Book['status'][] = [
  'Currently Reading',
  'Want to Read',
  'Finished',
];

export default function NewBookScreen() {
  const router = useRouter();
  const theme = useTheme();
  const headerHeight = useHeaderHeight();
  const insets = useSafeAreaInsets();

  const authorRef = useRef<TextInputInstance>(null);
  const descriptionRef = useRef<TextInputInstance>(null);
  const pagesRef = useRef<TextInputInstance>(null);
  const savingRef = useRef(false);

  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');

  const [values, setValues] = useState<BookFormValues>({
    title: '',
    author: '',
    pages: '',
    status: '',
    addDescription: false,
    description: '',
  });

  const errors = validateBook(values);

  function setField<K extends keyof BookFormValues>(
    key: K,
    value: BookFormValues[K]
  ) {
    setValues((current) => ({
      ...current,
      [key]: value,
    }));
    setSaveError('');
  }

  function closeModal() {
    if (savingRef.current) return;

    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  }

  async function save() {
    if (savingRef.current) return;

    setSubmitted(true);

    if (
      Object.keys(errors).length > 0 ||
      values.status === ''
    ) {
      return;
    }

    savingRef.current = true;
    setSaving(true);
    setSaveError('');
    Keyboard.dismiss();

    try {
      await saveBook({
        title: values.title.trim(),
        author: values.author.trim(),
        pages: Number(values.pages.trim().replace(',', '.')),
        status: values.status,
        description: values.addDescription
          ? values.description.trim()
          : '',
      });
    } catch {
      setSaveError('Could not save the book. Please try again.');
      return;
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
                style={[styles.cancelText, { color: theme.primary }]}
              >
                Cancel
              </Text>
            </Pressable>
          ),
        }}
      />

      <KeyboardAvoidingView
        style={[styles.screen, { backgroundColor: theme.background }]}
        behavior="padding"
        keyboardVerticalOffset={headerHeight}
      >
        <ScrollView
          style={styles.screen}
          contentContainerStyle={[
            styles.scrollContent,
            {
              paddingLeft: Spacing.md + insets.left,
              paddingRight: Spacing.md + insets.right,
            },
          ]}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
        >
          <View style={styles.content}>
            <Text style={[styles.title, { color: theme.text }]}>
              Add a New Book
            </Text>

            <FormField
              label="Title"
              placeholder="Enter book title"
              value={values.title}
              onChangeText={(text) => setField('title', text)}
              error={submitted ? errors.title : undefined}
              editable={!saving}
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
              error={submitted ? errors.author : undefined}
              editable={!saving}
              keyboardType="default"
              autoCapitalize="words"
              autoCorrect={false}
              returnKeyType="next"
              submitBehavior="submit"
              onSubmitEditing={() => {
                if (values.addDescription) {
                  descriptionRef.current?.focus();
                } else {
                  pagesRef.current?.focus();
                }
              }}
            />

            <View style={styles.section}>
              <Text style={[styles.label, { color: theme.text }]}>
                Reading status
              </Text>

              <View style={styles.chips}>
                {statuses.map((status) => (
                  <FilterChip
                    key={status}
                    label={status}
                    selected={values.status === status}
                    onPress={() => {
                      if (!saving) setField('status', status);
                    }}
                  />
                ))}
              </View>

              {submitted && errors.status ? (
                <Text
                  accessibilityLiveRegion="polite"
                  style={[styles.error, { color: theme.danger }]}
                >
                  {errors.status}
                </Text>
              ) : null}
            </View>

            <View style={styles.switchRow}>
              <Text style={[styles.label, { color: theme.text }]}>
                Add description
              </Text>

              <Switch
                value={values.addDescription}
                disabled={saving}
                onValueChange={(enabled) =>
                  setField('addDescription', enabled)
                }
                accessibilityLabel="Add description"
                trackColor={{
                  false: theme.border,
                  true: theme.primary,
                }}
              />
            </View>

            {values.addDescription && (
              <FormField
                ref={descriptionRef}
                label="Description"
                placeholder="Write a short description"
                value={values.description}
                onChangeText={(text) => setField('description', text)}
                editable={!saving}
                keyboardType="default"
                autoCapitalize="sentences"
                returnKeyType="next"
                submitBehavior="submit"
                onSubmitEditing={() => pagesRef.current?.focus()}
                multiline
                style={styles.description}
              />
            )}

            <FormField
              ref={pagesRef}
              label="Pages"
              placeholder="Enter page count"
              value={values.pages}
              onChangeText={(text) => setField('pages', text)}
              error={submitted ? errors.pages : undefined}
              editable={!saving}
              keyboardType="decimal-pad"
              autoCapitalize="none"
              autoCorrect={false}
              returnKeyType="done"
              onSubmitEditing={() => void save()}
            />
          </View>
        </ScrollView>

        <View
          style={[
            styles.footer,
            {
              paddingLeft: Spacing.md + insets.left,
              paddingRight: Spacing.md + insets.right,
              paddingBottom: Spacing.md + insets.bottom,
              borderTopColor: theme.border,
            },
          ]}
        >
          {saveError ? (
            <Text
              accessibilityLiveRegion="polite"
              style={[styles.saveError, { color: theme.danger }]}
            >
              {saveError}
            </Text>
          ) : null}

          <Pressable
            onPress={() => void save()}
            disabled={saving}
            accessibilityRole="button"
            accessibilityState={{ disabled: saving, busy: saving }}
            style={({ pressed }) => [
              styles.button,
              { backgroundColor: theme.primary },
              (pressed || saving) && styles.pressed,
            ]}
          >
            {saving ? (
              <ActivityIndicator color={theme.onPrimary} />
            ) : (
              <Text
                style={[styles.buttonText, { color: theme.onPrimary }]}
              >
                Save
              </Text>
            )}
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  scrollContent: {
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.lg,
  },
  content: { gap: Spacing.lg },
  title: {
    fontSize: FontSize.hero,
    fontWeight: '700',
  },
  section: { gap: Spacing.sm },
  label: {
    fontSize: FontSize.body,
    fontWeight: '600',
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.md,
  },
  description: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  error: { fontSize: FontSize.small },
  saveError: {
    fontSize: FontSize.body,
    marginBottom: Spacing.sm,
  },
  cancel: {
    paddingVertical: Spacing.sm,
    paddingRight: Spacing.md,
  },
  cancelText: {
    fontSize: FontSize.body,
    fontWeight: '600',
  },
  footer: {
    borderTopWidth: 1,
    paddingTop: Spacing.md,
  },
  button: {
    minHeight: 52,
    justifyContent: 'center',
    padding: Spacing.md,
    borderRadius: Radius.md,
  },
  buttonText: {
    fontSize: FontSize.body,
    fontWeight: '600',
    textAlign: 'center',
  },
  pressed: { opacity: 0.7 },
});