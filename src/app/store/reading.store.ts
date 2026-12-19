import {
  createAction,
  createFeatureSelector,
  createReducer,
  createSelector,
  on,
  props,
} from '@ngrx/store';
import { Book } from '../core/models/book';

export interface ReadingState {
  books: Book[];
}

export const readNow = createAction(
  '[Favorites] Read Now',
  props<{ book: Book }>(),
);

const initialState: ReadingState = { books: [] };

export const readingReducer = createReducer(
  initialState,
  on(readNow, (state, { book }) =>
    state.books.some((item) => item.id === book.id)
      ? state
      : { ...state, books: [...state.books, book] },
  ),
);

const selectReadingState = createFeatureSelector<ReadingState>('reading');
export const selectCurrentlyReading = createSelector(
  selectReadingState,
  (state) => state.books,
);
