import { Badge } from '@/components/ui/badge';
import { AppIcon } from '@/components/ui/icons';
import { BACKUP_ID } from '@/config/backup';
import { useCategoryStyles } from '@/features/category/hooks/use-category-styles';
import { getTransactions } from '@/features/transaction/services/transaction-service';
import { Transaction } from '@/features/transaction/types/transaction.type';
import { useTheme } from '@/theme/theme-provider';
import { hexToAlpha } from '@/utils/color';
import { formatCurrency } from '@/utils/format-currency';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, ScrollView, Text, useWindowDimensions, View } from 'react-native';

const DailyTransactionScreen = () => {
    const { theme } = useTheme();
    const { date } = useLocalSearchParams<{ date: string }>();

    const { width } = useWindowDimensions();
    const numColumns = width >= 600 ? 4 : width >= 400 ? 3 : 2;

    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadTransactions = async () => {
            try {
                const data = await getTransactions(BACKUP_ID);
                setTransactions(data);
            } catch (error) {
                console.error('Failed to load transactions:', error);
            } finally {
                setLoading(false);
            }
        };

        loadTransactions();
    }, []);


    const dailyTransactions = useMemo(() => {
        if (!date) return [];

        return transactions.filter(transaction => {
            const transactionDate = new Date(transaction.date);

            const dateKey = [
                transactionDate.getFullYear(),
                String(transactionDate.getMonth() + 1).padStart(2, '0'),
                String(transactionDate.getDate()).padStart(2, '0'),
            ].join('-');

            return dateKey === date;
        });
    }, [transactions, date]);

    const categoryIds = useMemo(
        () => [
            ...new Set(
                dailyTransactions
                    .map(item => item.customCategoryId)
                    .filter((id): id is string => Boolean(id)),
            ),
        ],
        [dailyTransactions],
    );

    const categoryStyles = useCategoryStyles(categoryIds);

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
        <ScrollView
            className="flex-1 pt-12"
            style={{ backgroundColor: theme.background }}
        >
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

            {loading ? (
                <ActivityIndicator />
            ) : dailyTransactions.length === 0 ? (
                <View className="items-center p-8">
                    <Text style={{ color: theme.textMuted }}>
                        Không có giao dịch trong ngày này
                    </Text>
                </View>
            ) : (
                <FlatList
                    data={dailyTransactions}
                    keyExtractor={item => item.id}
                    numColumns={numColumns}
                    key={numColumns}
                    contentContainerStyle={{ paddingHorizontal: 16 }}
                    columnWrapperStyle={{ gap: 12 }}
                    renderItem={({ item }) => {
                        const style = item.customCategoryId
                            ? categoryStyles[item.customCategoryId]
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
            )}
        </ScrollView>
    );
};

export default DailyTransactionScreen;