export function validateManualPayoutOrder(
  orderedMemberIds: readonly number[],
  groupMemberIds: readonly number[],
): void {
  if (orderedMemberIds.length !== groupMemberIds.length) {
    throw new Error('Manual payout order must include every group member exactly once');
  }

  const expected = new Set(groupMemberIds);
  const seen = new Set<number>();

  for (const id of orderedMemberIds) {
    if (!expected.has(id)) {
      throw new Error(`Member ${id} does not belong to this group`);
    }
    if (seen.has(id)) {
      throw new Error('Manual payout order cannot contain duplicate members');
    }
    seen.add(id);
  }
}
