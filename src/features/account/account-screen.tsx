import { Button } from '@/components/ui/button';
import { AppIcon, isValidIcon } from '@/components/ui/icons';
import { SegmentedControl } from '@/components/ui/segmented-control';
import { useTheme } from '@/theme/theme-provider';
import { useEffect, useMemo, useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { AccountOverview } from './components/account-overview';
import { AccountRow } from './components/account-row';
import { getAccounts } from './services/account-service';
import { Account } from './types/account.type';


const navOptions = [
    { label: 'Tháng', value: 'month' },
    { label: 'Năm', value: 'year' },
    { label: 'Tất cả', value: 'all' },
] as const;

type Period = typeof navOptions[number]['value'];


const AccountScreen = () => {
    const { theme } = useTheme();

    const [selectedPeriod, setSelectedPeriod] = useState<Period>('month');

    const today = useMemo(() => new Date(), []);
    const [currentMonth, setCurrentMonth] = useState(
        new Date(today.getFullYear(), today.getMonth(), 1),
    );

    // get account info
    const [accounts, setAccounts] = useState<Account[]>([]);
    const [loading, setLoading] = useState(true)

    const backupId = "dc6ecfe6-ed7c-444c-8d53-b00fe2a77c86";

    useEffect(() => {
        const fetchAccounts = async () => {
            try {
                const data = await getAccounts(backupId);
                setAccounts(data);
            } catch (error) {
                console.error('Failed to fetch accounts: ', error);
            } finally {
                setLoading(false)
            }
        };

        fetchAccounts();
    }, [backupId])

    // total amount
    const totalBalance = accounts.reduce((total, account) => {
        if (!account.includeInTotal) return total;

        return total + account.initialBalance
    }, 0);

    return (
        <ScrollView
            style={{ backgroundColor: theme.background }}
            className="flex-1"
            contentContainerClassName="px-4 pb-8 pt-12"
        >
            {/* 3 options */}
            <View className="flex-row gap-3 mt-8 ">
                {/* Account */}
                <View
                    style={{ backgroundColor: theme.primary }}
                    className="flex-1 basis-0 min-w-0 rounded-2xl items-center justify-center gap-2 p-4 "
                    onLayout={(e) => console.log('total', e.nativeEvent.layout.width, e.nativeEvent.layout.height)}>
                    <AppIcon name="walletCard" color={theme.text} size={24} />

                    <Text style={{ color: theme.text }} className="text-sm font-bold">
                        Tài khoản
                    </Text>
                </View>

                {/* Loan */}
                <View
                    style={{ backgroundColor: theme.surface }}
                    className="flex-1 basis-0 min-w-0 rounded-2xl items-center justify-center gap-2 p-4 "
                    onLayout={(e) => console.log('total', e.nativeEvent.layout.width, e.nativeEvent.layout.height)}>
                    <AppIcon name="fileSpreadsheet" color={theme.primary} size={24} />


                    <Text style={{ color: theme.text }} className="text-sm">
                        Khoản vay
                    </Text>
                </View>

                {/* Transfer history */}
                <View
                    style={{ backgroundColor: theme.surface }}
                    className="flex-1 basis-0 min-w-0 rounded-2xl items-center justify-center gap-2 p-4"
                    onLayout={(e) => console.log('total', e.nativeEvent.layout.width, e.nativeEvent.layout.height)}>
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
            <AccountOverview amount={totalBalance} />

            <View className="flex-row mt-4 gap-2">
                <View className="flex-1">
                    <Button title="Chuyển tiền" leftIcon="arrowLeftRight" variant='secondary' />
                </View>

                <View className="flex-1">
                    <Button title="Tài khoản" leftIcon="plus" variant='primary' />
                </View>
            </View>


            <Text
                style={{
                    color: theme.text
                }}
                className='text-2xl font-bold mt-4'>
                Tai khoan
            </Text>

            <View>
                {accounts.map(item => (
                    <AccountRow
                        key={item.id}
                        name={item.name}
                        amount={item.initialBalance}
                        icon={item.icon && isValidIcon(item.icon)
                            ? item.icon
                            : 'bank'}
                        iconColor={item.colorHex}
                    />

                ))}
            </View>
        </ScrollView>
    );
};

export default AccountScreen;