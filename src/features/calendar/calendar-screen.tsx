import { useLanguage } from '@/language';
import { usePullToRefresh } from '@/components/ui/use-pull-to-refresh';
import { PinnedBudgets } from '@/features/budget/components/pinned-budgets';
import type { Category } from '@/features/category/types/category.type';
import { Chip } from '@/components/ui/chip';
import { useTheme } from '@/theme/theme-provider';
import { ScrollView, View } from 'react-native';

import { FloatingButton } from '@/components/ui/floating-button';
import { IconName } from '@/components/ui/icons';
import { useMemo, useState } from 'react';
import { Account } from '../account/types/account.type';
import { getTotalBalance } from '../account/utils/account.utils';
import { Transaction } from '../transaction/types/transaction.type';
import { getTodayExpense } from '../transaction/utils/transaction-statistic';
import { getTransactionStreak } from '../transaction/utils/transaction-streak';
import { BalanceCard } from './components/balance-card';
import { CalendarGrid } from './components/calendar-grid';
import CalendarHeader from './components/calendar-header';
import { StatusBadges } from './components/status-badges';

type CalendarProp = {
    transactions: Transaction[],
    categories: Category[],
    accounts: Account[],
    isLoading?: boolean
}
const CalendarScreen = ({ categories, transactions, accounts, isLoading }: CalendarProp) => {
    const { t } = useLanguage();
    const { theme } = useTheme();
    const refreshControl = usePullToRefresh('accounts', 'transactions', 'categories', 'budgets');

    const totalBalance = getTotalBalance(accounts);
    const bank = accounts.find(account => account.name.toLowerCase() === 'bank');
    const streak = getTransactionStreak(transactions);
    const todayExpense = getTodayExpense(transactions);
    const [choice, setSelectedAccountId] = useState<string | null>(null);
    const selectedAccountId = accounts.some(account => account.id === choice) ? choice : null;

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
            <ScrollView alwaysBounceVertical refreshControl={refreshControl}
                style={{ backgroundColor: theme.background }}
                className="flex-1"
                contentContainerClassName="pb-28"
            >
                <CalendarHeader />
                <StatusBadges todayExpense={todayExpense} streak={streak} />
                <BalanceCard totalBalance={totalBalance} bankBalance={bank?.initialBalance} />

                <PinnedBudgets transactions={transactions} categories={categories} />

                {/* Account chips */}
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    className="mt-6"
                    contentContainerClassName="px-4 gap-3"
                >
                    <Chip
                        label={t("All")}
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

                <CalendarGrid accountId={selectedAccountId} categories={categories} transactions={filteredTransactions} />
            </ScrollView>

            <FloatingButton label="+" />
        </View>
    );
};

export default CalendarScreen;