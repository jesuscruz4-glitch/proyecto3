import { Injectable } from '@angular/core';
import { ApplicationSettings } from '@nativescript/core';
import { APP_CONFIG } from '../config';

const USERNAME_KEY = 'settings.username';
const API_URL_KEY = 'settings.apiBaseUrl';

@Injectable({ providedIn: 'root' })
export class SettingsService {
  getUsername(): string {
    return ApplicationSettings.getString(USERNAME_KEY, 'Invitado');
  }

  saveUsername(username: string): void {
    ApplicationSettings.setString(USERNAME_KEY, username.trim());
  }

  getApiBaseUrl(): string {
    return ApplicationSettings.getString(API_URL_KEY, APP_CONFIG.apiBaseUrl);
  }

  saveApiBaseUrl(url: string): void {
    ApplicationSettings.setString(API_URL_KEY, url.trim().replace(/\/+$/, ''));
  }
}
