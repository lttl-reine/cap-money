import { useTheme } from '@/theme/theme-provider';
import { useMemo, useState } from 'react';
import { Text, View } from 'react-native';

import { Transaction } from '../type';
import { getCalendarDays, getDateKey, getMonthSummary } from '../utils/calendar';
import { CalendarDay } from './calendar-day';
import { MonthNavigator } from './month-navigator';
import { SummaryRow } from './summary-row';

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

type CalendarGridProps = {
    transactions?: Transaction[];
    onSelectDate?: (date: Date) => void;
};

export function CalendarGrid({ transactions = [], onSelectDate }: CalendarGridProps) {
    const { theme } = useTheme();

    const today = useMemo(() => new Date(), []);
    const [currentMonth, setCurrentMonth] = useState(
        new Date(today.getFullYear(), today.getMonth(), 1),
    );
    const [selectedDate, setSelectedDate] = useState(today);

    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();

    const days = useMemo(() => getCalendarDays(year, month), [year, month]);

    // Chia theo độ dài thật của days (35 hoặc 42), không gán cứng
    const weeks = useMemo(
        () =>
            Array.from({ length: Math.ceil(days.length / 7) }, (_, i) =>
                days.slice(i * 7, i * 7 + 7),
            ),
        [days],
    );

    const summary = useMemo(
        () => getMonthSummary(transactions, currentMonth),
        [transactions, currentMonth],
    );

    const todayKey = getDateKey(today);
    const selectedKey = getDateKey(selectedDate);

    const handleSelect = (date: Date) => {
        setSelectedDate(date);
        onSelectDate?.(date);
    };

    return (
        <View className="px-4 py-2">
            <MonthNavigator month={currentMonth} onChange={setCurrentMonth} />
            <SummaryRow expense={summary.expense} income={summary.income} />

            <View style={{ backgroundColor: theme.surface }} className="mt-4 rounded-xl p-4">
                {/* Weekday header */}
                <View className="mb-4 flex-row">
                    {WEEKDAYS.map((day) => (
                        <View key={day} className="flex-1 items-center">
                            <Text style={{ color: theme.textMuted }} className="text-base">
                                {day}
                            </Text>
                        </View>
                    ))}
                </View>

                {/* Mỗi tuần là một hàng */}
                {weeks.map((week, weekIndex) => (
                    <View key={weekIndex} className="flex-row">
                        {week.map((date) => {
                            const dateKey = getDateKey(date);
                            return (
                                <CalendarDay
                                    key={dateKey}
                                    date={date}
                                    isCurrentMonth={date.getMonth() === month}
                                    isToday={dateKey === todayKey}
                                    isSelected={dateKey === selectedKey}
                                    onPress={handleSelect}
                                />
                            );
                        })}
                    </View>
                ))}
            </View>
        </View>
    );
}