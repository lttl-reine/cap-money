import { BudgetDelete } from './budget-delete';
import { BudgetPin } from './budget-pin';
import { AppIcon, isValidIcon } from '@/components/ui/icons';
import { ProgressBar } from '@/components/ui/progress-bar';
import { useTheme } from '@/theme/theme-provider';
import { hexToAlpha } from '@/utils/color';
import { formatCurrency } from '@/utils/format-currency';
import { Pressable, Text, View } from 'react-native';

import type { Budget, BudgetFrequency } from '../types/budget.type';

type BudgetRowProp = {
    budget: Budget;
    onPress: () => void;
    amount: number;
    carry?: number;
    spentAmount: number;
    name: string;
    frequency: BudgetFrequency;
    iconName: string;
    color: string;
    daysRemaining: number;
};

export const BudgetRow = ({
    budget,
    onPress,
    amount,
    carry = 0,
    spentAmount,
    name,
    frequency,
    iconName,
    color,
    daysRemaining,
}: BudgetRowProp) => {
    const { theme } = useTheme();

    // Remaining budget
    const available = amount + carry;
    const remaining = available - spentAmount;

    // Spending percentage
    const percentage = available > 0
        ? (spentAmount / available) * 100
        : 100;

    // Daily spending allowance
    const perDay = daysRemaining > 0
        ? Math.max(remaining, 0) / daysRemaining
        : 0;


    const progressColor = percentage >= 100
        ? theme.danger
        : color;

    return (
        <Pressable accessible={false} onPress={onPress}
            className="rounded-2xl p-4 gap-4"
            style={{ backgroundColor: theme.backgroundHigh }}
        >
            {/* Header */}
            <View className="flex-row items-center gap-3">
                {/* Budget icon */}
                <View
                    className="w-12 h-12 rounded-full items-center justify-center"
                    style={{ backgroundColor: hexToAlpha(color) }}
                >
                    <AppIcon
                        name={iconName && isValidIcon(iconName) ? iconName
                            : 'bank'}

                        size={24}
                        color={color}
                    />
                </View>

                {/* Budget info */}
                <View className="flex-1 min-w-0 gap-1">
                    <Text
                        numberOfLines={1}
                        style={{ color: theme.text }}
                        className="text-base font-semibold"
                    >
                        {name}
                    </Text>

                    <Text
                        style={{ color: theme.textMuted }}
                        className="text-xs"
                    >
                        {frequency}{carry !== 0 ? ' · Rollover ' + formatCurrency(carry) : ''}
                    </Text>
                </View>

                {/* Actions */}
                <View className="flex-row items-center gap-1">
                    <BudgetPin budget={budget} />
                    <BudgetDelete budget={budget} />
                    <AppIcon name="chevRight" color={theme.textMuted} size={20} />
                </View>
            </View>

            {/* Progress */}
            <View className="gap-2">
                <ProgressBar
                    progress={percentage}
                    color={progressColor}
                />

                <View className="flex-row justify-between">
                    <Text
                        style={{ color: theme.textMuted }}
                        className="text-xs"
                    >
                        {available > 0 ? percentage.toFixed(2) + '% spent' : 'No allowance remaining'}
                    </Text>

                    <Text
                        style={{ color: theme.textMuted }}
                        className="text-xs"
                    >
                        {daysRemaining} days remaining
                    </Text>
                </View>
            </View>

            {/* Statistics */}
            <View className="flex-row items-center">
                {/* Spent */}
                {/* Spent */}
                <View className="flex-1 min-w-0 items-center gap-1">
                    <Text
                        style={{ color: theme.textMuted }}
                        className="text-[11px]"
                    >
                        Spent
                    </Text>

                    <Text
                        numberOfLines={1}
                        adjustsFontSizeToFit
                        minimumFontScale={0.75}
                        style={{ color: theme.danger }}
                        className="text-xs font-bold"
                    >
                        {formatCurrency(spentAmount)}
                    </Text>
                </View>

                {/* Remaining */}
                <View className="flex-1 min-w-0 items-center gap-1">
                    <Text
                        style={{ color: theme.textMuted }}
                        className="text-[11px]"
                    >
                        Remaining
                    </Text>

                    <Text
                        numberOfLines={1}
                        adjustsFontSizeToFit
                        minimumFontScale={0.75}
                        style={{
                            color: remaining < 0 ? theme.danger : theme.success,
                        }}
                        className="text-xs font-bold"
                    >
                        {formatCurrency(remaining)}
                    </Text>
                </View>

                {/* Per day */}
                <View className="flex-1 min-w-0 items-center gap-1">
                    <Text
                        style={{ color: theme.textMuted }}
                        className="text-[11px]"
                    >
                        Per day
                    </Text>

                    <Text
                        numberOfLines={1}
                        adjustsFontSizeToFit
                        minimumFontScale={0.75}
                        style={{ color: theme.primary }}
                        className="text-xs font-bold"
                    >
                        {formatCurrency(perDay)}
                    </Text>
                </View>

                {/* Budget */}
                <View className="flex-1 min-w-0 items-center gap-1">
                    <Text
                        style={{ color: theme.textMuted }}
                        className="text-[11px]"
                    >
                        Budget
                    </Text>

                    <Text
                        numberOfLines={1}
                        adjustsFontSizeToFit
                        minimumFontScale={0.75}
                        style={{ color: theme.text }}
                        className="text-xs font-bold"
                    >
                        {formatCurrency(amount)}
                    </Text>
                </View>
            </View>
        </Pressable>
    );
}
