import { useLanguage } from '@/language';
import { usePullToRefresh } from '@/components/ui/use-pull-to-refresh';
import { router } from 'expo-router';
import { FlatList, Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppIcon, isValidIcon, type IconName } from '@/components/ui/icons';
import { ProgressBar } from '@/components/ui/progress-bar';
import { QueryState, RefreshNotice } from '@/components/ui/query-state';
import { useCategories } from '@/features/category/hooks/use-categories';
import { getCategoryStatistics } from '@/features/statistic/utils/statistic-utils';
import { useTransactions } from '@/features/transaction/hooks/use-transactions';
import { useTheme } from '@/theme/theme-provider';
import { normalizeColor } from '@/utils/color';
import { formatCurrency as money } from '@/utils/format-currency';
import { useBudgets } from './hooks/use-budgets';
import { getBudgetDetail } from './utils/budget-statistics';

const dateLabel = (date: number | Date) => new Date(date).toLocaleDateString('en-GB');

function goBack() {
    if (router.canGoBack()) router.back();
    else router.replace('/budget');
}

function Circle({ icon, color, size = 40 }: { icon?: string; color: string; size?: number }) {
    return (
        <View className="rounded-full items-center justify-center"
            style={{ width: size, height: size, backgroundColor: color + '22' }}>
            <AppIcon name={icon && isValidIcon(icon) ? icon : 'wallet'} color={color} size={size * 0.5} />
        </View>
    );
}

function Metric({ label, value, color, icon }: {
    label: string; value: string; color: string; icon?: IconName;
}) {
    const { theme } = useTheme();
    const caption = <Text className="text-xs" style={{ color: theme.textMuted }}>{label}</Text>;
    return (
        <View className="flex-1 items-center rounded-2xl gap-1 px-1"
            style={{ backgroundColor: theme.surface, paddingVertical: icon ? 16 : 0 }}>
            {icon ? <AppIcon name={icon} size={23} color={color} /> : caption}
            <Text adjustsFontSizeToFit numberOfLines={1} className="font-bold"
                style={{ color: icon ? theme.text : color, fontSize: icon ? 16 : 13 }}>{value}</Text>
            {icon && caption}
        </View>
    );
}

export default function BudgetDetailScreen({ id }: { id: string }) {
    const { t } = useLanguage();
    const { theme } = useTheme();
    const budgets = useBudgets();
    const transactions = useTransactions();
    const categories = useCategories();
    const queries = [budgets, transactions, categories];
    const refreshControl = usePullToRefresh(...queries);
    if (!budgets.data || !transactions.data || !categories.data) return <QueryState queries={queries} />;
    const budget = budgets.data.find(row => row.id === id);
    const text = { color: theme.text };
    const muted = { color: theme.textMuted };
    const surface = { backgroundColor: theme.surface };
    if (!budget) return (
        <SafeAreaView className="flex-1 items-center justify-center" style={{ backgroundColor: theme.background }}>
            <Text style={text}>{t("Budget unavailable")}</Text>
            <Pressable className="p-4" onPress={goBack}><Text style={{ color: theme.primary }}>{t("Back to budgets")}</Text></Pressable>
        </SafeAreaView>
    );

    const detail = getBudgetDetail(budget, transactions.data, categories.data);
    const { start, end, rows, spent, carry, available, remaining, days, average, perDay, percent } = detail;
    const groups = getCategoryStatistics(rows, categories.data);
    const byTransaction = new Map(groups.flatMap(group => group.transactions.map(row => [row.id, group] as const)));
    const status = remaining < 0 ? theme.danger : theme.success;
    const heading = (icon: IconName, title: string) => (
        <View className="flex-row items-center gap-2 mt-5 mb-3">
            <AppIcon name={icon} size={21} color={theme.primary} />
            <Text className="font-bold text-base" style={text}>{title}</Text>
        </View>
    );

    return (
        <SafeAreaView className="flex-1" style={{ backgroundColor: theme.background }}>
            <View className="flex-row items-center px-4 py-4 gap-4" style={surface}>
                <Pressable hitSlop={12} accessibilityLabel={t("Back")} onPress={goBack}>
                    <AppIcon name="chevLeft" size={24} color={theme.text} />
                </Pressable>
                <Text className="flex-1 text-xl font-bold" numberOfLines={1} style={text}>{budget.name}</Text>
                <Pressable hitSlop={12} accessibilityLabel={t("Edit budget")} onPress={() =>
                    router.push({ pathname: '/budget/create', params: { editId: id } })}>
                    <AppIcon name="pencil" size={21} color={theme.textMuted} />
                </Pressable>
            </View>
            <FlatList alwaysBounceVertical refreshControl={refreshControl} data={rows} keyExtractor={item => item.id} contentContainerClassName="px-4 pt-2 pb-8"
                ListHeaderComponent={<>
                    <RefreshNotice queries={queries} />
                    <View className="rounded-3xl p-5" style={surface}>
                        <View className="flex-row items-center gap-3 mb-5">
                            <Circle icon={budget.icon} color={normalizeColor(budget.colorHex).slice(0, 7)} size={56} />
                            <View className="flex-1">
                                <Text className="font-bold text-base" style={text}>{budget.name}</Text>
                                <Text className="text-xs mt-1" style={muted}>
                                    {start < end ? dateLabel(start) + ' – ' + dateLabel(+end - 1) : t("Outside budget period")}
                                </Text>
                            </View>
                        </View>
                        <Text numberOfLines={1} adjustsFontSizeToFit className="text-3xl font-bold mb-1"
                            style={{ color: status }}>{money(spent)}</Text>
                        <Text className="text-xs mb-3" style={muted}>
                            {t("of")} {money(available)}{carry !== 0 ? ' ' + t('• Rollover') + ' ' + money(carry) : ''}
                        </Text>
                        <ProgressBar progress={percent} height={10} color={status} backgroundColor={theme.surfaceStrong} />
                        <View className="flex-row justify-between mt-2 mb-5">
                            <Text className="text-xs" style={muted}>{available > 0 ? percent + t("% spent") : t("No allowance")}</Text>
                            <Text className="text-xs" style={muted}>{days} {t(days === 1 ? 'day remaining' : 'days remaining')}</Text>
                        </View>
                        <View className="flex-row">
                            <Metric label={t("Budget")} value={money(budget.amount)} color={theme.text} />
                            <Metric label={t("Remaining")} value={money(remaining)} color={status} />
                            <Metric label={t("Per day")} value={money(perDay)} color={theme.primary} />
                        </View>
                    </View>
                    <View className="flex-row gap-2 mt-3">
                        <Metric label={t("Total")} value={String(rows.length)} color={theme.primary} icon="receipt" />
                        <Metric label={t("Average")} value={money(average)} color={theme.danger} icon="chartNoAxes" />
                        <Metric label={t("Days left")} value={String(days)} color={theme.success} icon="calendar" />
                    </View>
                    {heading('chartPie', t("Spending by category"))}
                    {groups.length === 0 && <Text style={muted}>{t("No spending in this period.")}</Text>}
                    {groups.map(group => {
                        const color = normalizeColor(group.colorHex).slice(0, 7);
                        const count = group.transactions.length;
                        return (
                            <View key={group.id} className="rounded-2xl p-4 gap-2 mb-2" style={surface}>
                                <View className="flex-row items-center gap-3">
                                    <Circle icon={group.icon} color={color} />
                                    <View className="flex-1">
                                        <Text style={text}>{group.name}</Text>
                                        <Text className="text-xs" style={muted}>{count} {t(count === 1 ? 'transaction' : 'transactions')}</Text>
                                    </View>
                                    <View className="items-end">
                                        <Text className="font-semibold" style={{ color: theme.danger }}>{money(group.amount)}</Text>
                                        <Text className="text-xs" style={muted}>{group.percentage}%</Text>
                                    </View>
                                </View>
                                <ProgressBar progress={group.percentage} color={color} height={6} />
                            </View>
                        );
                    })}
                    {heading('receipt', t("All transactions"))}
                </>}
                ListEmptyComponent={<Text style={muted}>{t("No matching transactions.")}</Text>}
                renderItem={({ item }) => {
                    const group = byTransaction.get(item.id);
                    return (
                        <Pressable className="flex-row items-center gap-3 py-3" accessibilityRole="button"
                            onPress={() => router.push({ pathname: '/transaction/detail/[id]', params: { id: item.id } })}>
                            <Circle icon={group?.icon} color={normalizeColor(group?.colorHex ?? theme.primary).slice(0, 7)} size={44} />
                            <View className="flex-1 gap-1">
                                <View className="flex-row items-center gap-1">
                                    <Text numberOfLines={1} className="shrink font-medium" style={text}>
                                        {item.note?.trim() || group?.name || item.category}
                                    </Text>
                                    {!!item.photoPath && <AppIcon name="camera" color={theme.textMuted} size={15} />}
                                </View>
                                <Text className="text-xs" style={muted}>{dateLabel(item.date)}</Text>
                            </View>
                            <Text className="font-bold max-w-[44%]" adjustsFontSizeToFit numberOfLines={1}
                                style={{ color: theme.danger }}>-{money(item.amount)}</Text>
                        </Pressable>
                    );
                }}
            />
        </SafeAreaView>
    );
}
