import { BACKUP_ID } from '@/config/backup';
import { queryKeys } from '@/lib/query/query-keys';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateAccountOrder } from '../services/account-service';
import type { Account } from '../types/account.type';

export function useReorderAccounts(backupId = BACKUP_ID) {
    const client = useQueryClient();
    return useMutation({
        mutationFn: (data: Account[]) => updateAccountOrder(backupId, data),
        scope: { id: 'accounts-' + backupId },
        onSuccess: () => client.invalidateQueries({ queryKey: queryKeys.accounts.list(backupId) }),
    });
}
