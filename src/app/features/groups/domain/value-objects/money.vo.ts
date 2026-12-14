export type CurrencyCode = 'MAD' | 'EUR' | 'USD';

export class Money {
  private constructor(
    public readonly amount: number,
    public readonly currency: CurrencyCode,
  ) {}

  static of(amount: number, currency: CurrencyCode = 'MAD'): Money {
    if (!Number.isFinite(amount)) {
      throw new Error('Money amount must be a finite number');
    }
    if (amount < 0) {
      throw new Error('Money amount cannot be negative');
    }
    const rounded = Math.round(amount * 100) / 100;
    return new Money(rounded, currency);
  }

  add(other: Money): Money {
    this.assertSameCurrency(other);
    return Money.of(this.amount + other.amount, this.currency);
  }

  multiply(factor: number): Money {
    if (!Number.isFinite(factor) || factor < 0) {
      throw new Error('Multiplier must be a non-negative finite number');
    }
    return Money.of(this.amount * factor, this.currency);
  }

  equals(other: Money): boolean {
    return this.amount === other.amount && this.currency === other.currency;
  }

  format(): string {
    return `${this.amount.toFixed(2)} ${this.currency}`;
  }

  private assertSameCurrency(other: Money): void {
    if (this.currency !== other.currency) {
      throw new Error(`Currency mismatch: ${this.currency} vs ${other.currency}`);
    }
  }
}
