import { useMutation, useQueryClient } from '@tanstack/react-query';
import { BACKUP_ID } from '@/config/backup';
import { queryKeys } from '@/lib/query/query-keys';
import { updateAccount } from '../services/account-service';
import type { Account, UpdateAccountData } from '../types/account.type';

export function useUpdateAccount(id: string, backupId = BACKUP_ID) {
    const client = useQueryClient();
    const key = queryKeys.accounts.list(backupId);
    return useMutation({
        scope: { id: 'accounts-' + backupId },
        mutationFn: (changes: UpdateAccountData) => updateAccount(backupId, id, changes),
        onSuccess: async (_, changes) => {
            await client.cancelQueries({ queryKey: key });
            client.setQueryData<Account[]>(key, accounts => accounts?.map(account => {
                if (account.id === id) return { ...account, ...changes };
                return changes.isDefault ? { ...account, isDefault: false } : account;
            }));
            await client.invalidateQueries({ queryKey: key });
        },
    });
}
