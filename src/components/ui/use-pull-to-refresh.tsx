import { BACKUP_ID } from '@/config/backup';
import { queryKeys } from '@/lib/query/query-keys';
import { useTheme } from '@/theme/theme-provider';
import { useQueryClient, type UseQueryResult } from '@tanstack/react-query';
import { useRef, useState } from 'react';
import { RefreshControl } from 'react-native';

type Source = keyof typeof queryKeys | Pick<UseQueryResult, 'refetch'>;

export function usePullToRefresh(...sources: Source[]) {
    const client = useQueryClient();
    const { theme } = useTheme();
    const busy = useRef(false);
    const [refreshing, setRefreshing] = useState(false);

    async function onRefresh() {
        if (busy.current) return;
        busy.current = true;
        setRefreshing(true);
        try {
            await Promise.allSettled(sources.map(async source => {
                const options = { cancelRefetch: false };
                if (typeof source !== 'string') return source.refetch(options);
                return client.refetchQueries({
                    queryKey: queryKeys[source].list(BACKUP_ID),
                    exact: true,
                    type: 'active',
                }, options);
            }));
        } finally {
            busy.current = false;
            setRefreshing(false);
        }
    }

    return (
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh}
            tintColor={theme.primary} colors={[theme.primary]}
            progressBackgroundColor={theme.surface} />
    );
}
