import { BACKUP_ID } from '@/config/backup';
import { queryKeys } from '@/lib/query/query-keys';
import { useQuery } from '@tanstack/react-query';
import { getAccounts } from '../services/account-service';

export function useAccounts(backupId = BACKUP_ID) {
    return useQuery({
        queryKey: queryKeys.accounts.list(backupId),
        queryFn: () => getAccounts(backupId),
    });
}
