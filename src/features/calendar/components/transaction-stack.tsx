import { useState } from 'react';
import { transactionPreview } from '../utils/transaction-preview';
import { Image, Text, View } from 'react-native';

import { AppIcon } from '@/components/ui/icons';
import { Category } from '@/features/category/types/category.type';
import { getCategoryByName } from '@/features/category/utils/category.utils';
import { Transaction } from '@/features/transaction/types/transaction.type';
import { useTheme } from '@/theme/theme-provider';
import { hexToAlpha } from '@/utils/color';


type TransactionStackProps = {
    transactions: Transaction[];
    categories: Category[];
};

export function TransactionStack({
    transactions,
    categories,
}: TransactionStackProps) {
    const { theme } = useTheme();

    const [failedPhotos, setFailedPhotos] = useState<Record<string, string>>({});
    const latestTransactions = transactionPreview(transactions);

    if (latestTransactions.length === 0) return null;

    return (
        <View className="relative w-full h-full">
            {latestTransactions.map((transaction, index) => {
                const category = getCategoryByName(
                    categories,
                    transaction.customCategoryId ?? "food",
                );

                const isFirst = index === 0;
                const isSingle = latestTransactions.length === 1;

                return (
                    <View
                        key={transaction.id}
                        className="absolute inset-0 rounded-lg items-center justify-center overflow-hidden"
                        style={{
                            left: isSingle ? 3.5 : isFirst ? 0 : 7,
                            top: isSingle ? 3.5 : isFirst ? 0 : 7,
                            right: isSingle ? 3.5 : isFirst ? 7 : 0,
                            bottom: isSingle ? 3.5 : isFirst ? 7 : 0,
                            zIndex: isFirst ? 2 : 1,
                            backgroundColor: hexToAlpha(category.colorHex, isFirst ? '90' : '70'),
                        }}
                    >
                        {transaction.photoPath && failedPhotos[transaction.id] !== transaction.photoPath ? (
                            <Image
                                source={{ uri: transaction.photoPath }}
                                className="w-full h-full"
                                resizeMode="cover"
                                onError={() => setFailedPhotos(previous => ({
                                    ...previous, [transaction.id]: transaction.photoPath ?? '',
                                }))}
                            />
                        ) : (
                            <AppIcon
                                name={category.icon}
                                size={16}
                                color={category.colorHex}
                            />
                        )}
                    </View>
                );
            })}

            {transactions.length > 2 && (
                <View
                    className="absolute min-w-5 h-5 px-1 rounded-full items-center justify-center"
                    style={{
                        right: -8,
                        bottom: -8,
                        backgroundColor: theme.borderFocus,
                        zIndex: 3,
                        elevation: 3,
                    }}
                >
                    <Text className="text-[10px] font-bold text-white">
                        +{transactions.length - 2}
                    </Text>
                </View>
            )}
        </View>
    );
}