import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { books as sampleBooks } from '@/data/books';
import type { Book } from '@/types';

type NewBook = Pick<
  Book,
  | 'title'
  | 'author'
  | 'pages'
  | 'status'
  | 'description'
  | 'readingDate'
>;

type BooksState = {
  books: Book[];
  hydrated: boolean;
  addBook: (values: NewBook) => Promise<Book>;
  updateBook: (id: string, values: NewBook) => Promise<Book>;
  deleteBook: (id: string) => Promise<void>;
};

function today() {
  const now = new Date();

  return [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, '0'),
    String(now.getDate()).padStart(2, '0'),
  ].join('-');
}

export const useBooksStore = create<BooksState>()(
  persist(
    (set, get) => ({
      books: sampleBooks.map((book) => ({ ...book })),
      hydrated: false,

      addBook: async (values) => {
        if (!get().hydrated) {
          throw new Error('Please wait for books to load.');
        }

        let id = String(Date.now());

        while (get().books.some((book) => book.id === id)) {
          id = String(Number(id) + 1);
        }

        const book: Book = {
          ...values,
          id,
          addedAt: today(),
          photoUrl: '',
        };

        set((state) => ({
          books: [book, ...state.books],
        }));

        return book;
      },

      updateBook: async (id, values) => {
        if (!get().hydrated) {
          throw new Error('Please wait for books to load.');
        }

        const existing = get().books.find(
          (book) => book.id === id
        );

        if (!existing) {
          throw new Error('Book not found.');
        }

        const updated: Book = {
          ...existing,
          ...values,
        };

        set((state) => ({
          books: state.books.map((book) =>
            book.id === id ? updated : book
          ),
        }));

        return updated;
      },

      deleteBook: async (id) => {
        if (!get().hydrated) {
          throw new Error('Please wait for books to load.');
        }

        if (!get().books.some((book) => book.id === id)) {
          throw new Error('Book not found.');
        }

        set((state) => ({
          books: state.books.filter((book) => book.id !== id),
        }));
      },
    }),
    {
      name: 'myshelf-books',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        books: state.books,
      }),
      version: 1,
      onRehydrateStorage: () => (_state, error) => {
        if (error) {
          console.error('Could not restore saved books:', error);
          return;
        }

        useBooksStore.setState({ hydrated: true });
      },
    }
  )
);