import { BACKUP_ID } from '@/config/backup';
import { queryKeys } from '@/lib/query/query-keys';
import { useQuery } from '@tanstack/react-query';
import { getBudgets } from '../services/budget-service';

export function useBudgets(backupId = BACKUP_ID) {
    return useQuery({
        queryKey: queryKeys.budgets.list(backupId),
        queryFn: () => getBudgets(backupId),
    });
}
