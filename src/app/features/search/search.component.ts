import { Component, NO_ERRORS_SCHEMA, inject } from '@angular/core';
import { NativeScriptCommonModule, NativeScriptFormsModule } from '@nativescript/angular';
import { Book } from '../../core/models/book';
import { BooksApiService } from '../../core/services/books-api.service';
import { FavoritesService } from '../../core/services/favorites.service';

@Component({
  selector: 'ns-search',
  templateUrl: './search.component.html',
  imports: [NativeScriptCommonModule, NativeScriptFormsModule],
  schemas: [NO_ERRORS_SCHEMA],
})
export class SearchComponent {
  private readonly api = inject(BooksApiService);
  private readonly favorites = inject(FavoritesService);

  searchText = '';
  books: Book[] = [];
  loading = false;
  error = '';

  constructor() {
    this.search();
  }

  search(): void {
    this.loading = true;
    this.error = '';
    this.api.searchBooks(this.searchText).subscribe({
      next: (books) => {
        this.books = books;
        this.loading = false;
      },
      error: (error: unknown) => {
        this.error =
          error instanceof Error
            ? `No se pudo consultar la API: ${error.message}`
            : 'No se pudo consultar la API. Revisa la URL de Ngrok en Ajustes.';
        this.loading = false;
      },
    });
  }

  toggleFavorite(book: Book): void {
    this.favorites.toggle(book);
  }

  isFavorite(book: Book): boolean {
    return this.favorites.isFavorite(book.id);
  }
}
