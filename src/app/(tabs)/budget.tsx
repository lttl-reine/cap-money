import { BACKUP_ID } from '@/config/backup';
import BudgetScreen from '@/features/budget/budget-screen';
import { getBudgets } from '@/features/budget/services/budget-service';
import { Budget } from '@/features/budget/types/budget.type';
import { useEffect, useState } from 'react';

export default function BudgetPage() {
    const [budgets, setBudgets] = useState<Budget[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadData() {
            try {
                const budgetsData = await getBudgets(BACKUP_ID);
                setBudgets(budgets);
            } catch (error) {
                console.error('Failed to load data:', error);
            } finally {
                setLoading(false);
            }
        }

        loadData();
    }, []);
    return <BudgetScreen budgets={budgets} />;
}