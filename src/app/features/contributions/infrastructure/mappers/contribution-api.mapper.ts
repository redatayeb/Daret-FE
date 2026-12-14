import { Contribution } from '../../domain/models/contribution.model';
import { Money } from '../../domain/value-objects/money.vo';
import { PaymentProof } from '../../domain/value-objects/payment-proof.vo';
import {
  ContributionApiResponse,
  ProofMetadataApiDto,
} from '../dto/contribution-api.dto';

export function mapProofApiToDomain(dto: ProofMetadataApiDto): PaymentProof {
  return PaymentProof.of({
    filename: dto.filename,
    contentType: dto.contentType,
    size: dto.sizeBytes,
    uploadedAt: dto.uploadedAt,
  });
}

export function mapContributionApiToDomain(dto: ContributionApiResponse): Contribution {
  return {
    id: dto.id,
    roundId: dto.roundId,
    roundNumber: dto.roundNumber,
    dueDate: dto.dueDate,
    member: {
      id: dto.member.id,
      userId: dto.member.userId,
      fullName: dto.member.fullName,
      email: dto.member.email,
      role: dto.member.role,
      payoutOrder: dto.member.payoutOrder,
    },
    amount: Money.of(dto.amount, 'MAD'),
    status: dto.status,
    late: dto.late,
    note: dto.note,
    paymentDate: dto.paymentDate,
    confirmedAt: dto.confirmedAt,
    proof: dto.proof ? mapProofApiToDomain(dto.proof) : null,
  };
}
