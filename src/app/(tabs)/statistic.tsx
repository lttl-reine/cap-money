import { BACKUP_ID } from '@/config/backup';
import { getAccounts } from '@/features/account/services/account-service';
import { Account } from '@/features/account/types/account.type';
import { getCategories } from '@/features/category/services/category-service';
import { Category } from '@/features/category/types/category.type';
import StatisticScreen from '@/features/statistic/statistic-screen';
import { getTransactions } from '@/features/transaction/services/transaction-service';
import { Transaction } from '@/features/transaction/types/transaction.type';
import { useEffect, useState } from 'react';

export default function StatisticPage() {
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [accounts, setAccounts] = useState<Account[]>([])
    const [categories, setCategories] = useState<Category[]>([])
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadData() {
            try {
                const transactionsData = await getTransactions(BACKUP_ID)
                const accountsData = await getAccounts(BACKUP_ID)
                const categoriesData = await getCategories(BACKUP_ID)
                setTransactions(transactionsData)
                setAccounts(accountsData)
                setCategories(categoriesData)
            } catch (error) {
                console.error('Failed to load data:', error);
            } finally {
                setLoading(false);
            }
        }

        loadData();
    }, [])
    return <StatisticScreen accounts={accounts} transactions={transactions} categories={categories} isLoading={loading} />;
}