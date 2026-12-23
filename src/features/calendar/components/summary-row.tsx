import { useLanguage } from '@/language';
import { IconButton } from '@/components/ui/icon-button';
import { useTheme } from '@/theme/theme-provider';
import { formatCurrency } from '@/utils/format-currency';
import { Pressable, Text, View } from 'react-native';

export type TransactionFilter = 'all' | 'income' | 'expense';

type SummaryRowProps = {
    expense?: number;
    income?: number;
    selected?: TransactionFilter;
    onSelect?: (filter: TransactionFilter) => void;
};

export const SummaryRow = ({
    expense = 0,
    income = 0,
    selected = 'all',
    onSelect,
}: SummaryRowProps) => {
    const { t } = useLanguage();
    const { theme } = useTheme();

    const handlePress = (target: 'income' | 'expense') => {
        onSelect?.(selected === target ? 'all' : target);
    };

    const isExpenseActive = selected === 'expense';
    const isIncomeActive = selected === 'income';

    return (
        <View className="flex-row items-center  my-4 gap-2">
            {/* Expense */}
            <Pressable
                onPress={() => handlePress('expense')}
                style={{
                    flex: 1,
                    minWidth: 0,
                    backgroundColor: theme.surface,
                    borderColor: isExpenseActive ? theme.danger : theme.surfaceStrong,
                    borderWidth: isExpenseActive ? 2 : 1,
                    opacity: isIncomeActive ? 0.5 : 1,
                }}
                className="flex-row items-center gap-2 rounded-2xl py-2 px-4"
            >
                <View pointerEvents="none"><IconButton name="upRight" variant="danger" size="sm" /></View>
                <View className="flex-1">
                    <Text
                        style={{ color: theme.text }}
                        numberOfLines={1} adjustsFontSizeToFit className="text-md font-bold"
                    >
                        {formatCurrency(expense)}
                    </Text>
                    <Text
                        style={{ color: theme.danger }}
                        className="text-sm font-semibold"
                    >
                        {t("Expense")}
                    </Text>
                </View>
            </Pressable>

            {/* Income */}
            <Pressable
                onPress={() => handlePress('income')}
                style={{
                    flex: 1,
                    minWidth: 0,
                    backgroundColor: theme.surface,
                    borderColor: isIncomeActive ? theme.success : theme.surfaceStrong,
                    borderWidth: isIncomeActive ? 2 : 1,
                    opacity: isExpenseActive ? 0.5 : 1,
                }}
                className="flex-row items-center gap-2 rounded-2xl py-2 px-4"
            >
                <View pointerEvents="none"><IconButton name="downLeft" variant="success" size="sm" /></View>
                <View className="flex-1">
                    <Text
                        style={{ color: theme.text }}
                        numberOfLines={1} adjustsFontSizeToFit className="text-md font-bold"
                    >
                        {formatCurrency(income)}
                    </Text>
                    <Text
                        style={{ color: theme.success }}
                        className="text-sm font-semibold"
                    >
                        {t("Income")}
                    </Text>
                </View>
            </Pressable>
        </View>
    );
};