import type { Book } from '@/types';

import { books } from './books';

export type NewBook = Pick<
  Book,
  | 'title'
  | 'author'
  | 'pages'
  | 'status'
  | 'description'
  | 'readingDate'
>;

const wait = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms));

let nextId =
  Math.max(0, ...books.map((book) => Number(book.id) || 0)) + 1;

export async function fetchBooks(
  options: { fail?: boolean } = {}
): Promise<Book[]> {
  await wait(800);

  if (options.fail) {
    throw new Error('Could not load books');
  }

  return [...books];
}

export function getBook(id: string): Book | undefined {
  return books.find((book) => book.id === id);
}

export async function saveBook(values: NewBook): Promise<Book> {
  await wait(600);

  const now = new Date();

  const addedAt = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, '0'),
    String(now.getDate()).padStart(2, '0'),
  ].join('-');

  const book: Book = {
    ...values,
    id: String(nextId++),
    addedAt,
    photoUrl: '',
  };

  books.unshift(book);

  return book;
}

export async function updateBook(
  id: string,
  values: NewBook
): Promise<Book> {
  await wait(600);

  const index = books.findIndex((book) => book.id === id);
  const existing = books[index];

  if (!existing) {
    throw new Error('Book not found.');
  }

  const updated: Book = {
    ...existing,
    ...values,
  };

  books[index] = updated;

  return updated;
}

export async function deleteBook(id: string): Promise<void> {
  await wait(600);

  const index = books.findIndex((book) => book.id === id);

  if (index === -1) {
    throw new Error('Book not found.');
  }

  books.splice(index, 1);
}