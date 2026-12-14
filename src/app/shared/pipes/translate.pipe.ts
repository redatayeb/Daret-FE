import { Pipe, PipeTransform, inject } from '@angular/core';
import { TranslateService } from '@core/i18n/translate.service';

@Pipe({
  name: 't',
  pure: false,
})
export class TranslatePipe implements PipeTransform {
  private readonly translate = inject(TranslateService);

  transform(key: string, params?: Record<string, string | number>): string {
    return this.translate.instant(key, params);
  }
}
