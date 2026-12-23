import { useMutation, useQueryClient } from '@tanstack/react-query';
import { BACKUP_ID } from '@/config/backup';
import { queryKeys } from '@/lib/query/query-keys';
import { deleteBudget } from '../services/budget-service';
import type { Budget } from '../types/budget.type';

export function useDeleteBudget(backup = BACKUP_ID) {
    const client = useQueryClient();
    const queryKey = queryKeys.budgets.list(backup);
    return useMutation({
        mutationFn: (id: string) => deleteBudget(backup, id),
        onSuccess: async (_, id) => {
            await client.cancelQueries({ queryKey });
            client.setQueryData<Budget[]>(queryKey, rows => rows?.filter(row => row.id !== id));
            client.removeQueries({ queryKey: queryKeys.budgets.detail(backup, id), exact: true });
            await client.invalidateQueries({ queryKey });
        },
    });
}
