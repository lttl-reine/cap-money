import { useLanguage } from '@/language';
import { AppIcon } from '@/components/ui/icons';
import { useTheme } from '@/theme/theme-provider';
import { formatCurrency } from '@/utils/format-currency';
import { Text, View } from 'react-native';

type BalanceCardProps = {
    totalBalance?: number,
    bankBalance?: number,
}
export const BalanceCard = (
    {
        totalBalance = 0,
        bankBalance,
    }: BalanceCardProps) => {
    const { t } = useLanguage();
    const { theme } = useTheme();
    return (
        <View
            style={{
                backgroundColor: theme.surface,
                borderColor: theme.surfaceStrong
            }}
            className='flex flex-row mx-4 mt-4 p-4 gap-2 items-center rounded-xl border'>
            <AppIcon name="wallet" size={24} color={theme.primary} />
            <View className='flex-1 mr-4'>
                <Text
                    style={{
                        color: theme.text
                    }}
                    className='text-xs'>
                    {t("Total Balance")}
                </Text>
                <View className='flex-row items-center gap-2'>
                    <Text
                        style={{
                            color: theme.text
                        }}
                        className='font-semibold'>
                        {formatCurrency(totalBalance)}
                    </Text>
                    <AppIcon name="eyeSlash" size={16} color={theme.textMuted} />
                </View>
            </View>

            <AppIcon name="bank" size={24} color={theme.primary} />
            <View>
                <Text
                    style={{
                        color: theme.text
                    }}
                    className='text-xs'>
                    {t('Bank')}
                </Text>
                <View className='flex-row items-center gap-2'>
                    <Text
                        style={{
                            color: theme.text
                        }}
                        className='font-semibold'>
                        {bankBalance == null ? '—' : formatCurrency(bankBalance)}
                    </Text>
                </View>

            </View>
        </View>
    )
}