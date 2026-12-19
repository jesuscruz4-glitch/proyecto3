import { Component, NO_ERRORS_SCHEMA, inject } from '@angular/core';
import { NativeScriptCommonModule, NativeScriptFormsModule } from '@nativescript/angular';
import { SettingsService } from '../../core/services/settings.service';

@Component({
  selector: 'ns-settings',
  templateUrl: './settings.component.html',
  imports: [NativeScriptCommonModule, NativeScriptFormsModule],
  schemas: [NO_ERRORS_SCHEMA],
})
export class SettingsComponent {
  private readonly settings = inject(SettingsService);

  username = this.settings.getUsername();
  apiBaseUrl = this.settings.getApiBaseUrl();
  message = '';
  error = '';

  save(): void {
    const username = this.username.trim();
    const apiBaseUrl = this.apiBaseUrl.trim();
    if (!username) {
      this.error = 'Escribe un nombre de usuario.';
      this.message = '';
      return;
    }
    if (!/^https?:\/\/.+/i.test(apiBaseUrl)) {
      this.error = 'La URL debe comenzar con http:// o https://.';
      this.message = '';
      return;
    }

    this.settings.saveUsername(username);
    this.settings.saveApiBaseUrl(apiBaseUrl);
    this.username = username;
    this.apiBaseUrl = this.settings.getApiBaseUrl();
    this.error = '';
    this.message = 'Ajustes guardados en este dispositivo.';
  }
}
