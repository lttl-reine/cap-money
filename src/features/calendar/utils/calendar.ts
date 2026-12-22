import type { Transaction } from "@/features/transaction/types/transaction.type";


export function getCalendarDays(year: number, month: number) {
    // Ngày đầu tiên của tháng
    const firstDay = new Date(year, month, 1);

    // Số ngày cần lùi để tuần bắt đầu từ thứ Hai
    // getDay(): Sunday = 0, Monday = 1, ...
    const offset = (firstDay.getDay() + 6) % 7;

    // Ngày bắt đầu hiển thị trên lịch
    const startDate = new Date(year, month, 1 - offset);

    // Luôn tạo 42 ô (6 tuần x 7 ngày)
    return Array.from({ length: 42 }, (_, index) => {
        return new Date(
            startDate.getFullYear(),
            startDate.getMonth(),
            startDate.getDate() + index
        );
    });
}

export function getMonthKey(date: Date | number): string {
    const d = new Date(date);

    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');

    return `${year}-${month}`;
}

export function getDateKey(date: Date | number): string {
    const d = new Date(date);

    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
}

export function getMonthSummary(
    transactions: Transaction[],
    month: Date,
) {
    const monthKey = getMonthKey(month);

    let expense = 0;
    let income = 0;

    for (const t of transactions) {
        if (getMonthKey(t.date) !== monthKey) continue;

        if (t.type === 'EXPENSE') {
            expense += t.amount;
        } else if (t.type === 'INCOME') {
            income += t.amount;
        }
    }

    return { expense, income };
}