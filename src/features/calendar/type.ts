export type Transaction = {
    id: string;
    date: string; // 'YYYY-MM-DD'
    amount: number;
    type: 'expense' | 'income';
};