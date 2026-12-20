
import { Category } from '@/features/category/types/category.type';
import { Transaction } from '@/features/transaction/types/transaction.type';
import { useTheme } from '@/theme/theme-provider';
import { memo } from 'react';
import {
    Pressable,
    Text,
    View
} from 'react-native';
import { TransactionStack } from './transaction-stack';

type CalendarDayMode = 'amount' | 'transactions';

type CalendarDayProps = {
    date: Date;
    isCurrentMonth: boolean;
    isToday: boolean;
    isSelected: boolean;

    mode?: CalendarDayMode;

    expense?: number;
    income?: number;

    transactions?: Transaction[];
    categories?: Category[];

    onPress: (date: Date) => void;
};

const formatAmount = (amount: number): string => {
    if (amount >= 1_000_000) {
        return `${(amount / 1_000_000).toFixed(1)}M`;
    }

    if (amount >= 1_000) {
        return `${Math.round(amount / 1_000)}K`;
    }

    return amount.toString();
};



export const CalendarDay = memo(function CalendarDay({
    date,
    isCurrentMonth,
    isToday,
    isSelected,
    mode = 'amount',
    expense = 0,
    income = 0,
    transactions = [],
    categories = [],
    onPress,
}: CalendarDayProps) {
    const { theme } = useTheme();

    const textColor = isSelected
        ? theme.text
        : isToday
            ? theme.primary
            : theme.textMuted;

    const renderAmount = () => (
        (expense > 0 || income > 0) && (
            <View className="items-center">
                {expense > 0 && (
                    <Text
                        numberOfLines={1}
                        adjustsFontSizeToFit
                        style={{ color: theme.danger }}
                        className="text-[10px] font-semibold"
                    >
                        -{formatAmount(expense)}
                    </Text>
                )}

                {income > 0 && (
                    <Text
                        numberOfLines={1}
                        adjustsFontSizeToFit
                        style={{ color: theme.success }}
                        className="text-[10px] font-semibold"
                    >
                        +{formatAmount(income)}
                    </Text>
                )}
            </View>
        )
    );

    const renderTransactions = () => {
        return (
            <TransactionStack
                transactions={transactions}
                categories={categories}
            />
        );
    };

    const hasTransactions = mode === 'transactions' && transactions.length > 0;

    return (
        <Pressable
            disabled={!isCurrentMonth}
            onPress={() => onPress(date)}
            accessibilityRole="button"
            accessibilityState={{ selected: isSelected }}
            className={`flex-1 items-center py-2 ${isCurrentMonth ? '' : 'opacity-0'
                }`}
        >
            <View
                style={{
                    backgroundColor: hasTransactions
                        ? 'transparent'
                        : isSelected
                            ? theme.primarySoft
                            : theme.muted,
                    borderColor: isSelected ? theme.primary : 'transparent',
                }}
                className={`aspect-square items-center justify-center rounded-xl border ${mode === 'transactions' ? 'w-[88%]' : 'w-[75%] p-1'
                    }`}
            >
                {mode === 'amount'
                    ? renderAmount()
                    : renderTransactions()}
            </View>

            <Text
                style={{ color: textColor }}
                className="mt-1 text-sm"
            >
                {date.getDate()}
            </Text>

            <View
                style={{
                    backgroundColor: isToday
                        ? theme.primary
                        : 'transparent',
                }}
                className="mt-1 h-1.5 w-1.5 rounded-full"
            />
        </Pressable>
    );
});
