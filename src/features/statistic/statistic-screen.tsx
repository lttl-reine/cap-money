import { Chip } from "@/components/ui/chip";
import { IconName, isValidIcon } from "@/components/ui/icons";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { useTheme } from "@/theme/theme-provider";
import { router } from "expo-router";
import { useMemo, useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { PieChart } from "react-native-gifted-charts";
import { Account } from "../account/types/account.type";
import { MonthNavigator } from "../calendar/components/month-navigator";
import { SummaryRow } from "../calendar/components/summary-row";
import { Category } from "../category/types/category.type";
import { Transaction } from "../transaction/types/transaction.type";
import { FinancialOverviewCard } from "./components/financial-overview-card";
import { PercentageLabel } from "./components/percentage-label";
import { getDateRange } from "./utils/statistic-date";
import { filterTransactions, getCategoryStatistics, getTransactionSummary } from "./utils/statistic-utils";
const navOptions = [
    { label: 'Tháng', value: 'month' },
    { label: 'Năm', value: 'year' },
    { label: 'Tất cả', value: 'all' },
] as const;

type Period = typeof navOptions[number]['value'];

type StatisticProp = {
    accounts: Account[],
    transactions: Transaction[],
    categories: Category[];
    isLoading?: boolean
}
const StatisticScreen = ({ accounts, transactions, categories, isLoading }: StatisticProp) => {
    const { theme } = useTheme();
    const [selectedPeriod, setSelectedPeriod] = useState<Period>('month');

    const today = useMemo(() => new Date(), []);
    const [currentMonth, setCurrentMonth] = useState(
        new Date(today.getFullYear(), today.getMonth(), 1),
    );

    const [choice, setSelectedAccountId] = useState<string | null>(null);
    const selectedAccountId = accounts.some(account => account.id === choice) ? choice : null;
    const range = useMemo(() => getDateRange(selectedPeriod, currentMonth, today),
        [selectedPeriod, currentMonth, today]);
    const filteredTransactions = useMemo(
        () => filterTransactions(transactions, range, selectedAccountId),
        [transactions, range, selectedAccountId],
    );

    const summary = useMemo(
        () => getTransactionSummary(filteredTransactions),
        [filteredTransactions],
    );

    // Tổng Expense theo Category
    const categoryStatistics = useMemo(
        () => getCategoryStatistics(
            filteredTransactions,
            categories,
        ),
        [filteredTransactions, categories],
    );

    const pieData = useMemo(
        () =>
            categoryStatistics.map(item => ({
                value: item.amount,
                color: item.colorHex,
                text: item.name,
            })),
        [categoryStatistics],
    );


    const handleCategoryPress = (statisticId: string) => {
        router.push({
            pathname: '/statistic/[id]',
            params: {
                id: statisticId,
                ...(selectedAccountId ? { accountId: selectedAccountId } : {}),
                ...(range ? { start: String(range.start), end: String(range.end) } : {}),
            }
        });
    };



    return (
        <ScrollView
            style={{ backgroundColor: theme.background }}
            className="flex-1"
            contentContainerClassName="px-4 pb-8"
        >
            <SegmentedControl
                options={navOptions}
                value={selectedPeriod}
                onChange={setSelectedPeriod}
                size="lg"
                fullWidth
                className="mt-16 mb-4"
            />

            <MonthNavigator month={currentMonth} onChange={setCurrentMonth} />
            {/* Account chips */}
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                className="mt-6"
                contentContainerClassName="gap-3"
            >
                <Chip
                    label="All"
                    variant="outlined"
                    size="md"
                    leftIcon="gallery"
                    selected={selectedAccountId === null}
                    onPress={() => setSelectedAccountId(null)}
                />

                {accounts.map(item => (
                    <Chip
                        key={item.id}
                        label={item.name}
                        variant="outlined"
                        size="md"
                        leftIcon={item.icon as IconName}
                        selected={selectedAccountId === item.id}
                        onPress={() => setSelectedAccountId(item.id)}
                    />
                ))}
            </ScrollView>
            <View>
                <SummaryRow
                    expense={summary.expense}
                    income={summary.income}
                />            </View>
            <View>
                <FinancialOverviewCard
                    income={summary.income}
                    expense={summary.expense}
                    balance={summary.balance}
                />            </View>
            <View style={{ backgroundColor: theme.background, padding: 20, alignItems: 'center' }}>
                <PieChart
                    data={pieData}
                    donut
                    radius={120}
                    innerRadius={80}
                    innerCircleColor={theme.background}
                    strokeWidth={6}
                    strokeColor={theme.background}
                    centerLabelComponent={() => (
                        <View className="items-center justify-center">
                            <Text
                                className="text-sm"
                                style={{ color: theme.textMuted }}
                            >
                                Expense
                            </Text>

                            <Text
                                className="text-lg font-bold"
                                style={{ color: theme.danger }}
                            >
                                {summary.expense.toLocaleString('vi-VN')}
                            </Text>
                        </View>
                    )}
                />


            </View>
            {categoryStatistics.map(item => (
                <PercentageLabel
                    key={item.id}
                    id={item.id}
                    icon={item.icon && isValidIcon(item.icon) ? item.icon : 'wallet'}
                    color={item.colorHex}
                    label={item.name}
                    value={item.amount}
                    percentage={item.percentage}
                    onPress={handleCategoryPress}
                />
            ))}
        </ScrollView >
    );
};

export default StatisticScreen;