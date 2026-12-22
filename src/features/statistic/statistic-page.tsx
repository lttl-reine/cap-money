import { QueryState, RefreshNotice } from '@/components/ui/query-state';
import { useAccounts } from '@/features/account/hooks/use-accounts';
import { useTransactions } from '@/features/transaction/hooks/use-transactions';
import { useCategories } from '@/features/category/hooks/use-categories';
import StatisticScreen from '@/features/statistic/statistic-screen';

export default function StatisticPage() {
    const accounts = useAccounts();
    const transactions = useTransactions();
    const categories = useCategories();
    if (!accounts.data || !transactions.data || !categories.data) {
        return <QueryState queries={[accounts, transactions, categories]} />;
    }

    return (
        <>
            <RefreshNotice queries={[accounts, transactions, categories]} />
            <StatisticScreen
                accounts={accounts.data}
                transactions={transactions.data}
                categories={categories.data}
                isLoading={false}
            />
        </>
    );
}
