import { useLanguage } from '@/language';
import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import { AppIcon, isValidIcon } from '@/components/ui/icons';
import { ProgressBar } from '@/components/ui/progress-bar';
import type { Category } from '@/features/category/types/category.type';
import type { Transaction } from '@/features/transaction/types/transaction.type';
import { useTheme } from '@/theme/theme-provider';
import { normalizeColor } from '@/utils/color';
import { formatCurrency } from '@/utils/format-currency';
import { useBudgets } from '../hooks/use-budgets';
import { getBudgetCarry, getBudgetSpentAmount } from '../utils/budget-statistics';
import { BudgetPin } from './budget-pin';

export function PinnedBudgets({ transactions, categories }: {
    transactions: Transaction[];
    categories: Category[];
}) {
    const { t } = useLanguage();
    const { theme } = useTheme();
    const query = useBudgets();
    const pinned = query.data?.filter(item => item.isPinned === true);
    if (!pinned?.length && !query.isError) return null;

    return (
        <View className="mx-4 mt-3 gap-2">
            {query.isError && (
                <Pressable onPress={() => void query.refetch()} className="py-2">
                    <Text style={{ color: theme.danger }}>{t("Could not load pinned budgets. Retry")}</Text>
                </Pressable>
            )}
            {pinned?.map(budget => {
                const spent = getBudgetSpentAmount(budget, transactions, categories);
                const limit = budget.amount + getBudgetCarry(budget, transactions, categories);
                const color = normalizeColor(budget.colorHex || theme.primary).slice(0, 7);
                const progress = limit > 0 ? 100 * spent / limit : 100;
                return (
                    <View key={budget.id} className="flex-row items-center rounded-2xl py-3 pl-4 pr-2 gap-2 border"
                        style={{ backgroundColor: theme.surface, borderColor: theme.border }}>
                        <Pressable accessibilityRole="button" className="flex-1 gap-2"
                            onPress={() => router.push({ pathname: '/budget/[id]', params: { id: budget.id } })}>
                            <View className="flex-row items-center gap-2">
                                <AppIcon name={isValidIcon(budget.icon) ? budget.icon : 'wallet'} color={color} size={20} />
                                <Text className="flex-1 font-semibold" numberOfLines={1} style={{ color: theme.text }}>
                                    {budget.name}
                                </Text>
                                <Text className="text-xs" style={{ color: progress >= 100 ? theme.danger : theme.textMuted }}>
                                    {Math.floor(progress)}%
                                </Text>
                            </View>
                            <ProgressBar progress={progress} color={progress >= 100 ? theme.danger : color} />
                            <Text className="text-xs" style={{ color: theme.textMuted }}>
                                {formatCurrency(spent)} / {formatCurrency(limit)}
                            </Text>
                        </Pressable>
                        <BudgetPin budget={budget} />
                    </View>
                );
            })}
        </View>
    );
}
