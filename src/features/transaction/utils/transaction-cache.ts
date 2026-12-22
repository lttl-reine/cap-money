import type { Transaction, UpdateTransactionData } from '../types/transaction.type';

export function applyTransactionChange(
    rows: Transaction[],
    id: string,
    changes: UpdateTransactionData | null,
) {
    if (changes === null) return rows.filter(row => row.id !== id);
    return rows.map(row => row.id === id ? { ...row, ...changes } : row);
}
