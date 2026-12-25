import type { Transaction } from '../types/transaction.type';

type Entry = Pick<Transaction, 'accountId' | 'type' | 'amount'>;

export function balanceDeltas(before: Entry | null, after: Entry | null) {
    const changes = new Map<string, number>();
    function apply(entry: Entry, direction: number) {
        const { accountId, type, amount } = entry;
        if (!accountId || accountId.includes('/') || !Number.isSafeInteger(amount) || amount <= 0 ||
            (type !== 'INCOME' && type !== 'EXPENSE')) {
            throw new Error('Invalid transaction');
        }
        const delta = direction * (type === 'INCOME' ? amount : -amount);
        const total = (changes.get(accountId) ?? 0) + delta;
        if (!Number.isSafeInteger(total)) throw new Error('Invalid balance change');
        if (total === 0) changes.delete(accountId);
        else changes.set(accountId, total);
    }
    if (before) apply(before, -1);
    if (after) apply(after, 1);
    return changes;
}
