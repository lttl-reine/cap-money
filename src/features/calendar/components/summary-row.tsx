import { IconButton } from '@/components/ui/icon-button';
import { useTheme } from '@/theme/theme-provider';
import { formatCurrency } from '@/utils/format-currency';
import { Pressable, Text, View } from 'react-native';

export type TransactionFilter = 'all' | 'income' | 'expense';

const CARD_WIDTH = 160;
const CARD_HEIGHT = 52;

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
                    width: CARD_WIDTH,
                    height: CARD_HEIGHT,
                    backgroundColor: theme.surface,
                    borderColor: isExpenseActive ? theme.danger : theme.surfaceStrong,
                    borderWidth: isExpenseActive ? 2 : 1,
                    opacity: isIncomeActive ? 0.5 : 1,
                }}
                className="flex-row items-center gap-2 rounded-2xl py-2 px-4"
            >
                <IconButton name="upRight" variant="danger" size="sm" />
                <View>
                    <Text
                        style={{ color: theme.text }}
                        className="text-md font-bold"
                    >
                        {formatCurrency(expense)}
                    </Text>
                    <Text
                        style={{ color: theme.danger }}
                        className="text-sm font-semibold"
                    >
                        Expense
                    </Text>
                </View>
            </Pressable>

            {/* Income */}
            <Pressable
                onPress={() => handlePress('income')}
                style={{
                    width: CARD_WIDTH,
                    height: CARD_HEIGHT,
                    backgroundColor: theme.surface,
                    borderColor: isIncomeActive ? theme.success : theme.surfaceStrong,
                    borderWidth: isIncomeActive ? 2 : 1,
                    opacity: isExpenseActive ? 0.5 : 1,
                }}
                className="flex-row items-center gap-2 rounded-2xl py-2 px-6"
            >
                <IconButton name="downLeft" variant="success" size="sm" />
                <View>
                    <Text
                        style={{ color: theme.text }}
                        className="text-md font-bold"
                    >
                        {formatCurrency(income)}
                    </Text>
                    <Text
                        style={{ color: theme.success }}
                        className="text-sm font-semibold"
                    >
                        Income
                    </Text>
                </View>
            </Pressable>

            {/* setting button */}
            <View style={{ marginLeft: 'auto' }}>
                <IconButton name="slidersHorizontal" size="sm" />
            </View>
        </View>
    );
};