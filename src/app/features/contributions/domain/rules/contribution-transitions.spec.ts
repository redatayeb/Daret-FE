import { describe, expect, it } from 'vitest';
import {
  canCloseRound,
  canConfirm,
  canDeclare,
  canReject,
  canUploadProof,
  canViewProof,
  MAX_PROOF_SIZE_BYTES,
  validateProofFile,
} from './contribution-transitions';

describe('contribution-transitions domain rules', () => {
  it('canDeclare is true only for PENDING contribution owned by current user', () => {
    const ownPending = { status: 'PENDING' as const, member: { userId: 42 } } as never;
    const otherPending = { status: 'PENDING' as const, member: { userId: 99 } } as never;
    const ownDeclared = { status: 'DECLARED' as const, member: { userId: 42 } } as never;

    expect(canDeclare(ownPending, 42)).toBe(true);
    expect(canDeclare(otherPending, 42)).toBe(false);
    expect(canDeclare(ownDeclared, 42)).toBe(false);
  });

  it('canConfirm is true for ORGANIZER when status is PENDING or DECLARED', () => {
    expect(canConfirm({ status: 'PENDING' }, 'ORGANIZER')).toBe(true);
    expect(canConfirm({ status: 'DECLARED' }, 'ORGANIZER')).toBe(true);
    expect(canConfirm({ status: 'CONFIRMED' }, 'ORGANIZER')).toBe(false);
    expect(canConfirm({ status: 'DECLARED' }, 'MEMBER')).toBe(false);
  });

  it('canReject is true for ORGANIZER only when status is DECLARED', () => {
    expect(canReject({ status: 'DECLARED' }, 'ORGANIZER')).toBe(true);
    expect(canReject({ status: 'PENDING' }, 'ORGANIZER')).toBe(false);
    expect(canReject({ status: 'CONFIRMED' }, 'ORGANIZER')).toBe(false);
    expect(canReject({ status: 'DECLARED' }, 'MEMBER')).toBe(false);
  });

  it('canCloseRound is true for ORGANIZER only when non-empty and all are CONFIRMED', () => {
    expect(canCloseRound([], 'ORGANIZER')).toBe(false);
    expect(
      canCloseRound([{ status: 'CONFIRMED' }, { status: 'DECLARED' }], 'ORGANIZER'),
    ).toBe(false);
    expect(
      canCloseRound([{ status: 'CONFIRMED' }, { status: 'CONFIRMED' }], 'MEMBER'),
    ).toBe(false);
    expect(
      canCloseRound([{ status: 'CONFIRMED' }, { status: 'CONFIRMED' }], 'ORGANIZER'),
    ).toBe(true);
  });

  it('canUploadProof allows owner on PENDING or DECLARED, rejects CONFIRMED or non-owner', () => {
    const ownerPending = { status: 'PENDING' as const, member: { userId: 42 } } as never;
    const ownerDeclared = { status: 'DECLARED' as const, member: { userId: 42 } } as never;
    const ownerConfirmed = { status: 'CONFIRMED' as const, member: { userId: 42 } } as never;

    expect(canUploadProof(ownerPending, 42)).toBe(true);
    expect(canUploadProof(ownerDeclared, 42)).toBe(true);
    expect(canUploadProof(ownerConfirmed, 42)).toBe(false);
    expect(canUploadProof(ownerPending, 99)).toBe(false);
  });

  it('canViewProof allows owner or organizer only when proof exists', () => {
    const withProof = { member: { userId: 42 }, proof: { filename: 'r.png' } } as never;
    const withoutProof = { member: { userId: 42 }, proof: null } as never;

    expect(canViewProof(withProof, 42, 'MEMBER')).toBe(true);
    expect(canViewProof(withProof, 1, 'ORGANIZER')).toBe(true);
    expect(canViewProof(withProof, 99, 'MEMBER')).toBe(false);
    expect(canViewProof(withoutProof, 42, 'ORGANIZER')).toBe(false);
  });

  it('validateProofFile checks empty, type, and 5 MB limit', () => {
    expect(validateProofFile({ type: 'image/png', size: 1024 })).toBeNull();
    expect(validateProofFile({ type: 'image/png', size: 0 })?.code).toBe('EMPTY_FILE');
    expect(validateProofFile({ type: 'text/plain', size: 100 })?.code).toBe('INVALID_TYPE');
    expect(validateProofFile({ type: 'application/pdf', size: MAX_PROOF_SIZE_BYTES + 1 })?.code).toBe(
      'FILE_TOO_LARGE',
    );
  });
});
