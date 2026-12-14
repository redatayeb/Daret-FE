import { describe, expect, it } from 'vitest';
import { InviteCode } from './invite-code.vo';

describe('InviteCode value object', () => {
  it('accepts an 8-character URL-safe code and trims whitespace', () => {
    const code = InviteCode.of('  AbC12_-9  ');

    expect(code.value).toBe('AbC12_-9');
    expect(code.equals(InviteCode.of('AbC12_-9'))).toBe(true);
  });

  it('rejects codes that are not 8 URL-safe characters', () => {
    expect(() => InviteCode.of('short')).toThrow('Invite code must be 8 URL-safe characters');
    expect(() => InviteCode.of('AbC123$%')).toThrow('Invite code must be 8 URL-safe characters');
  });
});
