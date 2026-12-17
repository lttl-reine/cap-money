export type Account = {
    id: string;
    name: string;
    currencyCode: string;
    icon: string;
    colorHex: string;

    initialBalance: number;
    includeInTotal: boolean;
    isDefault: boolean;

    isCreditCard: boolean;
    isSavings: boolean;

    creditLimit: number;
    statementDay: number;
    dueDay: number;
};

export type CreateAccountData = Omit<Account, 'id'>;
export type UpdateAccountData = Partial<CreateAccountData>;