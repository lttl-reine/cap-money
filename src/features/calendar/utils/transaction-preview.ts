import type { Transaction } from '@/features/transaction/types/transaction.type';

// CalendarGrid groups entries newest first. Keep that order within each group.
export function transactionPreview(entries: readonly Transaction[]) {
    const photo = entries.find(entry => entry.photoPath);
    if (!photo) return entries.slice(0, 2);
    const second = entries.find(entry => entry !== photo);
    return second ? [photo, second] : [photo];
}
