import { useBooksStore } from './books-store';

export function useBook(id: string | undefined) {
  return useBooksStore((state) =>
    state.books.find((book) => book.id === id)
  );
}