import { QueryState, RefreshNotice } from '@/components/ui/query-state';
import { useAccounts } from '@/features/account/hooks/use-accounts';
import { useTransactions } from '@/features/transaction/hooks/use-transactions';
import AccountScreen from '@/features/account/account-screen';
import { useDeleteAccount } from '@/features/account/hooks/use-delete-account';
import { useReorderAccounts } from '@/features/account/hooks/use-reorder-accounts';
import { Alert } from 'react-native';

export default function AccountPage() {
    const accounts = useAccounts();
    const transactions = useTransactions();
    const remove = useDeleteAccount();
    const reorder = useReorderAccounts();
    if (!accounts.data || !transactions.data) {
        return <QueryState queries={[accounts, transactions]} />;
    }

    return (
        <>
            <RefreshNotice queries={[accounts, transactions]} />
            <AccountScreen
                accounts={reorder.isPending ? reorder.variables : accounts.data}
                transactions={transactions.data}
                isLoading={false}
                onDeleteAccount={id => remove.mutate(id, {
                    onError: () => Alert.alert('Không thể xóa tài khoản'),
                })}
                onReorderAccounts={items => reorder.mutate(items, {
                    onError: () => Alert.alert('Không thể lưu thứ tự tài khoản'),
                })}
            />
        </>
    );
}
