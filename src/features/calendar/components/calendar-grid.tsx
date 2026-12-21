import { useTheme } from '@/theme/theme-provider';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Text, View } from 'react-native';

import { IconButton } from '@/components/ui/icon-button';
import { SegmentedControl } from '@/components/ui/segmented-control';
import { BACKUP_ID } from '@/config/backup';
import { getCategories } from '@/features/category/services/category-service';
import { Category } from '@/features/category/types/category.type';
import { Transaction } from '@/features/transaction/types/transaction.type';
import { getDailySummary, getDailyTransactions } from '@/features/transaction/utils/transaction.utils';
import { router } from 'expo-router';
import { getCalendarDays, getDateKey, getMonthSummary } from '../utils/calendar';
import { CalendarDay } from './calendar-day';
import { MonthNavigator } from './month-navigator';
import { SummaryRow, TransactionFilter } from './summary-row';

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

    const dailySummary = useMemo(
        () => getDailySummary(transactions),
        [transactions],
    );

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [categories, setCategories] = useState<Category[]>([]);
    const fetchCategories = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);

            const result = await getCategories(BACKUP_ID);
            setCategories(result);
        } catch (err) {
            console.error('Failed to fetch categories:', err);
            setError('Không thể tải danh mục.');
        } finally {
            setLoading(false);
        }
    }, [BACKUP_ID]);

    useEffect(() => {
        fetchCategories();
    }, [fetchCategories]);


    const todayKey = getDateKey(today);

    const selectedKey = getDateKey(selectedDate);

    const handleSelect = (date: Date) => {
        setSelectedDate(date);
        onSelectDate?.(date);
    };
    const [transactionType, setTransactionType] = useState('income');
    const [transactionFilter, setTransactionFilter] = useState<TransactionFilter>('all');

    const filteredTransactions = useMemo(() => {
        if (transactionFilter === 'all') {
            return transactions;
        }

        return transactions.filter(transaction =>
            transactionFilter === 'income'
                ? transaction.type === 'INCOME'
                : transaction.type === 'EXPENSE',
        );
    }, [transactions, transactionFilter]);

    const dailyTransactions = useMemo(
        () =>
            getDailyTransactions(
                [...filteredTransactions].sort(
                    (a, b) =>
                        (b.date ?? 0) - (a.date ?? 0) || (b.createdAt ?? 0) - (a.createdAt ?? 0)
                ),
            ),
        [filteredTransactions],
    );

    const handleDayPress = (date: Date) => {
        const dateKey = [
            date.getFullYear(),
            String(date.getMonth() + 1).padStart(2, '0'),
            String(date.getDate()).padStart(2, '0'),
        ].join('-');

        router.push(`/transaction/${dateKey}`);
    };

    return (
        <View className="px-4 py-2">
            <View className="flex-row items-center justify-between gap-4">

                <View className="flex-1">
                    <MonthNavigator
                        month={currentMonth}
                        onChange={setCurrentMonth}
                    />
                </View>
                <View className='flex flex-row'>
                    <SegmentedControl
                        options={[
                            { label: 'Day', value: 'income' },
                            { label: 'Month', value: 'expense' },
                        ]}
                        value={transactionType}
                        onChange={setTransactionType}
                        size='md'
                    />
                </View>
            </View>

            <View className="flex-row items-center gap-2 mt-4">
                <View className="flex-1">
                    <SummaryRow
                        expense={summary.expense}
                        income={summary.income}
                        selected={transactionFilter}
                        onSelect={setTransactionFilter}
                    />
                </View>

                {/* setting button */}
                <View style={{ marginLeft: 'auto' }}>
                    <IconButton name="slidersHorizontal" size="sm" />
                </View>
            </View>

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
                            const summary = dailySummary[dateKey];

                            return (
                                // <CalendarDay
                                //     key={dateKey}
                                //     date={date}
                                //     isCurrentMonth={date.getMonth() === currentMonth.getMonth()}
                                //     isToday={getDateKey(date) === getDateKey(today)}
                                //     isSelected={getDateKey(date) === getDateKey(selectedDate)}
                                //     expense={summary?.expense ?? 0}
                                //     income={summary?.income ?? 0}
                                //     onPress={setSelectedDate}
                                // />

                                <CalendarDay
                                    date={date}
                                    isCurrentMonth={date.getMonth() === currentMonth.getMonth()}
                                    isToday={getDateKey(date) === getDateKey(today)}
                                    isSelected={getDateKey(date) === getDateKey(selectedDate)}
                                    mode="transactions"
                                    transactions={dailyTransactions[dateKey] ?? []}
                                    categories={categories}
                                    onPress={handleDayPress}
                                />
                            );
                        })}
                    </View>
                ))}
            </View>
        </View>
    );
}