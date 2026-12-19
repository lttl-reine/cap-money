import { getAccounts } from '@/features/account/services/account-service';
import { Account } from '@/features/account/types/account.type';
import { getCategories } from '@/features/category/services/category-service';
import { Category } from '@/features/category/types/category.type';
import CreateTransactionScreen from '@/features/transaction/create-transaction-screen';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';

export default function TransactionCreatePage() {
    const [accounts, setAccounts] = useState<Account[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);

    useEffect(() => {
        async function loadData() {
            const [accountData, categoryData] = await Promise.all([
                getAccounts(),
                getCategories(),
            ]);

            setAccounts(accountData);
            setCategories(categoryData);
        }

        loadData();
    }, []);

    return (
        <CreateTransactionScreen
            accounts={accounts}
            categories={categories}
            onCancel={() => router.back()}
            onConfirm={(data) => {
                console.log(data);
            }}
        />
    );
}