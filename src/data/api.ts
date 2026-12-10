import type { Book } from '@/types';

import { books } from './books';

export type NewBook = Pick<
  Book,
  'title' | 'author' | 'pages' | 'status' | 'description'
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