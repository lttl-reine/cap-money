import { BACKUP_ID } from '@/config/backup';
import BudgetScreen from '@/features/budget/budget-screen';
import { getBudgets } from '@/features/budget/services/budget-service';
import { Budget } from '@/features/budget/types/budget.type';
import { getCategories } from '@/features/category/services/category-service';
import { Category } from '@/features/category/types/category.type';
import { getTransactions } from '@/features/transaction/services/transaction-service';
import { Transaction } from '@/features/transaction/types/transaction.type';
import { useEffect, useState } from 'react';

export default function BudgetPage() {
    const [budgets, setBudgets] = useState<Budget[]>([]);
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [categories, setCategories] = useState<Category[]>([])
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadData() {
            try {
                const budgetsData = await getBudgets(BACKUP_ID);
                setBudgets(budgetsData);

                const transactionsData = await getTransactions(BACKUP_ID)
                const categoriesData = await getCategories(BACKUP_ID)
                setTransactions(transactionsData)
                setCategories(categoriesData)
            } catch (error) {
                console.error('Failed to load data:', error);
            } finally {
                setLoading(false);
            }
        }

        loadData();
    }, []);
    return <BudgetScreen transactions={transactions} categories={categories} budgets={budgets} />;
}