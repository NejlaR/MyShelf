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
import { useTheme } from '@/hooks/use-theme';
import type { Book } from '@/types';
import {
    validateBook,
    type BookFormValues,
} from '@/utils/validate-book';

type BookFormProps = {
  initialValues: BookFormValues;
  submitLabel: string;
  onSubmit: (values: BookFormValues) => Promise<void>;
};

const statuses: Book['status'][] = [
  'Currently Reading',
  'Want to Read',
  'Finished',
];

export default function BookForm({
  initialValues,
  submitLabel,
  onSubmit,
}: BookFormProps) {
  const theme = useTheme();
  const headerHeight = useHeaderHeight();
  const insets = useSafeAreaInsets();

  const authorRef = useRef<TextInputInstance>(null);
  const readingDateRef = useRef<TextInputInstance>(null);
  const descriptionRef = useRef<TextInputInstance>(null);
  const pagesRef = useRef<TextInputInstance>(null);
  const savingRef = useRef(false);

  const [values, setValues] = useState<BookFormValues>(initialValues);
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');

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

  async function save() {
    if (savingRef.current) return;

    setSubmitted(true);

    if (Object.keys(errors).length > 0) {
      return;
    }

    savingRef.current = true;
    setSaving(true);
    setSaveError('');
    Keyboard.dismiss();

    try {
      await onSubmit(values);
    } catch {
      setSaveError('Could not save the book. Please try again.');
    } finally {
      savingRef.current = false;
      setSaving(false);
    }
  }

  return (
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
            onSubmitEditing={() => readingDateRef.current?.focus()}
          />

          <FormField
            ref={readingDateRef}
            label="Reading date (optional)"
            placeholder="YYYY-MM-DD"
            value={values.readingDate ?? ''}
            onChangeText={(text) => setField('readingDate', text)}
            error={submitted ? errors.readingDate : undefined}
            editable={!saving}
            keyboardType="numbers-and-punctuation"
            autoCapitalize="none"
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
              {submitLabel}
            </Text>
          )}
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.lg,
  },
  content: {
    gap: Spacing.lg,
  },
  section: {
    gap: Spacing.sm,
  },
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
  error: {
    fontSize: FontSize.small,
  },
  saveError: {
    fontSize: FontSize.body,
    marginBottom: Spacing.sm,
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
  pressed: {
    opacity: 0.7,
  },
});