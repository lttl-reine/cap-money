import { Chip } from '@/components/ui/chip';
import { useTheme } from '@/theme/theme-provider';
import { ScrollView, View } from 'react-native';

import { BalanceCard } from './components/balance-card';
import { CalendarGrid } from './components/calendar-grid';
import CalendarHeader from './components/calendar-header';
import { StatusBadges } from './components/status-badges';
import { Transaction } from './type';

// Dữ liệu giả để chạy thử, thay bằng dữ liệu thật khi có API/store
const MOCK_TRANSACTIONS: Transaction[] = [
    { id: '1', date: '2026-12-13', amount: 140000, type: 'expense' },
    { id: '2', date: '2026-12-05', amount: 1129321, type: 'income' },
    { id: '3', date: '2026-12-02', amount: 320000, type: 'expense' },
];

const CalendarScreen = () => {
    const { theme } = useTheme();

    return (
        <ScrollView
            style={{ backgroundColor: theme.background }}
            className="w-full flex-1"
            contentContainerClassName="pb-8"
        >
            <CalendarHeader />
            <StatusBadges todayExpense={140000} streak={2} />
            <BalanceCard totalBalance={123213123} bankBalance={123213123} cashBalance={123213123} />

            {/* Account chips */}
            <View className="mx-4 mt-6 flex-row gap-4">
                <Chip label="All" variant="outlined" size="md" leftIcon="gallery" selected />
            </View>

            <CalendarGrid transactions={MOCK_TRANSACTIONS} />
        </ScrollView>
    );
};

export default CalendarScreen;