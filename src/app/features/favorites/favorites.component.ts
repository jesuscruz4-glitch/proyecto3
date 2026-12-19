import { Component, NO_ERRORS_SCHEMA, inject } from '@angular/core';
import { NativeScriptCommonModule } from '@nativescript/angular';
import { Store } from '@ngrx/store';
import { Book } from '../../core/models/book';
import { FavoritesService } from '../../core/services/favorites.service';
import { readNow } from '../../store/reading.store';

@Component({
  selector: 'ns-favorites',
  templateUrl: './favorites.component.html',
  imports: [NativeScriptCommonModule],
  schemas: [NO_ERRORS_SCHEMA],
})
export class FavoritesComponent {
  private readonly favoritesService = inject(FavoritesService);
  private readonly store = inject(Store);

  favorites: Book[] = this.favoritesService.getFavorites();

  removeFavorite(book: Book): void {
    this.favoritesService.toggle(book);
    this.favorites = this.favoritesService.getFavorites();
  }

  read(book: Book): void {
    this.store.dispatch(readNow({ book }));
  }
}
