import { AppIcon } from '@/components/ui/icons'
import { MonthNavigator } from '@/features/calendar/components/month-navigator'
import { useTheme } from '@/theme/theme-provider'
import { formatCurrency } from '@/utils/format-currency'
import { useMemo, useState } from 'react'
import { Text, View } from 'react-native'

type AccountProp = {
    amount?: number
}

export const AccountOverview = (
    { amount = 0 }: AccountProp
) => {
    const { theme } = useTheme();

    const today = useMemo(() => new Date(), []);
    const [currentMonth, setCurrentMonth] = useState(
        new Date(today.getFullYear(), today.getMonth(), 1),
    );
    return (
        <View
            style={{
                backgroundColor: theme.surface
            }}

            className='rounded-2xl p-4'>
            <MonthNavigator month={currentMonth} onChange={setCurrentMonth} />
            {/* total */}
            <View className='flex items-center mt-8'
            >
                <Text
                    style={{
                        color: theme.textMuted
                    }}
                >
                    Tổng số dư
                </Text>
                <Text
                    style={{
                        color: theme.success
                    }}
                    className='text-3xl font-bold'>
                    {formatCurrency(amount)}
                </Text>
            </View>

            <View className='flex-row mt-4 w-full mt-12 '>
                {/* income */}
                <View className='flex-1 min-w-0 items-center'>
                    <View className='flex-row items-center gap-2'>
                        <AppIcon name='downLeft' color={theme.success} size={16} />
                        <Text
                            style={{
                                color: theme.textMuted
                            }}
                            className='text-sm'>
                            Thu nhap
                        </Text>
                    </View>

                    <Text
                        style={{
                            color: theme.success
                        }}
                        className='text-md font-bold'>
                        {formatCurrency(1313231)}
                    </Text>
                </View>
                {/* expense */}
                <View className='flex-1 min-w-0 items-center'>
                    <View className='flex-row items-center gap-2'
                    >
                        <AppIcon name='upRight' color={theme.danger} size={16} />
                        <Text
                            style={{
                                color: theme.textMuted
                            }}
                            className='text-sm'>
                            Chi tieu
                        </Text>
                    </View>

                    <Text
                        style={{
                            color: theme.danger
                        }}
                        className='text-md font-bold'>
                        {formatCurrency(1313231)}
                    </Text>
                </View>
                {/* piggy bank */}
                <View className='flex-1 min-w-0 items-center' >
                    <View className='flex-row items-center gap-2'>
                        <AppIcon name='piggyBank' color={theme.text} size={16} />
                        <Text
                            style={{
                                color: theme.textMuted
                            }}
                            className='text-sm'>
                            Tiet kiem
                        </Text>
                    </View>

                    <Text
                        style={{
                            color: theme.text
                        }}
                        className='text-md font-bold'>
                        {formatCurrency(1313231)}
                    </Text>
                </View>
            </View>
        </View>
    )
}