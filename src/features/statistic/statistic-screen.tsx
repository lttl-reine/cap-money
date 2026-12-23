import { useLanguage } from '@/language';
import { usePullToRefresh } from '@/components/ui/use-pull-to-refresh';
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
    { label: 'Month', value: 'month' },
    { label: 'Year', value: 'year' },
    { label: 'All', value: 'all' },
] as const;

type Period = typeof navOptions[number]['value'];

type StatisticProp = {
    accounts: Account[],
    transactions: Transaction[],
    categories: Category[];
    isLoading?: boolean
}
const StatisticScreen = ({ accounts, transactions, categories, isLoading }: StatisticProp) => {
    const { t } = useLanguage();
    const { theme } = useTheme();
    const refreshControl = usePullToRefresh('accounts', 'transactions', 'categories');
    const [selectedPeriod, setSelectedPeriod] = useState<Period>('month');

    const [metric, setMetric] = useState<'expense' | 'income'>('expense');
    const type = metric === 'income' ? 'INCOME' : 'EXPENSE';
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

    const categoryStatistics = useMemo(
        () => getCategoryStatistics(filteredTransactions, categories, type),
        [filteredTransactions, categories, type],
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
                type,
                ...(selectedAccountId ? { accountId: selectedAccountId } : {}),
                ...(range ? { start: String(range.start), end: String(range.end) } : {}),
            }
        });
    };



    return (
        <ScrollView alwaysBounceVertical refreshControl={refreshControl}
            style={{ backgroundColor: theme.background }}
            className="flex-1"
            contentContainerClassName="px-4 pb-8"
        >
            <SegmentedControl
                options={navOptions.map(item => ({ ...item, label: t(item.label) }))}
                value={selectedPeriod}
                onChange={setSelectedPeriod}
                size="lg"
                fullWidth
                className="mt-16 mb-4"
            />

            {selectedPeriod !== 'all' && (
                <MonthNavigator month={currentMonth} period={selectedPeriod} onChange={setCurrentMonth} />
            )}
            {/* Account chips */}
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                className="mt-6"
                contentContainerClassName="gap-3"
            >
                <Chip
                    label={t("All")}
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
                    selected={metric}
                    onSelect={next => { if (next !== 'all') setMetric(next); }}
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
                {pieData.length && summary[metric] > 0 ? (
                    <PieChart
                        key={JSON.stringify([metric, selectedPeriod, range, selectedAccountId])}
                        data={pieData}
                        donut
                        radius={120}
                        innerRadius={80}
                        innerCircleColor={theme.background}
                        strokeWidth={6}
                        strokeColor={theme.background}
                        centerLabelComponent={() => (
                            <View className="items-center justify-center" style={{ width: 140 }}>
                                <Text style={{ color: theme.textMuted }}>
                                    {metric === 'income' ? t("Income") : t("Expense")}
                                </Text>
                                <Text numberOfLines={1} adjustsFontSizeToFit className="text-lg font-bold"
                                    style={{ color: metric === 'income' ? theme.success : theme.danger }}>
                                    {summary[metric].toLocaleString('vi-VN')}
                                </Text>
                            </View>
                        )}
                    />
                ) : (
                    <Text className="py-8" style={{ color: theme.textMuted }}>
                        {metric === 'income' ? t("No income") : t("No expenses")}
                    </Text>
                )}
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