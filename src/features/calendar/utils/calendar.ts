import { Transaction } from "../type";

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

export function getDateKey(date: Date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
}

export function getMonthSummary(transactions: Transaction[], month: Date) {
    // So sánh theo chuỗi 'YYYY-MM' để không dính lỗi múi giờ
    const monthKey = `${month.getFullYear()}-${String(month.getMonth() + 1).padStart(2, '0')}`;

    let expense = 0;
    let income = 0;
    for (const t of transactions) {
        if (!t.date.startsWith(monthKey)) continue;
        if (t.type === 'expense') expense += t.amount;
        else income += t.amount;
    }
    return { expense, income };
}