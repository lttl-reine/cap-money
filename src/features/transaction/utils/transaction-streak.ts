import { Transaction } from "../types/transaction.type";

const getDateKey = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
};

export const getTransactionStreak = (
    transactions: Transaction[],
    today = new Date()
): number => {
    const transactionDates = new Set(
        transactions.map(transaction =>
            getDateKey(new Date(transaction.date))
        )
    );

    const currentDate = new Date(today);
    currentDate.setHours(0, 0, 0, 0);

    // Nếu hôm nay chưa có giao dịch thì bắt đầu tính từ hôm qua
    if (!transactionDates.has(getDateKey(currentDate))) {
        currentDate.setDate(currentDate.getDate() - 1);

        // Hôm qua cũng không có giao dịch thì streak = 0
        if (!transactionDates.has(getDateKey(currentDate))) {
            return 0;
        }
    }

    let streak = 0;

    while (transactionDates.has(getDateKey(currentDate))) {
        streak++;

        currentDate.setDate(currentDate.getDate() - 1);
    }

    return streak;
};