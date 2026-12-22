import { BACKUP_ID } from '@/config/backup';
import { queryKeys } from '@/lib/query/query-keys';
import { useQuery } from '@tanstack/react-query';
import { getCategories } from '../services/category-service';

export function useCategories(backupId = BACKUP_ID) {
    return useQuery({
        queryKey: queryKeys.categories.list(backupId),
        queryFn: () => getCategories(backupId),
        staleTime: 15 * 60_000,
        gcTime: 60 * 60_000,
    });
}
