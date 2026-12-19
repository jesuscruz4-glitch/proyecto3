import { Component, NO_ERRORS_SCHEMA, inject } from '@angular/core';
import { NativeScriptCommonModule } from '@nativescript/angular';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Book } from '../../core/models/book';
import { selectCurrentlyReading } from '../../store/reading.store';

@Component({
  selector: 'ns-home',
  templateUrl: './home.component.html',
  imports: [NativeScriptCommonModule],
  schemas: [NO_ERRORS_SCHEMA],
})
export class HomeComponent {
  private readonly store = inject(Store);
  readonly reading$: Observable<Book[]> = this.store.select(selectCurrentlyReading);
}
