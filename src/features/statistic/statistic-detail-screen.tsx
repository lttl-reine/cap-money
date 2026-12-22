import { router } from 'expo-router';
import { FlatList, Image, Pressable, ScrollView, Text, View } from 'react-native';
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
    id: string;
    accountId?: string;
    range: { start: number; end: number } | null;
};

export default function StatisticDetailScreen({ id, accountId, range }: Props) {
    const { theme } = useTheme();
    const transactions = useTransactions();
    const categories = useCategories();
    if (!transactions.data || !categories.data) {
        return <QueryState queries={[transactions, categories]} />;
    }
    const filtered = filterTransactions(transactions.data, range, accountId);
    const group = getCategoryStatistics(filtered, categories.data).find(item => item.id === id);
    const rows = [...(group?.transactions ?? [])].sort((a, b) => b.date - a.date);
    const photos = rows.filter(item => item.photoPath);
    const icon = group?.icon && isValidIcon(group.icon) ? group.icon : 'wallet';
    const open = (transactionId: string) =>
        router.push({ pathname: '/transaction/detail/[id]', params: { id: transactionId } });

    return (
        <>
            <RefreshNotice queries={[transactions, categories]} />
            <FlatList
                style={{ backgroundColor: theme.background }}
                contentContainerClassName="px-4 pb-8 pt-12"
                data={rows}
                keyExtractor={item => item.id}
                ListHeaderComponent={
                    <View>
                        <IconButton name="chevLeft" size="sm" variant="outline" onPress={() => router.back()} />
                        {group && <>
                            <View className="items-center gap-3 py-6">
                                <AppIcon name={icon} size={36} color={group.colorHex} />
                                <Text className="text-xl font-bold" style={{ color: theme.text }}>{group.name}</Text>
                                <Text className="text-3xl font-bold" style={{ color: theme.danger }}>
                                    {formatCurrency(group.amount)}
                                </Text>
                                <Text style={{ color: theme.textMuted }}>{group.percentage}% of expenses</Text>
                            </View>
                            {photos.length > 0 && <>
                                <Text className="font-bold" style={{ color: theme.text }}>Photos</Text>
                                <ScrollView horizontal className="my-4">
                                    {photos.map(item => (
                                        <Pressable key={item.id} onPress={() => open(item.id)}>
                                            <Image className="mr-3 h-32 w-32 rounded-xl" source={{ uri: item.photoPath! }} />
                                        </Pressable>
                                    ))}
                                </ScrollView>
                            </>}
                            <Text className="font-bold" style={{ color: theme.text }}>All transactions ({rows.length})</Text>
                        </>}
                    </View>
                }
                ListEmptyComponent={<Text className="mt-6" style={{ color: theme.text }}>Không có giao dịch</Text>}
                renderItem={({ item }) => (
                    <Pressable onPress={() => open(item.id)}>
                        <TransactionRow name={item.note || group?.name || item.category} icon={icon}
                            image={!!item.photoPath} amount={item.amount}
                            date={new Date(item.date).toLocaleDateString('en-GB')} />
                    </Pressable>
                )}
            />
        </>
    );
}
