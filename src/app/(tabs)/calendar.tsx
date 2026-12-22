import { QueryState, RefreshNotice } from '@/components/ui/query-state';
import { useAccounts } from '@/features/account/hooks/use-accounts';
import { useTransactions } from '@/features/transaction/hooks/use-transactions';
import { useCategories } from '@/features/category/hooks/use-categories';
import CalendarScreen from '@/features/calendar/calendar-screen';

export default function CalendarPage() {
    const accounts = useAccounts();
    const transactions = useTransactions();
    const categories = useCategories();
    if (!accounts.data || !transactions.data || !categories.data) {
        return <QueryState queries={[accounts, transactions, categories]} />;
    }

    return (
        <>
            <RefreshNotice queries={[accounts, transactions, categories]} />
            <CalendarScreen
                accounts={accounts.data}
                transactions={transactions.data}
                categories={categories.data}
            />
        </>
    );
}
