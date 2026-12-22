import { BACKUP_ID } from '@/config/backup';
import { queryKeys } from '@/lib/query/query-keys';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createCategory } from '../services/category-service';
import type { CreateCategoryData } from '../types/category.type';

export function useCreateCategory(backupId = BACKUP_ID) {
    const client = useQueryClient();
    return useMutation({
        mutationFn: (data: CreateCategoryData) => createCategory(backupId, data),
        onSuccess: () => client.invalidateQueries({ queryKey: queryKeys.categories.list(backupId) }),
    });
}
