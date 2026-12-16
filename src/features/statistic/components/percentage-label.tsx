import { AppIcon } from '@/components/ui/icons';
import { useTheme } from '@/theme/theme-provider';
import { formatCurrency } from '@/utils/format-currency';
import { Text, View } from 'react-native';

type PercentageLabelProps = {
    label: string,
    percentage?: number,
    value?: number,
}

export const PercentageLabel = (
    {
        label,
        percentage = 0,
        value = 12341
    }: PercentageLabelProps) => {
    const { theme } = useTheme();
    return (
        <View className="flex-row w-full items-center py-2">
            {/* Icon */}
            <View
                style={{
                    backgroundColor: theme.dangerSoft
                }}
                className="w-12 h-12 rounded-full items-center justify-center">
                <AppIcon name="wallet" size={22} color={theme.danger} />
            </View>

            {/* Content */}
            <View className="flex-1 ml-4 gap-1">
                {/* Label + Value */}
                <View className="flex-row items-center justify-between">
                    <Text
                        style={{ color: theme.text }}
                        className="font-bold"
                    >
                        {label}
                    </Text>

                    <Text
                        style={{ color: theme.text }}
                        className="font-bold text-xl"
                    >
                        {formatCurrency(value)}
                    </Text>
                </View>

                {/* Progress + Percentage */}
                <View className="flex-row items-center gap-4">
                    <View
                        className="h-[4px] flex-1 rounded-full"
                        style={{ backgroundColor: theme.danger }}
                    />

                    <Text
                        style={{ color: theme.textMuted }}
                        className="font-bold text-sm"
                    >
                        {percentage}%
                    </Text>
                </View>
            </View>

            {/* Chevron */}
            <View className="ml-2">
                <AppIcon name="chevRight" color={theme.textMuted} />
            </View>
        </View>
    )
}