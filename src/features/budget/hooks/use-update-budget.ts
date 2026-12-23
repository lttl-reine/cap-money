import { useMutation, useQueryClient } from '@tanstack/react-query';
import { BACKUP_ID } from '@/config/backup';
import { queryKeys } from '@/lib/query/query-keys';
import { updateBudget } from '../services/budget-service';
import type { Budget, UpdateBudgetData } from '../types/budget.type';

export function useUpdateBudget(backup = BACKUP_ID) {
    const client = useQueryClient();
    const queryKey = queryKeys.budgets.list(backup);
    return useMutation({
        mutationFn: ({ id, changes }: { id: string; changes: UpdateBudgetData }) =>
            updateBudget(backup, id, changes),
        onSuccess: async (_, { id, changes }) => {
            await client.cancelQueries({ queryKey });
            client.setQueryData<Budget[]>(queryKey, rows =>
                rows?.map(row => row.id === id ? { ...row, ...changes } : row));
            await client.invalidateQueries({ queryKey });
        },
    });
}
