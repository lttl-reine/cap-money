import { BACKUP_ID } from '@/config/backup';
import { queryKeys } from '@/lib/query/query-keys';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteCategory } from '../services/category-service';

export function useDeleteCategory(backupId = BACKUP_ID) {
    const client = useQueryClient();
    return useMutation({
        mutationFn: (data: string) => deleteCategory(backupId, data),
        onSuccess: () => client.invalidateQueries({ queryKey: queryKeys.categories.list(backupId) }),
    });
}
