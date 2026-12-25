import { TransactionPhoto } from '@/features/transaction/components/transaction-photo';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLanguage } from '@/language';
import { usePullToRefresh } from '@/components/ui/use-pull-to-refresh';
import { router } from 'expo-router';
import { FlatList, Pressable, Text, View } from 'react-native';
import { IconButton } from '@/components/ui/icon-button';
import { AppIcon, isValidIcon } from '@/components/ui/icons';
import { QueryState, RefreshNotice } from '@/components/ui/query-state';
import { useCategories } from '@/features/category/hooks/use-categories';
import { useTransactions } from '@/features/transaction/hooks/use-transactions';
import { useTheme } from '@/theme/theme-provider';
import { formatCurrency } from '@/utils/format-currency';
import { TransactionRow } from './components/transaction-row';
import { filterTransactions, getCategoryStatistics } from './utils/statistic-utils';

type Props = {
    type: 'INCOME' | 'EXPENSE';
    id: string;
    accountId?: string;
    range: { start: number; end: number } | null;
};

export default function StatisticDetailScreen({ id, accountId, range, type }: Props) {
    const { t } = useLanguage();
    const { theme } = useTheme();
    const insets = useSafeAreaInsets();
    const transactions = useTransactions();
    const categories = useCategories();
    const refreshControl = usePullToRefresh(transactions, categories);
    if (!transactions.data || !categories.data) {
        return <QueryState queries={[transactions, categories]} />;
    }
    const filtered = filterTransactions(transactions.data, range, accountId);
    const group = getCategoryStatistics(filtered, categories.data, type).find(item => item.id === id);
    const rows = [...(group?.transactions ?? [])].sort((a, b) => b.date - a.date);
    const photos = rows.filter(item => item.photoPath);
    const icon = group?.icon && isValidIcon(group.icon) ? group.icon : 'wallet';
    const open = (transactionId: string) =>
        router.push({ pathname: '/transaction/detail/[id]', params: { id: transactionId } });

    return (
        <>
            <RefreshNotice queries={[transactions, categories]} />
            <FlatList alwaysBounceVertical refreshControl={refreshControl}
                style={{ backgroundColor: theme.background }}
                contentContainerClassName="px-4 pt-12"
                contentContainerStyle={{ paddingBottom: 32 + insets.bottom }}
                data={rows}
                keyExtractor={item => item.id}
                ListHeaderComponent={
                    <View>
                        <IconButton name="chevLeft" size="sm" variant="outline" onPress={() => router.back()} />
                        {group && <>
                            <View className="items-center gap-3 py-6">
                                <AppIcon name={icon} size={36} color={group.colorHex} />
                                <Text className="text-xl font-bold" style={{ color: theme.text }}>{group.name}</Text>
                                <Text className="text-3xl font-bold" style={{ color: type === 'INCOME' ? theme.success : theme.danger }}>
                                    {formatCurrency(group.amount)}
                                </Text>
                                <Text style={{ color: theme.textMuted }}>{group.percentage}{t("% of")} {t(type === 'INCOME' ? 'income' : 'expenses')}</Text>
                            </View>
                            {photos.length > 0 && <>
                                <Text className="font-bold" style={{ color: theme.text }}>{t("Photos")}</Text>
                                <FlatList horizontal className="my-4" data={photos} keyExtractor={item => item.id}
                                    renderItem={({ item }) => (
                                        <Pressable className="mr-3 h-32 w-32 rounded-xl overflow-hidden items-center justify-center"
                                            onPress={() => open(item.id)}>
                                            <TransactionPhoto transaction={item} style={{ width: '100%', height: '100%' }}
                                                fallback={<AppIcon name="camera" color={theme.textMuted} />} />
                                        </Pressable>
                                    )} />
                            </>}
                            <Text className="font-bold" style={{ color: theme.text }}>{t("All transactions (")}{rows.length})</Text>
                        </>}
                    </View>
                }
                ListEmptyComponent={<Text className="mt-6" style={{ color: theme.text }}>{t("No transactions")}</Text>}
                renderItem={({ item }) => (
                    <Pressable onPress={() => open(item.id)}>
                        <TransactionRow income={type === 'INCOME'} name={item.note || group?.name || item.category} icon={icon}
                            image={!!item.photoPath} amount={item.amount}
                            date={new Date(item.date).toLocaleDateString('en-GB')} />
                    </Pressable>
                )}
            />
        </>
    );
}
