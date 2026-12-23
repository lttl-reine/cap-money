import { useLanguage } from '@/language';
import { usePullToRefresh } from '@/components/ui/use-pull-to-refresh';
import { useQuery } from '@tanstack/react-query';
import { FlatList, Text, View } from 'react-native';
import { QueryState, RefreshNotice } from '@/components/ui/query-state';
import { BACKUP_ID } from '@/config/backup';
import { queryKeys } from '@/lib/query/query-keys';
import { useTheme } from '@/theme/theme-provider';
import { formatCurrency } from '@/utils/format-currency';
import { formatCreatedAt } from '@/utils/format-date';
import { useAccounts } from './hooks/use-accounts';
import { getTransfers } from './services/transfer-service';

export default function TransferHistoryScreen() {
    const { t, locale } = useLanguage();
    const { theme } = useTheme();
    const accounts = useAccounts();
    const transfers = useQuery({
        queryKey: queryKeys.transfers.list(BACKUP_ID),
        queryFn: () => getTransfers(BACKUP_ID),
    });
    const refreshControl = usePullToRefresh(accounts, transfers);
    if (!accounts.data || !transfers.data) return <QueryState queries={[accounts, transfers]} />;
    const names = new Map(accounts.data.map(account => [account.id, account.name]));
    return (
        <FlatList alwaysBounceVertical refreshControl={refreshControl} contentContainerClassName="px-4 pb-8" data={transfers.data} keyExtractor={item => item.id}
            ListHeaderComponent={<RefreshNotice queries={[accounts, transfers]} />}
            ListEmptyComponent={<Text className="text-center py-8" style={{ color: theme.textMuted }}>{t("No transfers yet")}</Text>}
            renderItem={({ item }) => (
                <View className="rounded-2xl p-4 gap-2 mb-3" style={{ backgroundColor: theme.surface }}>
                    <Text className="font-semibold" style={{ color: theme.text }}>
                        {names.get(item.fromAccountId) ?? t("Unknown account")} → {names.get(item.toAccountId) ?? t("Unknown account")}
                    </Text>
                    <Text style={{ color: theme.primary }}>{formatCurrency(item.amount)}</Text>
                    {!!item.note && <Text style={{ color: theme.text }}>{item.note}</Text>}
                    <Text style={{ color: theme.textMuted }}>{formatCreatedAt(item.date, locale)}</Text>
                </View>
            )} />
    );
}
