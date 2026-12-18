import { Chip } from '@/components/ui/chip';
import { useTheme } from '@/theme/theme-provider';
import { ScrollView, View } from 'react-native';

import { IconName } from '@/components/ui/icons';
import { useEffect, useState } from 'react';
import { getAccounts } from '../account/services/account-service';
import { Account } from '../account/types/account.type';
import { getAccountAmountByName, getTotalBalance } from '../account/utils/account.utils';
import { getTransactions } from '../transaction/services/transaction-service';
import { Transaction } from '../transaction/types/transaction.type';
import { BalanceCard } from './components/balance-card';
import { CalendarGrid } from './components/calendar-grid';
import CalendarHeader from './components/calendar-header';
import { StatusBadges } from './components/status-badges';

const CalendarScreen = () => {
    const { theme } = useTheme();

    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [accounts, setAccounts] = useState<Account[]>([]);
    const [loading, setLoading] = useState(true)

    const backupId = "dc6ecfe6-ed7c-444c-8d53-b00fe2a77c86";

    useEffect(() => {
        const fetchTransactions = async () => {
            try {
                const data = await getTransactions(backupId);
                setTransactions(data);
            } catch (error) {
                console.error('Failed to fetch transactions: ', error);
            } finally {
                setLoading(false)
            }
        };
        const fetchAccounts = async () => {
            try {
                const data = await getAccounts(backupId);
                setAccounts(data);
            } catch (error) {
                console.error('Failed to fetch accounts: ', error);
            } finally {
                setLoading(false)
            }
        };

        fetchAccounts();
        fetchTransactions();
    }, [backupId])


    return (
        <ScrollView
            style={{ backgroundColor: theme.background }}
            className="w-full flex-1"
            contentContainerClassName="pb-8"
        >
            <CalendarHeader />
            <StatusBadges todayExpense={140000} streak={2} />
            <BalanceCard totalBalance={getTotalBalance(accounts)} bankBalance={getAccountAmountByName(accounts, 'bank')} cashBalance={123213123} />

            {/* Account chips */}
            <View className="mx-4 mt-6 flex-row gap-4">
                <Chip label="All" variant="outlined" size="md" leftIcon="gallery" selected />
                {accounts.map(item => (
                    <Chip
                        key={item.id}
                        label={item.name}
                        variant="outlined"
                        size="md"
                        leftIcon={item.icon as IconName}
                    />
                ))}
            </View>

            <CalendarGrid transactions={transactions} />
        </ScrollView>
    );
};

export default CalendarScreen;