import { BACKUP_ID } from '@/config/backup';
import { queryKeys } from '@/lib/query/query-keys';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createTransaction } from '../services/transaction-service';
import type { CreateTransactionData } from '../types/transaction.type';

export function useCreateTransaction(backupId = BACKUP_ID) {
    const client = useQueryClient();
    return useMutation({
        mutationFn: (data: CreateTransactionData) => createTransaction(backupId, data),
        onSuccess: () => client.invalidateQueries({ queryKey: queryKeys.transactions.list(backupId) }),
    });
}
