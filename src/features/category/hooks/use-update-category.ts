import { BACKUP_ID } from '@/config/backup';
import { queryKeys } from '@/lib/query/query-keys';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateCategory } from '../services/category-service';
import type { UpdateCategoryData } from '../types/category.type';

export function useUpdateCategory(backupId = BACKUP_ID) {
    const client = useQueryClient();
    return useMutation({
        mutationFn: (data: { id: string; changes: UpdateCategoryData }) => updateCategory(backupId, data.id, data.changes),
        onSuccess: () => client.invalidateQueries({ queryKey: queryKeys.categories.list(backupId) }),
    });
}
