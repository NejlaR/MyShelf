import type { Book } from '@/types';

export type BookFormValues = {
  title: string;
  author: string;
  pages: string;
  status: Book['status'] | '';
  addDescription: boolean;
  description: string;
  readingDate?: string;
};

export type BookFormErrors = Partial<
  Record<keyof BookFormValues, string>
>;

export function today(): string {
  const date = new Date();

  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-');
}

function isValidDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const [year, month, day] = value.split('-').map(Number);

  if (year < 1 || month < 1 || month > 12) {
    return false;
  }

  const leapYear =
    year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0);

  const daysInMonth = [
    31,
    leapYear ? 29 : 28,
    31,
    30,
    31,
    30,
    31,
    31,
    30,
    31,
    30,
    31,
  ];

  return day >= 1 && day <= daysInMonth[month - 1];
}

export function validateBook(
  values: BookFormValues,
  todayDate: string = today()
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

  const readingDate = values.readingDate?.trim() ?? '';

  if (readingDate) {
    if (!isValidDate(readingDate)) {
      errors.readingDate = 'Enter a real date in YYYY-MM-DD format.';
    } else if (readingDate > todayDate) {
      errors.readingDate = 'The reading date cannot be in the future.';
    }
  }

  return errors;
}