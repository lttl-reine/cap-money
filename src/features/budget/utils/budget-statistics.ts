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

const dayNumber = (date: Date) =>
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / DAY_MS;

export function getBudgetPeriod(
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

        case 'BIWEEKLY': {
            const anchor = startOfDay(new Date(budget.startDate ?? budget.createdAt));
            const periods = Math.max(0, Math.floor((dayNumber(now) - dayNumber(anchor)) / 14));
            start = new Date(anchor);
            start.setDate(start.getDate() + periods * 14);
            end = new Date(start);
            end.setDate(end.getDate() + 14);
            break;
        }
        case 'CUSTOM':
            start = startOfDay(new Date(budget.startDate ?? budget.createdAt));
            end = startOfDay(new Date(budget.endDate ?? start));
            end.setDate(end.getDate() + 1);
            break;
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
    return sumExpenses(matchingExpenses(budget, transactions, categories, getBudgetPeriod(budget, now)));
}

export function budgetCategoryIds(budget: Budget): string[] {
    try {
        const parsed = JSON.parse(budget.categoryIdsJson);
        return Array.isArray(parsed.ids) ? parsed.ids : [];
    } catch {
        return [];
    }
}

function matchingExpenses(
    budget: Budget, transactions: Transaction[], categories: Category[], { start, end }: BudgetPeriod,
) {
    const ids = new Set(budgetCategoryIds(budget));
    return transactions.filter(item => {
        if (item.type !== 'EXPENSE' || !(item.date >= +start && item.date < +end)) return false;
        if (budget.isGlobal) return true;
        const id = item.customCategoryId ??
            categories.find(category => category.id === item.category)?.id ??
            categories.find(category => category.type === 'EXPENSE' && category.name === item.category)?.id ??
            item.category;
        return ids.has(id);
    });
}

function sumExpenses(rows: Transaction[]) {
    return rows.reduce((total, row) => total + row.amount, 0);
}

export function getBudgetDetail(
    budget: Budget, transactions: Transaction[], categories: Category[], now = new Date(),
) {
    const period = getBudgetPeriod(budget, now);
    const rows = matchingExpenses(budget, transactions, categories, period)
        .sort((a, b) => b.date - a.date || b.createdAt - a.createdAt);
    const spent = sumExpenses(rows);
    const carry = getBudgetCarry(budget, transactions, categories, now);
    const available = budget.amount + carry;
    const remaining = available - spent;
    const days = getBudgetDaysRemaining(budget, now);
    return {
        ...period, rows, spent, carry, available, remaining, days,
        average: rows.length ? Math.round(spent / rows.length) : 0,
        perDay: days ? Math.round(Math.max(0, remaining) / days) : 0,
        percent: available > 0 ? Math.floor(100 * spent / available) : 100,
    };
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
    const first = budget.startDate == null ? today : new Date(budget.startDate);
    return Math.max(0, dayNumber(endDate) - Math.max(dayNumber(today), dayNumber(first)));
}
export function getBudgetCarry(
    budget: Budget, transactions: Transaction[], categories: Category[], now = new Date(),
) {
    if (!budget.rollover || budget.frequency === 'CUSTOM') return 0;
    const first = getBudgetPeriod(budget, new Date(budget.createdAt)).start;
    const current = getBudgetPeriod(budget, now).start;
    if (current <= first) return 0;
    const years = current.getFullYear() - first.getFullYear();
    const days = dayNumber(current) - dayNumber(first);
    const periods = {
        DAILY: days,
        WEEKLY: Math.floor(days / 7),
        BIWEEKLY: Math.floor(days / 14),
        MONTHLY: years * 12 + current.getMonth() - first.getMonth(),
        YEARLY: years,
    }[budget.frequency];
    // All completed allowances minus their expenses equals accumulated rollover.
    return periods * budget.amount - sumExpenses(matchingExpenses(budget, transactions, categories, {
        start: first, end: current,
    }));
}
