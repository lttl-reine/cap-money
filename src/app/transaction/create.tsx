import { BACKUP_ID } from '@/config/backup';
import { getAccounts } from '@/features/account/services/account-service';
import { Account } from '@/features/account/types/account.type';
import { getCategories } from '@/features/category/services/category-service';
import { Category } from '@/features/category/types/category.type';
import CreateTransactionScreen from '@/features/transaction/create-transaction-screen';
import { createTransaction } from '@/features/transaction/services/transaction-service';
import { TransactionType } from '@/features/transaction/types/transaction.type';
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

    const handleCreateTransaction = async (data: {
        type: TransactionType;
        amount: number;
        accountId: string;
        categoryId: string;
        date: Date;
        details: string;
    }) => {
        try {
            const selectedCategory = categories.find(
                category => category.id === data.categoryId,
            );

            if (!selectedCategory) {
                throw new Error('Category not found');
            }

            await createTransaction(BACKUP_ID, {
                accountId: data.accountId,
                amount: data.amount,
                category: selectedCategory.name,
                customCategoryId: data.categoryId,
                date: data.date.getTime(),
                type: data.type,
                note: data.details,
                photoPath: null,
                latitude: null,
                longitude: null,
                recurringTransactionId: null,
            });

            router.back();

        } catch (error) {
            console.error('Failed to create transaction:', error);
        }
    };

    return (
        <CreateTransactionScreen
            accounts={accounts}
            categories={categories}
            onConfirm={handleCreateTransaction}
            onCancel={() => router.back()}
        />
    );
}