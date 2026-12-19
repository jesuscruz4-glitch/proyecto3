import { Component, NO_ERRORS_SCHEMA, inject } from '@angular/core';
import {
  NativeScriptCommonModule,
  NativeScriptRouterModule,
  PageRouterOutlet,
  RouterExtensions,
} from '@nativescript/angular';

@Component({
  selector: 'ns-app',
  templateUrl: './app.component.html',
  imports: [NativeScriptCommonModule, NativeScriptRouterModule, PageRouterOutlet],
  schemas: [NO_ERRORS_SCHEMA],
})
export class AppComponent {
  private readonly router = inject(RouterExtensions);

  navigate(path: string): void {
    this.router.navigate([path]);
  }
}
