import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLanguage } from '@/language';
import { usePullToRefresh } from '@/components/ui/use-pull-to-refresh';
import { InvalidRoute } from '@/components/ui/invalid-route';
import { isDocumentId, isLocalDay } from '@/utils/route-params';
import { QueryState, RefreshNotice } from '@/components/ui/query-state';
import { useTransactions } from '@/features/transaction/hooks/use-transactions';
import { useCategories } from '@/features/category/hooks/use-categories';
import { getDateKey } from '@/features/calendar/utils/calendar';
import { Badge } from '@/components/ui/badge';
import { AppIcon } from '@/components/ui/icons';
import { useCategoryStyles } from '@/features/category/hooks/use-category-styles';
import { useTheme } from '@/theme/theme-provider';
import { hexToAlpha } from '@/utils/color';
import { formatCurrency } from '@/utils/format-currency';
import { router, useLocalSearchParams } from 'expo-router';
import { useMemo } from 'react';
import { FlatList, Pressable, Text, useWindowDimensions, View } from 'react-native';

const DailyTransactionScreen = () => {
    const { date, accountId, filter = 'all' } = useLocalSearchParams();
    if (!isLocalDay(date) || (accountId !== undefined && !isDocumentId(accountId)) ||
        (filter !== 'all' && filter !== 'income' && filter !== 'expense')) return <InvalidRoute />;
    return <DailyList date={date} accountId={accountId} filter={filter} />;
};

function DailyList({ date, accountId, filter }: { date: string; accountId?: string; filter: string }) {
    const { t } = useLanguage();
    const { theme } = useTheme();
    const insets = useSafeAreaInsets();

    const { width } = useWindowDimensions();
    const numColumns = width >= 600 ? 4 : width >= 400 ? 3 : 2;

    const transactions = useTransactions();
    const categories = useCategories();
    const categoryStyles = useCategoryStyles(categories.data);
    const dailyTransactions = useMemo(
        () => transactions.data?.filter(item =>
            getDateKey(item.date) === date &&
            (!accountId || item.accountId === accountId) &&
            (filter === 'all' || item.type === filter.toUpperCase())) ?? [],
        [transactions.data, date, accountId, filter],
    );
    const refreshControl = usePullToRefresh(transactions, categories);
    if (!transactions.data || !categories.data) {
        return <QueryState queries={[transactions, categories]} />;
    }

    const totalIncome = dailyTransactions.reduce(
        (sum, item) => item.type === 'INCOME' ? sum + item.amount : sum,
        0,
    );

    const totalExpense = dailyTransactions.reduce(
        (sum, item) => item.type === 'EXPENSE' ? sum + item.amount : sum,
        0,
    );

    const handleTransactionPress = (transactionId: string) => {
        router.push({
            pathname: '/transaction/detail/[id]',
            params: { id: transactionId },
        });
    };

    return (
        <FlatList alwaysBounceVertical refreshControl={refreshControl}
            className="flex-1 pt-12"
            contentContainerStyle={{ paddingBottom: 16 + insets.bottom }}
            style={{ backgroundColor: theme.background }}
            data={dailyTransactions}
            keyExtractor={item => item.id}
            numColumns={numColumns}
            key={numColumns}
            columnWrapperStyle={{ gap: 12, paddingHorizontal: 16 }}
            ListHeaderComponent={
                <>
                    <RefreshNotice queries={[transactions, categories]} />
                    <View className="flex-row items-center p-4 gap-3">
                        <Pressable onPress={() => router.back()}>
                            <AppIcon name="x" />
                        </Pressable>

                        <Text
                            className="flex-1 text-lg font-semibold text-center"
                            style={{ color: theme.text }}
                        >
                            {date}
                        </Text>
                    </View>

                    <View className="flex-row p-4 gap-6 justify-center">
                        <View className="flex-row gap-2 items-center">
                            <AppIcon name="upRight" color={theme.danger} />
                            <Text style={{ color: theme.danger, fontWeight: 'bold' }}>
                                {formatCurrency(totalExpense)}
                            </Text>
                        </View>
                        <View className="flex-row gap-2">
                            <AppIcon name="downLeft" color={theme.success} />
                            <Text style={{ color: theme.success, fontWeight: 'bold' }}>
                                {formatCurrency(totalIncome)}
                            </Text>
                        </View>
                    </View>
                </>
            }
            ListEmptyComponent={
                <View className="items-center p-8">
                    <Text style={{ color: theme.textMuted }}>
                        {t("No transactions on this day")}
                    </Text>
                </View>
            }
            renderItem={({ item }) => {
                const style = item.customCategoryId
                    ? categoryStyles.get(item.customCategoryId) ?? { icon: 'wallet' as const, color: '#64748B' }
                    : undefined;

                return (
                        <Pressable
                        onPress={() => handleTransactionPress(item.id)}
                        className="flex-1 aspect-square items-center justify-between p-2 mb-3 rounded-xl"
                        style={{ backgroundColor: hexToAlpha(style?.color, "66") }}
                        >
                        <Badge label={item.category} tone="faded" />

                        <AppIcon
                            name={style?.icon ?? 'wallet'}
                            color={theme.textMuted}
                            size={32}
                        />

                        <Text
                            style={{
                                color: theme.text
                            }}
                            className='font-bold text-left w-full'
                        >
                            {item.type === 'INCOME' ? '+' : '-'}
                            {formatCurrency(item.amount)}
                        </Text>
                        </Pressable>
                    );
                }}
        />
    );
}

export default DailyTransactionScreen;
