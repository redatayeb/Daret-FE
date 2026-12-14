import { ActorRole, Contribution } from '../../domain/models/contribution.model';
import {
  canConfirm,
  canDeclare,
  canReject,
  canUploadProof,
  canViewProof,
} from '../../domain/rules/contribution-transitions';
import { ContributionViewModel } from '../models/contribution-view.model';

export function toContributionViewModel(
  contribution: Contribution,
  currentUserId: number,
  actorRole: ActorRole,
): ContributionViewModel {
  return {
    id: contribution.id,
    roundId: contribution.roundId,
    roundNumber: contribution.roundNumber,
    dueDate: contribution.dueDate,
    memberUserId: contribution.member.userId,
    memberName: contribution.member.fullName,
    memberEmail: contribution.member.email,
    amountFormatted: contribution.amount.format(),
    status: contribution.status,
    late: contribution.late,
    note: contribution.note,
    paymentDate: contribution.paymentDate,
    proof: contribution.proof
      ? {
          filename: contribution.proof.filename,
          contentType: contribution.proof.contentType,
          sizeLabel: contribution.proof.formattedSize(),
          isImage: contribution.proof.isImage(),
          isPdf: contribution.proof.isPdf(),
        }
      : null,
    canDeclare: canDeclare(contribution, currentUserId),
    canConfirm: canConfirm(contribution, actorRole),
    canReject: canReject(contribution, actorRole),
    canUploadProof: canUploadProof(contribution, currentUserId),
    canViewProof: canViewProof(contribution, currentUserId, actorRole),
  };
}
