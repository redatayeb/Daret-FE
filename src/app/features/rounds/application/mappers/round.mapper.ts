import { Round } from '../../domain/models/round.model';
import { RoundViewModel } from '../models/round-view.model';

export function toRoundViewModel(round: Round): RoundViewModel {
  return {
    id: round.id,
    roundNumber: round.roundNumber,
    dueDate: round.dueDate,
    status: round.status,
    expectedAmountFormatted: round.expectedAmount.format(),
    recipientName: round.recipient.fullName,
    recipientEmail: round.recipient.email,
    paidOutAt: round.paidOutAt,
  };
}
