import type { Book } from '@/types';

export type BookFormValues = {
  title: string;
  author: string;
  pages: string;
  status: Book['status'] | '';
  addDescription: boolean;
  description: string;
};

export type BookFormErrors = Partial<
  Record<keyof BookFormValues, string>
>;

export function validateBook(
  values: BookFormValues
): BookFormErrors {
  const errors: BookFormErrors = {};

  if (!values.title.trim()) {
    errors.title = 'Enter the book title.';
  }

  if (!values.author.trim()) {
    errors.author = 'Enter the author name.';
  }

  const pagesText = values.pages.trim().replace(',', '.');
  const pages = Number(pagesText);

  if (!pagesText) {
    errors.pages = 'Enter the page count.';
  } else if (
    !/^\d+(\.\d+)?$/.test(pagesText) ||
    !Number.isFinite(pages) ||
    pages <= 0
  ) {
    errors.pages = 'Enter a positive page count.';
  } else if (!Number.isSafeInteger(pages)) {
    errors.pages = 'The page count must be a whole number.';
  }

  const statuses: Book['status'][] = [
    'Currently Reading',
    'Want to Read',
    'Finished',
  ];

  if (
    values.status === '' ||
    !statuses.includes(values.status)
  ) {
    errors.status = 'Choose a reading status.';
  }

  return errors;
}