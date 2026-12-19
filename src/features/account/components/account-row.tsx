import { AppIcon, IconName } from '@/components/ui/icons'
import { useTheme } from '@/theme/theme-provider'
import { hexToAlpha } from '@/utils/color'
import { formatCurrency } from '@/utils/format-currency'
import { Text, View } from 'react-native'

type AccountProp = {
    name: string,
    icon?: IconName,
    amount?: number,
    iconColor: string
}

export const AccountRow = (
    { name, icon, amount = 0, iconColor }: AccountProp
) => {
    const { theme } = useTheme();

    return (
        <View
            style={{ backgroundColor: theme.surface }}
            className="flex-row items-center mt-4 gap-2 p-2 rounded-2xl relative"
        >
            {/* Drag icon */}
            <View
                className=" justify-center py-2 rounded-2xl"
                style={{
                    backgroundColor: theme.border
                }}
            >
                <AppIcon name="gripVertical" size={20} />
            </View>

            {/* Left content */}
            <View className="flex-1 flex-row items-center gap-2 min-w-0 ml-2">
                <View
                    style={{ backgroundColor: hexToAlpha(iconColor) }}
                    className="w-16 h-16 rounded-2xl items-center justify-center my-2"
                >
                    <AppIcon name={icon ?? 'wallet'} size={24} color={iconColor} />
                </View>

                <View className="flex-1 justify-center min-w-0">
                    <Text style={{ color: theme.text }} className="font-bold">
                        {name}
                    </Text>

                    <Text
                        numberOfLines={1}
                        adjustsFontSizeToFit
                        style={{ color: theme.success }}
                        className="text-xl font-bold"
                    >
                        {formatCurrency(amount)}
                    </Text>
                </View>
            </View>

            {/* Edit */}
            <View className="items-center justify-center mr-2">
                <AppIcon name="pencil" />
            </View>
        </View>
    )
}