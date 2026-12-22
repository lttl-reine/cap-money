import { IconName } from "@/components/ui/icons";

export type Account = {
    id: string;
    order?: number;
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

export type AccountStyle = {
    icon: IconName;
    color: string;
    name: string;
};