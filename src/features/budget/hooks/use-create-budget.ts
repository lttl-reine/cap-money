import { useMutation, useQueryClient } from '@tanstack/react-query';
import { BACKUP_ID } from '@/config/backup';
import { queryKeys } from '@/lib/query/query-keys';
import { createBudget } from '../services/budget-service';
import type { CreateBudgetData } from '../types/budget.type';

export function useCreateBudget(backup = BACKUP_ID) {
    const client = useQueryClient();
    return useMutation({
        mutationFn: (data: CreateBudgetData) => createBudget(backup, data),
        onSuccess: () => client.invalidateQueries({ queryKey: queryKeys.budgets.list(backup) }),
    });
}
