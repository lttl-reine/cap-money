
export type TransactionType = 'INCOME' | 'EXPENSE';

export type Transaction = {
    id: string;
    accountId: string;
    amount: number;
    category: string;
    customCategoryId: string | null;
    date: number;
    createdAt: number;
    type: TransactionType;
    note: string;
    photoPath: string | null;
    latitude: number | null;
    longitude: number | null;
    recurringTransactionId: string | null;
};

export type CreateTransactionData = {
    accountId: string;
    amount: number;
    category: string;
    customCategoryId?: string | null;
    date: number;
    type: TransactionType;
    note?: string;
    photoPath?: string | null;
    latitude?: number | null;
    longitude?: number | null;
    recurringTransactionId?: string | null;
};

export type UpdateTransactionData = Partial<CreateTransactionData>;
