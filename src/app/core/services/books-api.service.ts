import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { APP_CONFIG } from '../config';
import { Book } from '../models/book';
import { SettingsService } from './settings.service';

@Injectable({ providedIn: 'root' })
export class BooksApiService {
  private readonly http = inject(HttpClient);
  private readonly settings = inject(SettingsService);

  searchBooks(search: string): Observable<Book[]> {
    const params = new HttpParams().set('search', search.trim());
    const baseUrl = this.settings.getApiBaseUrl() || APP_CONFIG.apiBaseUrl;
    return this.http.get<Book[]>(`${baseUrl.replace(/\/+$/, '')}/api/books`, { params });
  }
}
