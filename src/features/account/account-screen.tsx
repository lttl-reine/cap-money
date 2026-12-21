import { Button } from '@/components/ui/button';
import { AppIcon, isValidIcon } from '@/components/ui/icons';
import { SegmentedControl } from '@/components/ui/segmented-control';
import { useTheme } from '@/theme/theme-provider';
import { useMemo, useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import DraggableFlatList from 'react-native-draggable-flatlist';
import { Transaction } from '../transaction/types/transaction.type';
import { AccountOverview } from './components/account-overview';
import { AccountRow } from './components/account-row';
import { Account } from './types/account.type';


const navOptions = [
    { label: 'Tháng', value: 'month' },
    { label: 'Năm', value: 'year' },
    { label: 'Tất cả', value: 'all' },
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
    const { theme } = useTheme();
    const today = useMemo(() => new Date(), []);


    // can i reuse data from calendar screen instead of calculate agian
    const [selectedPeriod, setSelectedPeriod] = useState<Period>('month');

    const [currentMonth, setCurrentMonth] = useState(
        () => new Date(new Date().getFullYear(), new Date().getMonth(), 1),
    );

    const { totalIncome, totalExpense, totalBalance } = useMemo(() => {
        const startOfMonth = new Date(
            currentMonth.getFullYear(),
            currentMonth.getMonth(),
            1,
        );

        const startOfNextMonth = new Date(
            currentMonth.getFullYear(),
            currentMonth.getMonth() + 1,
            1,
        );

        const startOfYear = new Date(currentMonth.getFullYear(), 0, 1);

        const startOfNextYear = new Date(currentMonth.getFullYear() + 1, 0, 1);

        const includedAccountIds = new Set(
            accounts
                .filter(account => account.includeInTotal)
                .map(account => account.id),
        );

        const filteredTransactions = transactions.filter(transaction => {
            if (!includedAccountIds.has(transaction.accountId)) return false;

            const date = new Date(transaction.date);

            if (selectedPeriod === 'month') {
                return date >= startOfMonth && date < startOfNextMonth;
            }

            if (selectedPeriod === 'year') {
                return date >= startOfYear && date < startOfNextYear;
            }

            return true;
        });

        const totalIncome = filteredTransactions.reduce(
            (sum, transaction) =>
                transaction.type === 'INCOME' ? sum + transaction.amount : sum,
            0,
        );

        const totalExpense = filteredTransactions.reduce(
            (sum, transaction) =>
                transaction.type === 'EXPENSE' ? sum + transaction.amount : sum,
            0,
        );

        // Số dư hiện tại: dùng toàn bộ giao dịch, không phụ thuộc kỳ đang chọn.
        const allIncludedTransactions = transactions.filter(transaction =>
            includedAccountIds.has(transaction.accountId),
        );

        const initialBalance = accounts
            .filter(account => account.includeInTotal)
            .reduce((sum, account) => sum + account.initialBalance, 0);

        const balanceChanges = allIncludedTransactions.reduce(
            (sum, transaction) => {
                if (transaction.type === 'INCOME') return sum + transaction.amount;
                if (transaction.type === 'EXPENSE') return sum - transaction.amount;
                return sum;
            },
            0,
        );

        return {
            totalIncome,
            totalExpense,
            totalBalance: initialBalance,
        };
    }, [accounts, transactions, selectedPeriod, currentMonth]);

    return (
        <DraggableFlatList
            data={accounts}
            keyExtractor={item => item.id}
            onDragEnd={({ data }) => onReorderAccounts(data)}
            activationDistance={8}
            containerStyle={{ flex: 1, backgroundColor: theme.background }}
            contentContainerStyle={{
                paddingHorizontal: 16,
                paddingBottom: 32,
                paddingTop: 48,
            }}
            ListHeaderComponent={
                <>
                    {/* 3 options */}
                    <View className="flex-row gap-3 mt-8">
                        <View
                            style={{ backgroundColor: theme.primary }}
                            className="flex-1 basis-0 min-w-0 rounded-2xl items-center justify-center gap-2 p-4"
                        >
                            <AppIcon name="walletCard" color={theme.text} size={24} />
                            <Text style={{ color: theme.text }} className="text-sm font-bold">
                                Tài khoản
                            </Text>
                        </View>

                        <View
                            style={{ backgroundColor: theme.surface }}
                            className="flex-1 basis-0 min-w-0 rounded-2xl items-center justify-center gap-2 p-4"
                        >
                            <AppIcon name="fileSpreadsheet" color={theme.primary} size={24} />
                            <Text style={{ color: theme.text }} className="text-sm">
                                Khoản vay
                            </Text>
                        </View>

                        <View
                            style={{ backgroundColor: theme.surface }}
                            className="flex-1 basis-0 min-w-0 rounded-2xl items-center justify-center gap-2 p-4"
                        >
                            <AppIcon name="arrowLeftRight" color={theme.primary} size={24} />
                            <Text numberOfLines={1} style={{ color: theme.text }} className="text-xs">
                                Lịch sử chuyển khoản
                            </Text>
                        </View>
                    </View>

                    <SegmentedControl
                        options={navOptions}
                        value={selectedPeriod}
                        onChange={setSelectedPeriod}
                        size="sm"
                        fullWidth
                        className="mt-8 mb-4"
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
                                title="Chuyển tiền"
                                leftIcon="arrowLeftRight"
                                variant="secondary"
                            />
                        </View>

                        <View className="flex-1">
                            <Button
                                title="Tài khoản"
                                leftIcon="plus"
                                variant="primary"
                            />
                        </View>
                    </View>

                    <Text
                        style={{ color: theme.text }}
                        className="text-2xl font-bold mt-4"
                    >
                        Tài khoản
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
                        Chưa có tài khoản nào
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