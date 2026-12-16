import { AppIcon } from '@/components/ui/icons';
import { useTheme } from '@/theme/theme-provider';
import { formatCurrency } from '@/utils/format-currency';
import { Pressable, Text, View } from 'react-native';

type PercentageLabelProps = {
    id: string;
    label: string;
    percentage?: number;
    value?: number;
    onPress?: (categoryId: string) => void;
};

export const PercentageLabel = ({
    id,
    label,
    percentage = 0,
    value = 12341,
    onPress,
}: PercentageLabelProps) => {
    const { theme } = useTheme();

    return (
        <Pressable
            onPress={() => onPress?.(id)}
            className="flex-row w-full items-center py-2"
        >
            {/* Icon */}
            <View
                style={{ backgroundColor: theme.dangerSoft }}
                className="w-12 h-12 rounded-full items-center justify-center"
            >
                <AppIcon name="wallet" size={22} color={theme.danger} />
            </View>

            {/* Content */}
            <View className="flex-1 ml-4 gap-1">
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
        </Pressable>
    );
};