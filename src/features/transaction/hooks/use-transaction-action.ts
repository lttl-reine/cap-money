import { applyTransactionChange } from '../utils/transaction-cache';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { BACKUP_ID } from '@/config/backup';
import { queryKeys } from '@/lib/query/query-keys';
import { deleteTransaction, updateTransaction } from '../services/transaction-service';
import { attachPhoto, removeOwnedPhoto } from '../services/transaction-photo';
import type { Transaction, UpdateTransactionData } from '../types/transaction.type';

type Action =
    | { type: 'edit'; changes: UpdateTransactionData }
    | { type: 'photo'; jpeg: string }
    | { type: 'delete' };

export function useTransactionAction(id: string, backup = BACKUP_ID) {
    const client = useQueryClient();
    const list = queryKeys.transactions.list(backup);
    const detail = queryKeys.transactions.detail(backup, id);
    return useMutation({
        scope: { id: JSON.stringify(detail) },
        gcTime: 0,
        mutationFn: async (action: Action) => {
            const previous = client.getQueryData<Transaction | null>(detail);
            if (action.type === 'edit') {
                await updateTransaction(backup, id, action.changes);
                return action.changes;
            }
            const changes = action.type === 'photo'
                ? await attachPhoto(backup, id, action.jpeg)
                : await deleteTransaction(backup, id).then(() => null);
            if (previous?.photoPath) {
                void removeOwnedPhoto(backup, id, previous.photoPath).catch(() =>
                    console.warn('Unable to remove previous transaction attachment'));
            }
            return changes;
        },
        onSuccess: async (changes, action) => {
            await Promise.all([list, detail].map(queryKey => client.cancelQueries({ queryKey })));
            client.setQueryData<Transaction | null>(detail, old =>
                changes && old ? { ...old, ...changes } : changes ? old : null);
            client.setQueryData<Transaction[]>(list, rows =>
                rows && applyTransactionChange(rows, id, changes));
            await Promise.all([
                client.invalidateQueries({ queryKey: list }),
                action.type !== 'photo' && client.invalidateQueries({ queryKey: queryKeys.accounts.list(backup) }),
            ]);
        },
    });
}
