export type CurrencyCode = 'MAD' | 'EUR' | 'USD';

export class Money {
  private constructor(
    public readonly amount: number,
    public readonly currency: CurrencyCode,
  ) {}

  static of(amount: number, currency: CurrencyCode = 'MAD'): Money {
    if (!Number.isFinite(amount) || amount < 0) {
      throw new Error('Money amount must be a non-negative finite number');
    }
    return new Money(Math.round(amount * 100) / 100, currency);
  }

  static zero(currency: CurrencyCode = 'MAD'): Money {
    return new Money(0, currency);
  }

  format(): string {
    return `${this.amount.toFixed(2)} ${this.currency}`;
  }
}
