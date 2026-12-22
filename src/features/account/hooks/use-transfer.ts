import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRef } from 'react';
import { BACKUP_ID } from '@/config/backup';
import { queryKeys } from '@/lib/query/query-keys';
import { newTransferId, recordTransfer } from '../services/transfer-service';
import type { Transfer } from '../utils/transfer';

export function useTransfer(backup = BACKUP_ID) {
    const client = useQueryClient();
    const recordId = useRef<string | null>(null);
    return useMutation({
        scope: { id: 'accounts-' + backup },
        networkMode: 'always',
        mutationFn: (data: Transfer) => {
            recordId.current ??= newTransferId(backup);
            return recordTransfer(backup, recordId.current, data);
        },
        onSuccess: () => Promise.all([
            client.invalidateQueries({ queryKey: queryKeys.accounts.list(backup) }),
            client.invalidateQueries({ queryKey: queryKeys.transfers.list(backup) }),
        ]),
    });
}
