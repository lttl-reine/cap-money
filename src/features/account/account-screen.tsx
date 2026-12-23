import { useLanguage } from '@/language';
import { Button } from '@/components/ui/button';
import { isValidIcon } from '@/components/ui/icons';
import { SegmentedControl } from '@/components/ui/segmented-control';
import { usePullToRefresh } from '@/components/ui/use-pull-to-refresh';
import { useTheme } from '@/theme/theme-provider';
import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import DraggableFlatList from 'react-native-draggable-flatlist';
import { getDateRange } from '../statistic/utils/statistic-date';
import { filterTransactions, getTransactionSummary } from '../statistic/utils/statistic-utils';
import { Transaction } from '../transaction/types/transaction.type';
import { AccountOverview } from './components/account-overview';
import { AccountRow } from './components/account-row';
import { Account } from './types/account.type';
import { getTotalBalance } from './utils/account.utils';


const navOptions = [
    { label: 'Month', value: 'month' },
    { label: 'Year', value: 'year' },
    { label: 'All', value: 'all' },
] as const;

type Period = typeof navOptions[number]['value'];

type AccountProp = {
    accounts: Account[];
    transactions: Transaction[];
    isLoading?: boolean;
    onDeleteAccount: (id: string) => void;
    onReorderAccounts: (accounts: Account[]) => void;
};

const AccountScreen = ({
    accounts,
    transactions,
    isLoading,
    onDeleteAccount,
    onReorderAccounts,
}: AccountProp) => {
    const { t } = useLanguage();
    const { theme } = useTheme();
    const refreshControl = usePullToRefresh('accounts', 'transactions');
    const [selectedPeriod, setSelectedPeriod] = useState<Period>('month');

    const [currentMonth, setCurrentMonth] = useState(
        () => new Date(new Date().getFullYear(), new Date().getMonth(), 1),
    );

    const totalBalance = getTotalBalance(accounts);
    const { income: totalIncome, expense: totalExpense } = useMemo(() => {
        const included = new Set(accounts.filter(a => a.includeInTotal).map(a => a.id));
        const range = getDateRange(selectedPeriod, currentMonth);
        return getTransactionSummary(filterTransactions(transactions, range)
            .filter(item => included.has(item.accountId)));
    }, [accounts, transactions, selectedPeriod, currentMonth]);

    return (
        <DraggableFlatList alwaysBounceVertical refreshControl={refreshControl}
            data={accounts}
            keyExtractor={item => item.id}
            onDragEnd={({ data }) => onReorderAccounts(data)}
            activationDistance={8}
            containerStyle={{ flex: 1, backgroundColor: theme.background }}
            contentContainerStyle={{
                paddingHorizontal: 16,
                paddingBottom: 32,
                paddingTop: 0,
            }}
            ListHeaderComponent={
                <>
                    <SegmentedControl
                        options={navOptions.map(item => ({ ...item, label: t(item.label) }))}
                        value={selectedPeriod}
                        onChange={setSelectedPeriod}
                        size="sm"
                        fullWidth
                        className="mb-4"
                    />

                    <AccountOverview
                        totalBalance={totalBalance}
                        totalIncome={totalIncome}
                        totalExpense={totalExpense}
                        month={currentMonth}
                        onMonthChange={setCurrentMonth}
                    />

                    <View className="flex-row mt-4 gap-2">
                        <View className="flex-1">
                            <Button
                                title={t("Transfer Money")}
                                onPress={() => router.push('/account/transfer')}
                                leftIcon="arrowLeftRight"
                                variant="secondary"
                            />
                        </View>

                        <View className="flex-1">
                            <Button
                                title={t("Accounts")}
                                onPress={() => router.push('/account/create')}
                                leftIcon="plus"
                                variant="primary"
                            />
                        </View>
                    </View>

                    <Text
                        style={{ color: theme.text }}
                        className="text-2xl font-bold mt-4"
                    >
                        {t("Accounts")}
                    </Text>
                </>
            }
            ListEmptyComponent={
                isLoading ? (
                    <ActivityIndicator color={theme.primary} className="mt-8" />
                ) : (
                    <Text
                        style={{ color: theme.textMuted }}
                        className="text-center mt-8"
                    >
                        {t("No accounts yet")}
                    </Text>
                )
            }
            renderItem={({ item, drag, isActive }) => (
                <AccountRow
                    id={item.id}
                    name={item.name}
                    amount={item.initialBalance}
                    icon={
                        item.icon && isValidIcon(item.icon)
                            ? item.icon
                            : 'bank'
                    }
                    iconColor={item.colorHex}
                    onDelete={onDeleteAccount}
                    onDrag={drag}
                    isActive={isActive}
                />
            )}
        />
    );
};

export default AccountScreen;