import { AppIcon, IconName } from '@/components/ui/icons'
import { useTheme } from '@/theme/theme-provider'
import { formatCurrency } from '@/utils/format-currency'
import { Text, View } from 'react-native'

type TransactionProp = {
    name: string,
    icon?: IconName,
    date?: string,
    income?: boolean,
    image?: boolean,
    amount?: number
}

export const TransactionRow = (
    { name, icon, date, image, income, amount = 0 }: TransactionProp
) => {
    const { theme } = useTheme();
    return (
        <View className='flex-row justify-between items-center mt-4 gap-2'>
            <View className='flex-1 flex-row gap-2'>
                <View
                    style={{ backgroundColor: income ? theme.successSoft : theme.dangerSoft }}
                    className="w-12 h-12 rounded-full items-center justify-center"
                >
                    <AppIcon name={icon ?? 'wallet'} size={22} color={income ? theme.success : theme.danger} />
                </View>
                <View
                    className='flex-1'>
                    <View className='flex-row gap-2 '>
                        <Text
                            style={{
                                color: theme.text
                            }}
                            numberOfLines={1} className='shrink font-bold'>
                            {name}
                        </Text>
                        {image && <AppIcon name="camera" color={theme.textMuted} />}
                    </View>

                    <Text
                        style={{
                            color: theme.textMuted
                        }}
                        className='text-xs font-bold'>
                        {date}
                    </Text>
                </View>
            </View>


            <Text
                numberOfLines={1}
                adjustsFontSizeToFit
                style={{ color: income ? theme.success : theme.danger }}
                className="text-xl font-bold"
            >
                {formatCurrency(amount)}
            </Text>

        </View>
    )
}