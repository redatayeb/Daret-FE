import { describe, expect, it } from 'vitest';
import { Money } from './money.vo';

describe('Money value object', () => {
  it('creates Money rounded to 2 decimal places with default MAD currency', () => {
    const money = Money.of(1000.126);

    expect(money.amount).toBe(1000.13);
    expect(money.currency).toBe('MAD');
    expect(money.format()).toBe('1000.13 MAD');
  });

  it('throws on negative or non-finite amounts', () => {
    expect(() => Money.of(-1)).toThrow('Money amount cannot be negative');
    expect(() => Money.of(Number.NaN)).toThrow('Money amount must be a finite number');
  });

  it('adds two Money values of the same currency and rejects currency mismatch', () => {
    const a = Money.of(250, 'MAD');
    const b = Money.of(750, 'MAD');
    const eur = Money.of(100, 'EUR');

    expect(a.add(b).equals(Money.of(1000, 'MAD'))).toBe(true);
    expect(() => a.add(eur)).toThrow('Currency mismatch: MAD vs EUR');
  });

  it('multiplies by a non-negative factor', () => {
    const monthly = Money.of(500, 'MAD');
    const pot = monthly.multiply(6);

    expect(pot.amount).toBe(3000);
    expect(pot.format()).toBe('3000.00 MAD');
  });
});
