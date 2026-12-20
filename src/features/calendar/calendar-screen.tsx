import { Chip } from '@/components/ui/chip';
import { useTheme } from '@/theme/theme-provider';
import { ScrollView, View } from 'react-native';

import { FloatingButton } from '@/components/ui/floating-button';
import { IconName } from '@/components/ui/icons';
import { useMemo, useState } from 'react';
import { Account } from '../account/types/account.type';
import { getAccountAmountByName, getTotalBalance } from '../account/utils/account.utils';
import { Transaction } from '../transaction/types/transaction.type';
import { getTodayExpense } from '../transaction/utils/transaction-statistic';
import { getTransactionStreak } from '../transaction/utils/transaction-streak';
import { BalanceCard } from './components/balance-card';
import { CalendarGrid } from './components/calendar-grid';
import CalendarHeader from './components/calendar-header';
import { StatusBadges } from './components/status-badges';

type CalendarProp = {
    transactions: Transaction[],
    accounts: Account[],
    isLoading?: boolean
}
const CalendarScreen = ({ transactions, accounts, isLoading }: CalendarProp) => {
    const { theme } = useTheme();

    const streak = getTransactionStreak(transactions);
    const todayExpense = getTodayExpense(transactions);
    const [selectedAccountId, setSelectedAccountId] = useState<string | null>(null);

    const filteredTransactions = useMemo(() => {
        if (!selectedAccountId) {
            return transactions;
        }

        return transactions.filter(
            transaction => transaction.accountId === selectedAccountId,
        );
    }, [transactions, selectedAccountId]);


    return (
        <View
            className="flex-1 relative"
            style={{ backgroundColor: theme.background }}
        >
            <ScrollView
                style={{ backgroundColor: theme.background }}
                className="flex-1"
                contentContainerClassName="pb-8"
            >
                <CalendarHeader />
                <StatusBadges todayExpense={todayExpense} streak={streak} />
                <BalanceCard totalBalance={getTotalBalance(accounts)} bankBalance={getAccountAmountByName(accounts, 'bank')} cashBalance={123213123} />

                {/* Account chips */}
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    className="mt-6"
                    contentContainerClassName="px-4 gap-3"
                >
                    <Chip
                        label="All"
                        variant="outlined"
                        size="md"
                        leftIcon="gallery"
                        selected={selectedAccountId === null}
                        onPress={() => setSelectedAccountId(null)}
                    />

                    {accounts.map(item => (
                        <Chip
                            key={item.id}
                            label={item.name}
                            variant="outlined"
                            size="md"
                            leftIcon={item.icon as IconName}
                            selected={selectedAccountId === item.id}
                            onPress={() => setSelectedAccountId(item.id)}
                        />
                    ))}
                </ScrollView>

                <CalendarGrid transactions={filteredTransactions} />
            </ScrollView>

            <FloatingButton label="+" />
        </View>
    );
};

export default CalendarScreen;