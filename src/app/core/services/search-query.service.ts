import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class SearchQueryService {
  private readonly _query = signal('');
  readonly query = this._query.asReadonly();

  setQuery(value: string): void {
    this._query.set(value);
  }

  clear(): void {
    this._query.set('');
  }
}
