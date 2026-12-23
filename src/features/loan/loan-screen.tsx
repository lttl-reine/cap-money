import { useLanguage } from '@/language';
import { usePullToRefresh } from '@/components/ui/use-pull-to-refresh';
import { useState } from 'react';
import { FlatList, Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import { AppIcon } from '@/components/ui/icons';
import { QueryState, RefreshNotice } from '@/components/ui/query-state';
import { useTheme } from '@/theme/theme-provider';
import { formatCurrency } from '@/utils/format-currency';
import { LoanCard, loanTypes } from './components/loan-card';
import { useLoans } from './hooks/use-loans';
import { summarizeLoans } from './utils/loan-summary';

export default function LoanScreen() {
    const { t } = useLanguage();
    const { theme } = useTheme();
    const query = useLoans();
    const [history, setHistory] = useState(false);
    const refreshControl = usePullToRefresh(query);
    if (!query.data) return <QueryState queries={[query]} />;
    const summary = summarizeLoans(query.data);
    const muted = { color: theme.textMuted };

    return (
        <FlatList alwaysBounceVertical refreshControl={refreshControl}
            contentContainerClassName="px-4 pb-8"
            data={history ? summary.history : summary.ongoing}
            keyExtractor={item => item.id}
            renderItem={({ item }) => <LoanCard loan={item} />}
            ListHeaderComponent={<>
                <RefreshNotice queries={[query]} />
                <View className="rounded-3xl py-6 px-3" style={{ backgroundColor: theme.surface }}>
                    <Text className="text-center font-medium" style={muted}>{t("Net loan balance")}</Text>
                    <Text numberOfLines={1} adjustsFontSizeToFit className="text-center text-3xl font-bold mt-2"
                        style={{ color: summary.net < 0 ? theme.danger : summary.net > 0 ? theme.success : theme.text }}>
                        {formatCurrency(summary.net)}
                    </Text>
                    <View className="flex-row border-t mt-5 pt-4" style={{ borderColor: theme.border }}>
                        {loanTypes.map(({ type, label, icon, tone }, index) => (
                            <View key={type} className="items-center px-1 gap-1"
                                style={{ flex: index === 1 ? 1.25 : 1, borderLeftWidth: index ? 1 : 0, borderColor: theme.border }}>
                                <View className="flex-row items-center gap-1">
                                    <AppIcon name={icon} color={theme[tone]} size={13} />
                                    <Text numberOfLines={1} adjustsFontSizeToFit className="shrink text-xs" style={muted}>{t(label)}</Text>
                                </View>
                                <Text adjustsFontSizeToFit numberOfLines={1} className="font-bold" style={{ color: theme[tone] }}>
                                    {formatCurrency(summary.totals[type])}
                                </Text>
                            </View>
                        ))}
                    </View>
                </View>
                <Pressable accessibilityRole="button" onPress={() => router.push('/account/add-loan')}
                    className="flex-row items-center justify-center gap-2 rounded-2xl mt-3 py-4"
                    style={{ backgroundColor: theme.primary }}>
                    <AppIcon name="plus" size={22} color={theme.primaryForeground} />
                    <Text className="text-base font-semibold" style={{ color: theme.primaryForeground }}>{t("Add Loan")}</Text>
                </Pressable>
                <View className="flex-row mt-4">
                    {[false, true].map(past => (
                        <Pressable key={String(past)} accessibilityRole="tab" accessibilityState={{ selected: history === past }}
                            className="flex-1 items-center py-3" onPress={() => setHistory(past)}
                            style={{ borderBottomWidth: history === past ? 3 : 1, borderColor: history === past ? theme.primary : theme.borderFocus }}>
                            <Text style={{ color: theme.primary }}>
                                {past ? t("History") : t("Ongoing")} ({past ? summary.history.length : summary.ongoing.length})
                            </Text>
                        </Pressable>
                    ))}
                </View>
            </>}
            ListEmptyComponent={<Text className="text-center py-8" style={muted}>
                {history ? t("No past loans") : t("No ongoing loans")}
            </Text>}
        />
    );
}
