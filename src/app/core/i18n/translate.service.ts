import { DOCUMENT } from '@angular/common';
import { Injectable, computed, inject, signal } from '@angular/core';
import { AppLocale, TRANSLATIONS } from './translations';

@Injectable({ providedIn: 'root' })
export class TranslateService {
  private readonly document = inject(DOCUMENT);
  private readonly _locale = signal<AppLocale>('fr');

  readonly locale = this._locale.asReadonly();
  readonly isRtl = computed(() => this._locale() === 'ar');

  setLocale(locale: AppLocale): void {
    this._locale.set(locale);
    this.document.documentElement.lang = locale;
    this.document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
  }

  instant(key: string, params?: Record<string, string | number>): string {
    const dict = TRANSLATIONS[this._locale()];
    let template = dict[key] ?? TRANSLATIONS.fr[key] ?? key;
    if (params) {
      for (const [paramKey, paramValue] of Object.entries(params)) {
        template = template.replaceAll(`{${paramKey}}`, String(paramValue));
      }
    }
    return template;
  }
}
