import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Text, useWindowDimensions, View } from 'react-native';

import { Badge } from '@/components/ui/badge';
import { IconButton } from '@/components/ui/icon-button';
import { AppIcon } from '@/components/ui/icons';
import { BACKUP_ID } from '@/config/backup';
import { getAccountStyle } from '@/features/account/services/account-service';
import { AccountStyle } from '@/features/account/types/account.type';
import { getCategoryStyle } from '@/features/category/services/category-service';
import { CategoryStyle } from '@/features/category/types/category.type';
import { getTransactionById } from '@/features/transaction/services/transaction-service';
import { Transaction } from '@/features/transaction/types/transaction.type';
import { useTheme } from '@/theme/theme-provider';
import { hexToAlpha } from '@/utils/color';
import { formatCurrency } from '@/utils/format-currency';
import { formatCreatedAt } from '@/utils/format-date';

const TransactionDetailScreen = () => {
    const { theme } = useTheme();
    const { id } = useLocalSearchParams<{ id: string }>();

    const [transaction, setTransaction] = useState<Transaction | null>(null);
    const [loading, setLoading] = useState(true);

    const { height } = useWindowDimensions();

    const cardSize = height * 0.45;

    const [accountStyle, setAccountStyle] = useState<AccountStyle | null>(null);
    const [categoryStyle, setCategoryStyle] = useState<CategoryStyle | null>(null);

    useEffect(() => {
        const loadTransactionDetail = async () => {
            if (!id) return;

            try {
                const data = await getTransactionById(BACKUP_ID, id);

                if (!data) {
                    setTransaction(null);
                    return;
                }

                setTransaction(data);

                const [account, category] = await Promise.all([
                    getAccountStyle(BACKUP_ID, data.accountId),
                    data.customCategoryId
                        ? getCategoryStyle(data.customCategoryId)
                        : Promise.resolve(null),
                ]);

                setAccountStyle(account);
                setCategoryStyle(category);
            } catch (error) {
                console.error('Failed to load transaction detail:', error);
            } finally {
                setLoading(false);
            }
        };

        loadTransactionDetail();
    }, [id]);

    if (loading) {
        return <ActivityIndicator />;
    }

    if (!transaction) {
        return (
            <View>
                <Text>Không tìm thấy giao dịch</Text>
            </View>
        );
    }

    return (
        <View
            className="flex-1 pt-12"
            style={{ backgroundColor: theme.background }}
        >
            <IconButton
                className='self-end'
                name='x' onPress={() => router.back()} />
            {/* Create at */}
            <View
                style={{
                    backgroundColor: theme.surface
                }}
                className='flex-row justify-center items-center p-2 rounded-3xl self-center gap-2 my-4'>
                <AppIcon name="calendar" color={theme.textMuted} />
                <Text style={{ color: theme.textMuted }}>
                    {formatCreatedAt(transaction.createdAt)}
                </Text>
            </View>

            <View
                className="self-center rounded-[32px] overflow-hidden m-4"
                style={{
                    width: cardSize,
                    backgroundColor: hexToAlpha(categoryStyle?.color)
                }}
            >
                <View className='flex-row self-center gap-6 my-4'>
                    <Badge label={transaction.category} tone='success' leftIcon={categoryStyle?.icon} />
                    <Badge label={accountStyle?.name || 'bank'} tone='success' leftIcon={accountStyle?.icon} />
                </View>

                {/* Phần trên: icon + tên category, chiếm hết chỗ còn lại */}
                <View
                    className="items-center justify-center pt-8 pb-4"
                >
                    <AppIcon
                        name={
                            categoryStyle?.icon || 'wallet'
                        }
                        size={64}
                        color={categoryStyle?.color}
                    />
                </View>
                <View
                    style={{
                        backgroundColor: theme.dangerSoft
                    }}
                    className='w-fit py-2 rounded-3cl'>
                    <Text
                        style={{
                            color: theme.text
                        }}
                        className='text-2xl font-bold text-center '
                    >
                        {transaction.type === 'INCOME' ? '+  ' : '-  '}
                        {formatCurrency(transaction.amount)}
                    </Text>
                </View>

            </View>
        </View>
    );
};

export default TransactionDetailScreen;