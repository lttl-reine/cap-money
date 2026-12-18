import { IconName } from '@/components/ui/icons';
import { Category } from '../types/category.type';

export function getCategoryByName(
    categories: Category[],
    customCategoryId: string,

) {
    const category = categories.find(
        item =>
            item.id.trim().toLowerCase() ===
            customCategoryId.trim().toLowerCase(),
    );


    return {
        icon: (category?.icon as IconName) ?? 'wallet',
        colorHex: category?.colorHex ?? '#64748B',
    };
}