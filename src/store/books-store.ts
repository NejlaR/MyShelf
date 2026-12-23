import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import {
    deleteBook as deleteBookRequest,
    fetchBooks,
    saveBook,
    updateBook as updateBookRequest,
    type NewBook,
} from '@/data/api';
import type { Book } from '@/types';

type BooksState = {
  books: Book[];
  status: 'idle' | 'loading' | 'error' | 'ready';
  error: string;
  load: () => Promise<void>;
  refresh: () => Promise<void>;
  addBook: (values: NewBook) => Promise<Book>;
  updateBook: (id: string, values: NewBook) => Promise<Book>;
  deleteBook: (id: string) => Promise<void>;
};

export const useBooksStore = create<BooksState>()(
  persist(
    (set, get) => ({
      books: [],
      status: 'idle',
      error: '',

      load: async () => {
        if (get().status === 'loading') {
          return;
        }

        console.log('Books store: loading');

        set({
          status: 'loading',
          error: '',
        });

        try {
          const books = await fetchBooks();

          set({
            books,
            status: 'ready',
            error: '',
          });
        } catch (error) {
          set({
            status: 'error',
            error:
              error instanceof Error
                ? error.message
                : 'Could not load books.',
          });
        }
      },

      refresh: async () => {
        set({ error: '' });

        try {
          const books = await fetchBooks();

          set({
            books,
            status: 'ready',
            error: '',
          });
        } catch {
          set({
            error:
              'Could not refresh books. Pull down to try again.',
          });
        }
      },

      addBook: async (values) => {
        const book = await saveBook(values);

        set((state) => ({
          books: [book, ...state.books],
        }));

        return book;
      },

      updateBook: async (id, values) => {
        const updated = await updateBookRequest(id, values);

        set((state) => ({
          books: state.books.map((book) =>
            book.id === id ? updated : book
          ),
        }));

        return updated;
      },

      deleteBook: async (id) => {
        await deleteBookRequest(id);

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
    }
  )
);