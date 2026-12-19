import { BACKUP_ID } from '@/config/backup';
import { getAccounts } from '@/features/account/services/account-service';
import { Account } from '@/features/account/types/account.type';
import CalendarScreen from '@/features/calendar/calendar-screen';
import { getTransactions } from '@/features/transaction/services/transaction-service';
import { Transaction } from '@/features/transaction/types/transaction.type';
import { useEffect, useState } from 'react';

export default function CalendarPage() {
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [accounts, setAccounts] = useState<Account[]>([])
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadData() {
            try {
                const transactionsData = await getTransactions(BACKUP_ID)
                const accountsData = await getAccounts(BACKUP_ID)
                setTransactions(transactionsData)
                setAccounts(accountsData)
            } catch (error) {
                console.error('Failed to load data:', error);
            } finally {
                setLoading(false);
            }
        }

        loadData();
    }, [])
    return <CalendarScreen accounts={accounts} transactions={transactions} />;
}