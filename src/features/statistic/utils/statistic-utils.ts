import type { Category } from "@/features/category/types/category.type";
import type { Transaction } from "@/features/transaction/types/transaction.type";


export type CategoryStatistic = {
    id: string;
    name: string;
    amount: number;
    percentage: number;
    colorHex: string;
    icon?: string;
    transactions: Transaction[];
};

export function filterTransactions(
    transactions: Transaction[],
    range: { start: number; end: number } | null,
    accountId?: string | null,
) {
    return transactions.filter(item =>
        (!accountId || item.accountId === accountId) &&
        (!range || (item.date >= range.start && item.date < range.end)),
    );
}

export function getTransactionSummary(
    transactions: Transaction[],
) {
    let expense = 0;
    let income = 0;

    for (const transaction of transactions) {
        if (transaction.type === 'EXPENSE') {
            expense += transaction.amount;
        } else if (transaction.type === 'INCOME') {
            income += transaction.amount;
        }
    }

    return {
        expense,
        income,
        balance: income - expense,
    };
}

export function getCategoryStatistics(
    transactions: Transaction[],
    categories: Category[],
    type: Transaction['type'] = 'EXPENSE',
): CategoryStatistic[] {
    const categoryMap = new Map<string, CategoryStatistic>();
    for (const transaction of transactions) {
        if (transaction.type !== type) {
            continue;
        }

        const categoryId = transaction.customCategoryId ?? transaction.category;
        const category = categories.find(item => item.id === categoryId)
            ?? (transaction.customCategoryId == null
                ? categories.find(item => item.name === transaction.category && item.type === type)
                : undefined);
        const id = category?.id ?? categoryId;
        const name = category?.name ?? transaction.category;

        const existing = categoryMap.get(id);

        if (existing) {
            existing.amount += transaction.amount;
            existing.transactions.push(transaction);
        } else {
            categoryMap.set(id, {
                id,
                name,
                amount: transaction.amount,
                percentage: 0,
                transactions: [transaction],
                colorHex: category?.colorHex ?? '#64748B',
                icon: category?.icon,
            });
        }
    }

    const result = Array.from(categoryMap.values());

    const categoryTotal = result.reduce(
        (sum, item) => sum + item.amount,
        0,
    );

    for (const item of result) {
        item.percentage =
            categoryTotal > 0
                ? Number(((item.amount / categoryTotal) * 100).toFixed(2))
                : 0;
    }

    return result.sort(
        (a, b) => b.amount - a.amount,
    );
}