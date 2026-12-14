import { DaretGroup } from '../../domain/models/daret-group.model';
import { GroupViewModel } from '../models/group-view.model';

export function toGroupViewModel(group: DaretGroup): GroupViewModel {
  const totalPot = group.monthlyAmount.multiply(group.maxMembers);
  return {
    id: group.id,
    name: group.name,
    description: group.description,
    monthlyAmountFormatted: group.monthlyAmount.format(),
    totalPotFormatted: totalPot.format(),
    maxMembers: group.maxMembers,
    status: group.status,
    startDate: group.startDate,
    ownerFullName: group.ownerFullName,
  };
}
