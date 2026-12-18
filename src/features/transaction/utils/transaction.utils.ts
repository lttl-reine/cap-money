
import { getDateKey } from '@/features/calendar/utils/calendar';
import { Transaction } from '../types/transaction.type';

export type DailySummary = {
    expense: number;
    income: number;
};

export function getDailySummary(
    transactions: Transaction[],
): Record<string, DailySummary> {
    const summary: Record<string, DailySummary> = {};

    for (const transaction of transactions) {
        const dateKey = getDateKey(transaction.date);

        if (!summary[dateKey]) {
            summary[dateKey] = {
                expense: 0,
                income: 0,
            };
        }

        if (transaction.type === 'EXPENSE') {
            summary[dateKey].expense += transaction.amount;
        } else {
            summary[dateKey].income += transaction.amount;
        }
    }

    return summary;
}

export function getDailyTransactions(
    transactions: Transaction[],
): Record<string, Transaction[]> {
    const result: Record<string, Transaction[]> = {};

    for (const transaction of transactions) {
        const dateKey = getDateKey(transaction.date);

        if (!result[dateKey]) {
            result[dateKey] = [];
        }

        result[dateKey].push(transaction);
    }

    return result;
}