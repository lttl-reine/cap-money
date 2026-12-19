import { BACKUP_ID } from '@/config/backup';
import AccountScreen from '@/features/account/account-screen';
import { getAccounts } from '@/features/account/services/account-service';
import { Account } from '@/features/account/types/account.type';
import { useEffect, useState } from 'react';

export default function AccountPage() {
    const [accounts, setAccounts] = useState<Account[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadData() {
            try {
                const accountsData = await getAccounts(BACKUP_ID);
                setAccounts(accountsData);
            } catch (error) {
                console.error('Failed to load data:', error);
            } finally {
                setLoading(false);
            }
        }

        loadData();
    }, []);
    return <AccountScreen accounts={accounts} />;
}