import { create } from 'zustand';

import { fetchBooks } from '@/data/api';
import type { Book } from '@/types';

type BooksState = {
  books: Book[];
  status: 'idle' | 'loading' | 'error' | 'ready';
  error: string;
  load: () => Promise<void>;
  refresh: () => Promise<void>;
};

export const useBooksStore = create<BooksState>()((set, get) => ({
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
        error: 'Could not refresh books. Pull down to try again.',
      });
    }
  },
}));