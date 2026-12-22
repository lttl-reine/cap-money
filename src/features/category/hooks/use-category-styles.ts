import { useMemo } from 'react';
import { isValidIcon } from '@/components/ui/icons';
import { normalizeColor } from '@/utils/color';
import type { Category, CategoryStyle } from '../types/category.type';

export function useCategoryStyles(categories?: Category[]) {
    return useMemo(() => {
        const styles = new Map<string, CategoryStyle>();
        for (const category of categories ?? []) {
            styles.set(category.id, {
                icon: isValidIcon(category.icon) ? category.icon : 'wallet',
                color: normalizeColor(category.colorHex ?? '#64748B'),
            });
        }
        return styles;
    }, [categories]);
}
