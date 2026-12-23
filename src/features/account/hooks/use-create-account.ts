import { useMutation, useQueryClient } from '@tanstack/react-query';
import { BACKUP_ID } from '@/config/backup';
import { queryKeys } from '@/lib/query/query-keys';
import { createAccount } from '../services/account-service';
import type { CreateAccountData } from '../types/account.type';

export function useCreateAccount(backupId = BACKUP_ID) {
    const client = useQueryClient();
    return useMutation({
        scope: { id: 'accounts-' + backupId },
        mutationFn: (data: CreateAccountData) => createAccount(backupId, data),
        onSuccess: () => client.invalidateQueries({ queryKey: queryKeys.accounts.list(backupId) }),
    });
}
