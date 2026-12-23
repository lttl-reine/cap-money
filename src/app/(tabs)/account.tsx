import { useLanguage } from '@/language';
import { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '@/theme/theme-provider';
import { AccountTabs, type AccountTab } from '@/features/account/components/account-tabs';
import LoanScreen from '@/features/loan/loan-screen';
import TransferHistoryScreen from '@/features/account/transfer-history-screen';
import { QueryState, RefreshNotice } from '@/components/ui/query-state';
import { useAccounts } from '@/features/account/hooks/use-accounts';
import { useTransactions } from '@/features/transaction/hooks/use-transactions';
import AccountScreen from '@/features/account/account-screen';
import { useDeleteAccount } from '@/features/account/hooks/use-delete-account';
import { useReorderAccounts } from '@/features/account/hooks/use-reorder-accounts';
import { Alert } from 'react-native';

export default function AccountPage() {
    const [tab, setTab] = useState<AccountTab>('accounts');
    const { theme } = useTheme();
    return (
        <SafeAreaView edges={['top']} className="flex-1" style={{ backgroundColor: theme.background }}>
            <AccountTabs value={tab} onChange={setTab} />
            {tab === 'accounts' ? <Accounts /> : tab === 'loans' ? <LoanScreen /> : <TransferHistoryScreen />}
        </SafeAreaView>
    );
}

function Accounts() {
    const { t } = useLanguage();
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
                    onError: () => Alert.alert(t("Could not delete the account")),
                })}
                onReorderAccounts={items => reorder.mutate(items, {
                    onError: () => Alert.alert(t("Could not save account order")),
                })}
            />
        </>
    );
}
