import { BACKUP_ID } from '@/config/backup';
import { queryKeys } from '@/lib/query/query-keys';
import { useQuery } from '@tanstack/react-query';
import { getTransactions } from '../services/transaction-service';

export function useTransactions(backupId = BACKUP_ID) {
    return useQuery({
        queryKey: queryKeys.transactions.list(backupId),
        queryFn: () => getTransactions(backupId),
    });
}
