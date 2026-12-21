import { IconName } from "@/components/ui/icons";

export type CategoryType = 'EXPENSE' | 'INCOME';

export type Category = {
    id: string;
    name: string;
    type: CategoryType;

    budget: number;
    colorHex: string;
    icon: string;

    isSystem: boolean;

    order: number;
    createdAt: number;
};

export type CreateCategoryData = Omit<
    Category,
    'id' | 'createdAt' | 'isSystem'
>;

export type UpdateCategoryData = Partial<
    Omit<Category, 'id' | 'createdAt' | 'isSystem'>
>;

export type CategoryStyle = {
    icon: IconName;
    color: string;
};