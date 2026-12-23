import { useLanguage } from '@/language';
import { AppIcon } from '@/components/ui/icons';
import { useTheme } from '@/theme/theme-provider';
import { Pressable, Text, View } from 'react-native';

type MonthNavigatorProps = {
    month: Date;
    period?: 'month' | 'year';
    onChange: (month: Date) => void;
    className?: string;
};

export const MonthNavigator = ({
    month, onChange, period = 'month' }: MonthNavigatorProps
) => {
    const { locale } = useLanguage();
    const { theme } = useTheme();
    const yearly = period === 'year';
    const changeMonth = (delta: number) =>
        onChange(new Date(month.getFullYear(), month.getMonth() + delta * (yearly ? 12 : 1), 1));
    const monthTitle = yearly
        ? String(month.getFullYear())
        : month.toLocaleDateString(locale, { month: 'long', year: 'numeric' });

    return (
        <View className='flex-row items-center justify-between'>
            <Pressable hitSlop={10} onPress={() => changeMonth(-1)}>
                <AppIcon name="chevLeft" />
            </Pressable>

            <Text style={{ color: theme.text }} className="text-2xl font-bold">
                {monthTitle}
            </Text>

            <Pressable hitSlop={10} onPress={() => changeMonth(1)}>
                <AppIcon name="chevRight" />
            </Pressable>
        </View>

    )
}
