import { removeOwnedPhoto, uploadDraftPhoto } from '../services/transaction-photo';
import { useRef } from 'react';
import { BACKUP_ID } from '@/config/backup';
import { queryKeys } from '@/lib/query/query-keys';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createTransaction, newTransactionId, transactionExistsOnServer } from '../services/transaction-service';
import type { CreateTransactionData } from '../types/transaction.type';

export function useCreateTransaction(backupId = BACKUP_ID) {
    const client = useQueryClient();
    const recordId = useRef<string | null>(null);
    const uploaded = useRef<string | null>(null);
    return useMutation({
        scope: { id: 'accounts-' + backupId },
        mutationFn: async ({ values, uri }: { values: CreateTransactionData; uri: string | null }) => {
            recordId.current ??= newTransactionId(backupId);
            const id = recordId.current;
            // Reuse the same object path if the Firestore commit needs to be retried.
            if (uri) uploaded.current ??= await uploadDraftPhoto(backupId, id, uri);
            try {
                return await createTransaction(backupId, { ...values, photoPath: uploaded.current }, id);
            } catch (error) {
                // Never delete a photo if the server may have committed its transaction.
                if (uploaded.current && await transactionExistsOnServer(backupId, id).catch(() => true) === false) {
                    await removeOwnedPhoto(backupId, id, uploaded.current).catch(() => undefined);
                    uploaded.current = null;
                }
                throw error;
            }
        },
        onSuccess: () => Promise.all([
            client.invalidateQueries({ queryKey: queryKeys.transactions.list(backupId) }),
            client.invalidateQueries({ queryKey: queryKeys.accounts.list(backupId) }),
        ]),
    });
}
