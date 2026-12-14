import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'madCurrency' })
export class MadCurrencyPipe implements PipeTransform {
  transform(value: number | string | null | undefined, showPlus = false): string {
    if (value === null || value === undefined) {
      return '0 MAD';
    }
    const numeric =
      typeof value === 'number'
        ? value
        : Number.parseFloat(value.replace(/[^0-9.-]/g, ''));

    if (!Number.isFinite(numeric)) {
      return String(value);
    }

    const absFormatted = new Intl.NumberFormat('fr-FR', {
      maximumFractionDigits: 2,
    }).format(Math.abs(numeric));

    const prefix = numeric < 0 ? '-' : showPlus && numeric > 0 ? '+' : '';
    return `${prefix}${absFormatted} MAD`;
  }
}
