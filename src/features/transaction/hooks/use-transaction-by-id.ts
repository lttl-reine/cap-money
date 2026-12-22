import { BACKUP_ID } from '@/config/backup';
import { queryKeys } from '@/lib/query/query-keys';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { getTransactionById } from '../services/transaction-service';
import type { Transaction } from '../types/transaction.type';

export function useTransactionById(id: string, backup = BACKUP_ID) {
    const client = useQueryClient();
    const list = queryKeys.transactions.list(backup);
    return useQuery({
        queryKey: queryKeys.transactions.detail(backup, id),
        queryFn: () => getTransactionById(backup, id),
        enabled: Boolean(id),
        initialData: () => client.getQueryData<Transaction[]>(list)?.find(item => item.id === id),
        initialDataUpdatedAt: () => client.getQueryState(list)?.dataUpdatedAt,
    });
}
