import {
  bootstrapApplication,
  provideNativeScriptHttpClient,
  provideNativeScriptRouter,
  runNativeScriptAngularApp,
} from '@nativescript/angular';
import { provideZonelessChangeDetection } from '@angular/core';
import { withInterceptorsFromDi } from '@angular/common/http';
import { provideStore } from '@ngrx/store';
import { routes } from './app/app.routes';
import { AppComponent } from './app/app.component';
import { readingReducer } from './app/store/reading.store';

runNativeScriptAngularApp({
  appModuleBootstrap: () =>
    bootstrapApplication(AppComponent, {
      providers: [
        provideNativeScriptHttpClient(withInterceptorsFromDi()),
        provideNativeScriptRouter(routes),
        provideStore({ reading: readingReducer }),
        provideZonelessChangeDetection(),
      ],
    }),
});
