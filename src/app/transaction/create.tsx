import { BACKUP_ID } from '@/config/backup';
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
    const [loading, setLoading] = useState(true);

    const [selectedAccount, setSelectedAccount] = useState<Account | null>(null);
    const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);

    useEffect(() => {
        async function loadData() {
            try {
                const accountsData = await getAccounts(BACKUP_ID);
                setAccounts(accountsData);
                const categoriesData = await getCategories(BACKUP_ID);
                setCategories(categoriesData)
            } catch (error) {
                console.error('Failed to load data:', error);
            } finally {
                setLoading(false);
            }
        }

        loadData();
    }, []);

    return (
        <CreateTransactionScreen
            accountName={selectedAccount?.name ?? 'Select account'}
            categoryName={selectedCategory?.name ?? 'Select category'}
            amountText="150.000 ₫"
            onPressAccount={() => {
                // Mở Account Selector
            }}
            onPressCategory={() => {
                // Mở Category Selector
            }}
            onCancel={() => router.back()}
            onConfirm={(data) => {
                console.log({
                    ...data,
                    accountId: selectedAccount?.id,
                    categoryId: selectedCategory?.id,
                });
            }}
        />
    );
}