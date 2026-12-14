export interface ProofViewModel {
  readonly filename: string;
  readonly contentType: string;
  readonly sizeLabel: string;
  readonly isImage: boolean;
  readonly isPdf: boolean;
}

export interface ContributionViewModel {
  readonly id: number;
  readonly roundId: number;
  readonly roundNumber: number;
  readonly dueDate: string;
  readonly memberUserId: number;
  readonly memberName: string;
  readonly memberEmail: string;
  readonly amountFormatted: string;
  readonly status: 'PENDING' | 'DECLARED' | 'CONFIRMED';
  readonly late: boolean;
  readonly note: string | null;
  readonly paymentDate: string | null;
  readonly proof: ProofViewModel | null;
  readonly canDeclare: boolean;
  readonly canConfirm: boolean;
  readonly canReject: boolean;
  readonly canUploadProof: boolean;
  readonly canViewProof: boolean;
}
