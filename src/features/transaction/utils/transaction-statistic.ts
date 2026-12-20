import { Transaction } from '@/types/transaction';

export const getTodayExpense = (
    transactions: Transaction[],
    today = new Date()
): number => {
    return transactions
        .filter(transaction => {
            const transactionDate = new Date(transaction.date);

            return (
                transaction.type === 'EXPENSE' &&
                transactionDate.getDate() === today.getDate() &&
                transactionDate.getMonth() === today.getMonth() &&
                transactionDate.getFullYear() === today.getFullYear()
            );
        })
        .reduce((total, transaction) => total + transaction.amount, 0);
};