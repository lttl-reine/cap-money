import { useQuery } from '@tanstack/react-query';
import { BACKUP_ID } from '@/config/backup';
import { queryKeys } from '@/lib/query/query-keys';
import { auth } from '@/services/firebase/config';
import { signPhoto } from '../services/transaction-photo';
import { photoPrefix } from '../utils/photo-path';

export function useTransactionPhoto(id: string, path?: string | null) {
    const uid = auth.currentUser?.uid;
    const object = path?.startsWith(photoPrefix) ? path : null;
    const query = useQuery({
        queryKey: [...queryKeys.transactionPhotos.detail(BACKUP_ID, id), uid, object],
        enabled: !!uid && !!object,
        queryFn: () => object ? signPhoto(BACKUP_ID, id, object) : null,
        staleTime: 45 * 60_000,
        refetchInterval: 50 * 60_000,
        retry: 1,
    });
    return {
        uri: object ? query.data : path,
        loading: !!object && query.isPending,
    };
}
