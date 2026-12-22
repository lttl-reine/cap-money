import type { Budget } from '@/features/budget/types/budget.type';
import type { Category } from '@/features/category/types/category.type';
import type { Transaction } from '@/features/transaction/types/transaction.type';

const DAY_MS = 24 * 60 * 60 * 1000;

type BudgetPeriod = {
    start: Date;
    end: Date;
};

function startOfDay(date: Date): Date {
    return new Date(
        date.getFullYear(),
        date.getMonth(),
        date.getDate(),
    );
}

function getBudgetPeriod(
    budget: Budget,
    now: Date = new Date(),
): BudgetPeriod {
    const year = now.getFullYear();
    const month = now.getMonth();
    const day = now.getDate();

    let start: Date;
    let end: Date;

    switch (budget.frequency) {
        case 'DAILY':
            start = new Date(year, month, day);
            end = new Date(year, month, day + 1);
            break;

        case 'WEEKLY': {
            const dayOfWeek = now.getDay();
            const mondayOffset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;

            start = new Date(year, month, day + mondayOffset);
            end = new Date(year, month, day + mondayOffset + 7);
            break;
        }

        case 'MONTHLY':
            start = new Date(year, month, 1);
            end = new Date(year, month + 1, 1);
            break;

        case 'YEARLY':
            start = new Date(year, 0, 1);
            end = new Date(year + 1, 0, 1);
            break;

        default:
            start = new Date(year, month, 1);
            end = new Date(year, month + 1, 1);
    }

    // Giới hạn theo startDate nếu có
    if (budget.startDate != null) {
        const budgetStart = startOfDay(new Date(budget.startDate));

        if (budgetStart > start) {
            start = budgetStart;
        }
    }

    // Giới hạn theo endDate nếu có
    if (budget.endDate != null) {
        const endExclusive = startOfDay(new Date(budget.endDate));
        endExclusive.setDate(endExclusive.getDate() + 1);

        if (endExclusive < end) {
            end = endExclusive;
        }
    }

    return { start, end };
}

export function getBudgetSpentAmount(
    budget: Budget,
    transactions: Transaction[],
    categories: Category[],
    now: Date = new Date(),
): number {
    const { start, end } = getBudgetPeriod(budget, now);

    // Lấy danh sách category ID của budget
    let categoryIds: string[] = [];

    try {
        const parsed = JSON.parse(budget.categoryIdsJson);
        categoryIds = parsed.ids ?? [];
    } catch {
        console.warn('Invalid categoryIdsJson:', budget.id);
    }

    const categoryIdSet = new Set(categoryIds);

    // Chỉ tính giao dịch thuộc category của budget
    return transactions.reduce((total, transaction) => {
        if (transaction.type !== 'EXPENSE') {
            return total;
        }

        const transactionDate = transaction.date;

        if (
            transactionDate < start.getTime() ||
            transactionDate >= end.getTime()
        ) {
            return total;
        }

        // Ưu tiên customCategoryId
        // Nếu không có thì tìm category bằng tên
        const category = categories.find(
            item =>
                item.name === transaction.category ||
                item.id === transaction.category,
        );

        const transactionCategoryId =
            transaction.customCategoryId ??
            category?.id ??
            transaction.category;

        if (!categoryIdSet.has(transactionCategoryId)) {
            return total;
        }

        return total + transaction.amount;
    }, 0);
}

export function getBudgetDaysRemaining(
    budget: Budget,
    now: Date = new Date(),
): number {
    const { end } = getBudgetPeriod(budget, now);

    const today = startOfDay(now);
    const endDate = startOfDay(end);

    if (endDate <= today) {
        return 0;
    }

    // Count local calendar dates even across a daylight-saving transition.
    const dayNumber = (date: Date) =>
        Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / DAY_MS;
    return dayNumber(endDate) - dayNumber(today);
}