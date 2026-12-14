import { Round } from '../../domain/models/round.model';
import { Money } from '../../domain/value-objects/money.vo';
import { RoundApiResponse } from '../dto/round-api.dto';

export function mapRoundApiToDomain(dto: RoundApiResponse): Round {
  return {
    id: dto.id,
    roundNumber: dto.roundNumber,
    dueDate: dto.dueDate,
    status: dto.status,
    expectedAmount: Money.of(dto.expectedAmount, 'MAD'),
    recipient: {
      id: dto.recipient.id,
      userId: dto.recipient.userId,
      fullName: dto.recipient.fullName,
      email: dto.recipient.email,
      role: dto.recipient.role,
    },
    paidOutAt: dto.paidOutAt,
  };
}
