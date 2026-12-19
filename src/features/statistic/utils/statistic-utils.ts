import { Category } from "@/features/category/types/category.type";
import { Transaction } from "@/features/transaction/types/transaction.type";


export type CategoryStatistic = {
    id: string;
    name: string;
    amount: number;
    percentage: number;
    colorHex: string;
    icon?: string;
};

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
): CategoryStatistic[] {
    const categoryMap = new Map<string, CategoryStatistic>();
    for (const transaction of transactions) {
        if (transaction.type !== 'EXPENSE') {
            continue;
        }

        // Ưu tiên ID nếu giao dịch có customCategoryId.
        // Giao dịch system category có thể chỉ có category là tên.
        const categoryId =
            transaction.customCategoryId ??
            transaction.category;

        const category = categories.find(
            item =>
                item.id === categoryId ||
                item.name === transaction.category,
        );

        const id = category?.id ?? categoryId;
        const name = category?.name ?? transaction.category;

        const existing = categoryMap.get(id);

        if (existing) {
            existing.amount += transaction.amount;
        } else {
            categoryMap.set(id, {
                id,
                name,
                amount: transaction.amount,
                percentage: 0,
                colorHex: category?.colorHex ?? '#64748B',
                icon: category?.icon,
            });
        }
    }

    const result = Array.from(categoryMap.values());

    const totalExpense = result.reduce(
        (sum, item) => sum + item.amount,
        0,
    );

    for (const item of result) {
        item.percentage =
            totalExpense > 0
                ? Number(((item.amount / totalExpense) * 100).toFixed(2))
                : 0;
    }

    return result.sort(
        (a, b) => b.amount - a.amount,
    );
}