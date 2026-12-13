import { AppIcon } from '@/components/ui/icons';
import { SegmentedControl } from '@/components/ui/segmented-control';
import { useTheme } from '@/theme/theme-provider';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

type MonthNavigatorProps = {
    month: Date;
    onChange: (month: Date) => void;
    className?: string;
};

export const MonthNavigator = ({
    month, onChange, className }: MonthNavigatorProps
) => {
    const { theme } = useTheme();

    const [transactionType, setTransactionType] = useState('income');

    const [currentMonth, setCurrentMonth] = useState(
        () => {
            const today = new Date();
            return new Date(today.getFullYear(), today.getMonth(), 1);
        }
    );

    const year = currentMonth.getFullYear();

    const changeMonth = (delta: number) =>
        onChange(new Date(month.getFullYear(), month.getMonth() + delta, 1));


    const monthTitle = `Tháng ${month.getMonth() + 1} ${month.getFullYear()}`
    return (
        <View className="flex-row items-center justify-between">
            <View className='flex-row items-center justify-between gap-4'>
                <Pressable onPress={() => changeMonth(-1)}>
                    <AppIcon name="chevLeft" />
                </Pressable>

                <Text style={{ color: theme.text }} className="text-2xl font-bold">
                    {monthTitle}
                </Text>

                <Pressable onPress={() => changeMonth(1)}>
                    <AppIcon name="chevRight" />
                </Pressable>
            </View>
            <View className='flex flex-row'>
                <SegmentedControl
                    options={[
                        { label: 'Day', value: 'income' },
                        { label: 'Month', value: 'expense' },
                    ]}
                    value={transactionType}
                    onChange={setTransactionType}
                />
            </View>
        </View >

    )
}
