import { useEffect, useState } from 'react';
import { getCategoryStyle } from '../services/category-service';
import { CategoryStyle } from '../types/category.type';

export const useCategoryStyles = (categoryIds: string[]) => {
    const [styles, setStyles] = useState<
        Record<string, CategoryStyle>
    >({});

    useEffect(() => {
        let isMounted = true;

        const loadStyles = async () => {
            const uniqueIds = [...new Set(categoryIds)];

            const missingIds = uniqueIds.filter(
                id => !(id in styles),
            );

            if (missingIds.length === 0) return;

            const results = await Promise.all(
                missingIds.map(async id => {
                    try {
                        const style = await getCategoryStyle(id);

                        return [
                            id,
                            style ?? {
                                icon: 'wallet',
                                color: '#64748B',
                            },
                        ] as const;
                    } catch (error) {
                        console.error(error);

                        return [
                            id,
                            {
                                icon: 'wallet',
                                color: '#64748B',
                            },
                        ] as const;
                    }
                }),
            );

            if (!isMounted) return;

            setStyles(current => ({
                ...current,
                ...Object.fromEntries(results),
            }));
        };

        loadStyles();

        return () => {
            isMounted = false;
        };
    }, [categoryIds, styles]);

    return styles;
};