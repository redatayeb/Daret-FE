import { describe, expect, it } from 'vitest';
import { validateManualPayoutOrder } from './payout-order.validator';

describe('validateManualPayoutOrder', () => {
  it('accepts a permutation containing every group member exactly once', () => {
    expect(() => validateManualPayoutOrder([3, 1, 2], [1, 2, 3])).not.toThrow();
  });

  it('rejects when length differs from group members', () => {
    expect(() => validateManualPayoutOrder([1, 2], [1, 2, 3])).toThrow(
      'Manual payout order must include every group member exactly once',
    );
  });

  it('rejects duplicate member IDs', () => {
    expect(() => validateManualPayoutOrder([1, 1, 2], [1, 2, 3])).toThrow(
      'Manual payout order cannot contain duplicate members',
    );
  });

  it('rejects unknown member IDs', () => {
    expect(() => validateManualPayoutOrder([1, 2, 99], [1, 2, 3])).toThrow(
      'Member 99 does not belong to this group',
    );
  });
});
