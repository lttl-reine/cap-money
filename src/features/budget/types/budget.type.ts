export type BudgetFrequency = 'DAILY' | 'WEEKLY' | 'BIWEEKLY' | 'CUSTOM' | 'MONTHLY' | 'YEARLY';

export type BudgetNotificationThreshold =
    | 'NONE'
    | '50'
    | '80'
    | '100';

export type CategoryBudgetMap = {
    budgets: Record<string, number>;
};

export type CategoryIds = {
    ids: string[];
};

export type Budget = {
    id: string;
    name: string;
    amount: number;

    frequency: BudgetFrequency;

    categoryIdsJson: string;
    categoryBudgetsJson: string;

    customCategoryIdsJson: string | null;
    customCategoryBudgetsJson: string | null;

    colorHex: string;
    icon: string;

    isGlobal: boolean;
    rollover?: boolean;
    isPinned: boolean;

    startDate: number | null;
    endDate: number | null;

    createdAt: number;

    lastNotifiedPeriodStart: number | null;
    lastNotifiedThreshold: BudgetNotificationThreshold;
};

export type CreateBudgetData = Omit<
    Budget,
    'id' | 'createdAt' | 'lastNotifiedPeriodStart' | 'lastNotifiedThreshold'
>;

export type UpdateBudgetData = Partial<CreateBudgetData>;