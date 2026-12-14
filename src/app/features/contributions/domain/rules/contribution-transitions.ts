import { ActorRole, Contribution } from '../models/contribution.model';

export const ALLOWED_PROOF_MIME_TYPES: readonly string[] = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'application/pdf',
];

export const MAX_PROOF_SIZE_BYTES = 5 * 1024 * 1024;

export type ProofValidationErrorCode = 'EMPTY_FILE' | 'INVALID_TYPE' | 'FILE_TOO_LARGE';

export interface ProofValidationError {
  readonly code: ProofValidationErrorCode;
  readonly message: string;
}

export function canDeclare(
  contribution: Pick<Contribution, 'status' | 'member'>,
  currentUserId: number,
): boolean {
  return contribution.status === 'PENDING' && contribution.member.userId === currentUserId;
}

export function canConfirm(
  contribution: Pick<Contribution, 'status'>,
  role: ActorRole,
): boolean {
  return (
    role === 'ORGANIZER' &&
    (contribution.status === 'PENDING' || contribution.status === 'DECLARED')
  );
}

export function canReject(
  contribution: Pick<Contribution, 'status'>,
  role: ActorRole,
): boolean {
  return role === 'ORGANIZER' && contribution.status === 'DECLARED';
}

export function canCloseRound(
  contributions: readonly Pick<Contribution, 'status'>[],
  role: ActorRole,
): boolean {
  return (
    role === 'ORGANIZER' &&
    contributions.length > 0 &&
    contributions.every((c) => c.status === 'CONFIRMED')
  );
}

export function canUploadProof(
  contribution: Pick<Contribution, 'status' | 'member'>,
  currentUserId: number,
): boolean {
  return (
    contribution.member.userId === currentUserId &&
    (contribution.status === 'PENDING' || contribution.status === 'DECLARED')
  );
}

export function canViewProof(
  contribution: Pick<Contribution, 'member' | 'proof'>,
  currentUserId: number,
  role: ActorRole,
): boolean {
  return (
    contribution.proof !== null &&
    contribution.proof !== undefined &&
    (contribution.member.userId === currentUserId || role === 'ORGANIZER')
  );
}

export function validateProofFile(file: {
  readonly type: string;
  readonly size: number;
}): ProofValidationError | null {
  if (file.size <= 0) {
    return { code: 'EMPTY_FILE', message: 'Le fichier sélectionné est vide.' };
  }
  if (!ALLOWED_PROOF_MIME_TYPES.includes(file.type)) {
    return {
      code: 'INVALID_TYPE',
      message: 'Format non supporté. Formats acceptés : JPEG, PNG, WEBP ou PDF.',
    };
  }
  if (file.size > MAX_PROOF_SIZE_BYTES) {
    return {
      code: 'FILE_TOO_LARGE',
      message: 'Le fichier dépasse la taille maximale autorisée de 5 Mo.',
    };
  }
  return null;
}
