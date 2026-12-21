import { BACKUP_ID } from '@/config/backup';
import AccountScreen from '@/features/account/account-screen';
import {
    deleteAccount,
    getAccounts,
    updateAccountOrder,
} from '@/features/account/services/account-service';
import { Account } from '@/features/account/types/account.type';
import { getTransactions } from '@/features/transaction/services/transaction-service';
import { Transaction } from '@/features/transaction/types/transaction.type';
import { useCallback, useEffect, useState } from 'react';

export default function AccountPage() {
    const [accounts, setAccounts] = useState<Account[]>([]);
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [loading, setLoading] = useState(true);

    // Load accounts
    const loadData = useCallback(async () => {
        try {
            setLoading(true);

            const [accountsData, transactionsData] = await Promise.all([
                getAccounts(BACKUP_ID),
                getTransactions(BACKUP_ID),
            ]);

            setAccounts(accountsData);
            setTransactions(transactionsData);
        } catch (error) {
            console.error('Failed to load account data:', error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadData();
    }, [loadData]);

    // Delete account
    const handleDeleteAccount = async (accountId: string) => {
        try {
            await deleteAccount(BACKUP_ID, accountId);

            setAccounts(current =>
                current.filter(account => account.id !== accountId),
            );
        } catch (error) {
            console.error('Failed to delete account:', error);
        }
    };

    // Reorder accounts
    const handleReorderAccounts = async (
        reorderedAccounts: Account[],
    ) => {
        const previousAccounts = accounts;

        setAccounts(reorderedAccounts);

        try {
            await updateAccountOrder(BACKUP_ID, reorderedAccounts);
        } catch (error) {
            console.error('Failed to update account order:', error);

            setAccounts(previousAccounts);
        }
    };

    return (
        <AccountScreen
            accounts={accounts}
            transactions={transactions}
            isLoading={loading}
            onDeleteAccount={handleDeleteAccount}
            onReorderAccounts={handleReorderAccounts}
        />
    );
}