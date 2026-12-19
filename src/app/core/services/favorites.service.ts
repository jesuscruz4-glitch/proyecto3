import { Injectable } from '@angular/core';
import { ApplicationSettings } from '@nativescript/core';
import { Book } from '../models/book';

const FAVORITES_KEY = 'library.favorites';

@Injectable({ providedIn: 'root' })
export class FavoritesService {
  getFavorites(): Book[] {
    const saved = ApplicationSettings.getString(FAVORITES_KEY, '[]');
    const favorites: unknown = JSON.parse(saved);
    if (!Array.isArray(favorites)) {
      throw new Error('Los favoritos guardados tienen un formato inválido.');
    }
    return favorites as Book[];
  }

  isFavorite(bookId: number): boolean {
    return this.getFavorites().some((book) => book.id === bookId);
  }

  toggle(book: Book): boolean {
    const favorites = this.getFavorites();
    const existingIndex = favorites.findIndex((favorite) => favorite.id === book.id);
    if (existingIndex >= 0) {
      favorites.splice(existingIndex, 1);
      ApplicationSettings.setString(FAVORITES_KEY, JSON.stringify(favorites));
      return false;
    }
    favorites.push(book);
    ApplicationSettings.setString(FAVORITES_KEY, JSON.stringify(favorites));
    return true;
  }
}
