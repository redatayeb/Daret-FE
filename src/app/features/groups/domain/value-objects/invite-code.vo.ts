const INVITE_CODE_PATTERN = /^[A-Za-z0-9_-]{8}$/;

export class InviteCode {
  private constructor(public readonly value: string) {}

  static of(raw: string): InviteCode {
    const trimmed = raw.trim();
    if (!INVITE_CODE_PATTERN.test(trimmed)) {
      throw new Error('Invite code must be 8 URL-safe characters');
    }
    return new InviteCode(trimmed);
  }

  equals(other: InviteCode): boolean {
    return this.value === other.value;
  }

  toString(): string {
    return this.value;
  }
}
