import { useLanguage } from '@/language';
import { useTheme } from '@/theme/theme-provider';
import { formatCurrency } from '@/utils/format-currency';
import { Text, View } from 'react-native';

type BalanceCardProps = {
    balance: number,
    income?: number,
    expense?: number
}
export const FinancialOverviewCard = (
    {
        balance = 0, income, expense
    }: BalanceCardProps) => {
    const { t } = useLanguage();
    const { theme } = useTheme();
    return (
        <View
            style={{
                backgroundColor: theme.surface,
                borderColor: theme.surfaceStrong
            }}
            className='flex flex-row mt-4 p-4 gap-2 items-center rounded-xl border'>
            <View className='flex-1 mr-4'>
                <Text
                    style={{
                        color: theme.textMuted
                    }}
                    className='text-xs'>
                    {t("Net income")}
                </Text>
                <View className='flex-row items-center gap-2'>
                    <Text
                        style={{
                            color: balance < 0 ? theme.danger : theme.success
                        }}
                        className='font-semibold text-xl'>
                        {formatCurrency(balance)}
                    </Text>
                </View>
            </View>
            <View>
                <Text
                    style={{
                        color: theme.text
                    }}
                    className='text-xs'>
                    {t("Savings rate")}
                </Text>
                <View className='flex-row items-center justify-end gap-2'>
                    <Text
                        style={{
                            color: theme.text
                        }}
                        className='font-semibold text-xl'>
                        {income && income > 0 ? ((balance / income) * 100).toFixed(1) + '%' : '—'}
                    </Text>
                </View>

            </View>
        </View>
    )
}