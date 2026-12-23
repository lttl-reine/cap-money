import { useLanguage } from '@/language';
import { AppIcon } from '@/components/ui/icons'
import { MonthNavigator } from '@/features/calendar/components/month-navigator'
import { useTheme } from '@/theme/theme-provider'
import { formatCurrency } from '@/utils/format-currency'
import { Text, View } from 'react-native'

type AccountOverviewProps = {
    totalBalance: number;
    totalIncome: number;
    totalExpense: number;
    month: Date;
    onMonthChange: (date: Date) => void;
};

export const AccountOverview = ({
    totalBalance,
    totalIncome,
    totalExpense,
    month,
    onMonthChange,
}: AccountOverviewProps) => {
    const { t } = useLanguage();
    const { theme } = useTheme();

    return (
        <View
            style={{ backgroundColor: theme.surface }}
            className="rounded-2xl p-4"
        >
            <MonthNavigator
                month={month}
                onChange={onMonthChange}
            />

            {/* Total balance */}
            <View className="items-center mt-8">
                <Text style={{ color: theme.textMuted }}>
                    {t("Total Balance")}
                </Text>

                <Text
                    style={{ color: theme.success }}
                    className="text-3xl font-bold"
                >
                    {formatCurrency(totalBalance)}
                </Text>
            </View>

            <View className="flex-row mt-12">
                {/* Income */}
                <View className="flex-1 min-w-0 items-center">
                    <View className="flex-row items-center gap-2">
                        <AppIcon name="downLeft" color={theme.success} size={16} />
                        <Text style={{ color: theme.textMuted }} className="text-sm">
                            {t("Income")}
                        </Text>
                    </View>

                    <Text style={{ color: theme.success }} className="text-md font-bold">
                        {formatCurrency(totalIncome)}
                    </Text>
                </View>

                {/* Expense */}
                <View className="flex-1 min-w-0 items-center">
                    <View className="flex-row items-center gap-2">
                        <AppIcon name="upRight" color={theme.danger} size={16} />
                        <Text style={{ color: theme.textMuted }} className="text-sm">
                            {t("Expense")}
                        </Text>
                    </View>

                    <Text style={{ color: theme.danger }} className="text-md font-bold">
                        {formatCurrency(totalExpense)}
                    </Text>
                </View>

                {/* Savings */}
                <View className="flex-1 min-w-0 items-center">
                    <View className="flex-row items-center gap-2">
                        <AppIcon name="piggyBank" color={theme.text} size={16} />
                        <Text style={{ color: theme.textMuted }} className="text-sm">
                            {t("Savings")}
                        </Text>
                    </View>

                    <Text style={{ color: theme.text }} className="text-md font-bold">
                        {formatCurrency(totalIncome - totalExpense)}
                    </Text>
                </View>
            </View>
        </View>
    );
};