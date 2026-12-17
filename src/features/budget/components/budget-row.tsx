import { Divider } from '@/components/ui/divider';
import { AppIcon, isValidIcon } from '@/components/ui/icons';
import { ProgressBar } from '@/components/ui/progress-bar';
import { useTheme } from '@/theme/theme-provider';
import { formatCurrency } from '@/utils/format-currency';
import { Text, View } from 'react-native';

type BudgetRowProp = {
    amount: number,
    name: string,
    frequency: string,
    iconName: string
}

export const BudgetRow = ({
    amount = 0, name, frequency, iconName
}: BudgetRowProp) => {
    const { theme } = useTheme();
    return (
        <View
            className="rounded-2xl p-4 gap-4"
            style={{ backgroundColor: theme.backgroundHigh }}
        >
            {/* Header */}
            <View className="flex-row items-center gap-3">
                {/* Budget icon */}
                <View
                    className="w-12 h-12 rounded-full items-center justify-center"
                    style={{ backgroundColor: theme.dangerSoft }}
                >
                    <AppIcon
                        name={iconName && isValidIcon(iconName) ? iconName
                            : 'bank'}

                        size={24}
                        color={theme.danger}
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
                        {frequency}
                    </Text>
                </View>

                {/* Actions */}
                <View className="flex-row items-center gap-3">
                    <AppIcon name="pin" color={theme.textMuted} size={18} />
                    <AppIcon name="trash" color={theme.textMuted} size={18} />
                    <AppIcon name="chevRight" color={theme.textMuted} size={20} />
                </View>
            </View>

            {/* Progress */}
            <View className="gap-2">
                <ProgressBar progress={65} />

                <View className="flex-row justify-between">
                    <Text
                        style={{ color: theme.textMuted }}
                        className="text-xs"
                    >
                        65% spent
                    </Text>

                    <Text
                        style={{ color: theme.textMuted }}
                        className="text-xs"
                    >
                        14 days remaining
                    </Text>
                </View>
            </View>

            {/* Statistics */}
            <View className="flex-row items-center">
                {/* Spent */}
                <View className="flex-1 min-w-0 items-center gap-1">
                    <Text
                        numberOfLines={1}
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
                        {formatCurrency(0)}
                    </Text>
                </View>

                <Divider
                    orientation="vertical"
                    length={32}
                    color={theme.borderFocus}
                />

                {/* Remaining */}
                <View className="flex-1 min-w-0 items-center gap-1">
                    <Text
                        numberOfLines={1}
                        style={{ color: theme.textMuted }}
                        className="text-[11px]"
                    >
                        Remaining
                    </Text>

                    <Text
                        numberOfLines={1}
                        adjustsFontSizeToFit
                        minimumFontScale={0.75}
                        style={{ color: theme.success }}
                        className="text-xs font-bold"
                    >
                        {formatCurrency(896000)}
                    </Text>
                </View>

                <Divider
                    orientation="vertical"
                    length={32}
                    color={theme.borderFocus}
                />

                {/* Per day */}
                <View className="flex-1 min-w-0 items-center gap-1">
                    <Text
                        numberOfLines={1}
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
                        {formatCurrency(62932)}
                    </Text>
                </View>

                <Divider
                    orientation="vertical"
                    length={32}
                    color={theme.borderFocus}
                />

                {/* Budget */}
                <View className="flex-1 min-w-0 items-center gap-1">
                    <Text
                        numberOfLines={1}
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
                        {formatCurrency(895000)}
                    </Text>
                </View>
            </View>
        </View>
    )
}