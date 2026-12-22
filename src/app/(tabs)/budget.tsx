import { QueryState, RefreshNotice } from '@/components/ui/query-state';
import { useBudgets } from '@/features/budget/hooks/use-budgets';
import { useTransactions } from '@/features/transaction/hooks/use-transactions';
import { useCategories } from '@/features/category/hooks/use-categories';
import BudgetScreen from '@/features/budget/budget-screen';

export default function BudgetPage() {
    const budgets = useBudgets();
    const transactions = useTransactions();
    const categories = useCategories();
    if (!budgets.data || !transactions.data || !categories.data) {
        return <QueryState queries={[budgets, transactions, categories]} />;
    }

    return (
        <>
            <RefreshNotice queries={[budgets, transactions, categories]} />
            <BudgetScreen
                budgets={budgets.data}
                transactions={transactions.data}
                categories={categories.data}
            />
        </>
    );
}
