import type { Expense, MemberBalance, SettlementTransfer } from '../types/domain';

const roundToCents = (value: number): number => Math.round(value * 100) / 100;

export function calculateGroupBalances(
  memberIds: string[],
  expenses: Expense[]
): MemberBalance[] {
  const paidMap: Map<string, number> = new Map();
  const owedMap: Map<string, number> = new Map();

  for (const id of memberIds) {
    paidMap.set(id, 0);
    owedMap.set(id, 0);
  }

  for (const expense of expenses) {
    if (expense.splitBetweenIds.length === 0) continue;
    
    const currentPaid = paidMap.get(expense.paidById) ?? 0;
    paidMap.set(expense.paidById, currentPaid + expense.amount);
    
    const share = expense.amount / expense.splitBetweenIds.length;
    for (const participantId of expense.splitBetweenIds) {
      const currentOwed = owedMap.get(participantId) ?? 0;
      owedMap.set(participantId, currentOwed + share);
    }
  }

  return memberIds.map((userId) => {
    const paid = roundToCents(paidMap.get(userId) ?? 0);
    const owed = roundToCents(owedMap.get(userId) ?? 0);
    const netBalance = roundToCents(paid - owed);
    return { userId, paid, owed, netBalance };
  });
}

export function simplifyDebts(
  balances:MemberBalance[]
): SettlementTransfer[] {
  //clonamos para no mutar el array original
  const debtors = balances
    .filter((b) => b.netBalance < -0.01)
    .map((b) => ({ userId: b.userId, amount: Math.abs(b.netBalance)}))
    .sort((a, b) => b.amount - a.amount);

    const creditors = balances
    .filter((b) => b.netBalance > 0.01)
    .map((b) => ({ userId: b.userId, amount: b.netBalance }))
    .sort((a, b) => b.amount - a.amount);

    const transfers: SettlementTransfer[] = [];
    let i=0; //puntero de deudores
    let j=0; //puntero de acreedores

    while (i < debtors.length && j < creditors.length) {
        const debtor = debtors[i];
        const creditor = creditors[j];

        const transferAmount = roundToCents(Math.min(debtor.amount, creditor.amount));

        if (transferAmount > 0) {
            transfers.push({
                fromUserId: debtor.userId,
                toUserId: creditor.userId,
                amount: transferAmount
            });

            debtor.amount = roundToCents(debtor.amount - transferAmount);
            creditor.amount = roundToCents(creditor.amount - transferAmount);

            if (debtor.amount < 0.01) i++;
            if (creditor.amount < 0.01) j++;
          }
        }
      return transfers;
      }
