import { BACKUP_ID } from '@/config/backup';
import { queryKeys } from '@/lib/query/query-keys';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteAccount } from '../services/account-service';

export function useDeleteAccount(backupId = BACKUP_ID) {
    const client = useQueryClient();
    return useMutation({
        mutationFn: (data: string) => deleteAccount(backupId, data),
        scope: { id: 'accounts-' + backupId },
        onSuccess: () => client.invalidateQueries({ queryKey: queryKeys.accounts.list(backupId) }),
    });
}
