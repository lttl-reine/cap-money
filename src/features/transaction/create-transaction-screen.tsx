import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLanguage } from '@/language';
import type { Transaction } from './types/transaction.type';

import { useMemo, useState } from 'react';
import {
    Alert, ScrollView, View
} from 'react-native';


import { isValidIcon } from '@/components/ui/icons';
import { DropdownItem } from '@/components/ui/select-dropdown';
import { useTheme } from '@/theme/theme-provider';
import { normalizeColor } from '@/utils/color';
import { Account } from '../account/types/account.type';
import { Category } from '../category/types/category.type';
import { TransactionHeroCard } from './components/category-hero-card';
import { TransactionDatePicker } from './components/transaction-date-picker';
import { TransactionFormActions } from './components/transaction-form-actions';
import { TransactionSelectors } from './components/transaction-selectors';
import { TransactionTypeSelector } from './components/transaction-type-selector';

type TransactionType = 'EXPENSE' | 'INCOME';

type CreateTransactionScreenProps = {
    accounts: Account[];
    categories: Category[];
    initial?: Transaction;
    imageUri?: string | null;

    saving?: boolean;
    onConfirm: (data: {
        type: TransactionType;
        amount: number;
        accountId: string;
        categoryId: string;
        date: Date;
        details: string;
    }) => void;

    onCancel: () => void;
};

export default function CreateTransactionScreen({
    accounts,
    categories,
    initial,
    imageUri,
    onCancel,
    saving,
    onConfirm,
}: CreateTransactionScreenProps) {
    const { t } = useLanguage();
    const { theme } = useTheme();
    const insets = useSafeAreaInsets();

    // Transaction state
    const [type, setType] = useState<TransactionType>(initial?.type ?? 'EXPENSE');
    const [amount, setAmount] = useState(initial ? String(initial.amount) : '');
    const [date, setDate] = useState(() => new Date(initial?.date ?? Date.now()));
    const [details, setDetails] = useState(initial?.note ?? '');

    // Selected items
    const [accountChoice, setSelectedAccountId] = useState(initial?.accountId ?? '');
    const [categoryChoice, setSelectedCategoryId] = useState(() =>
        initial?.customCategoryId ?? categories.find(item =>
            item.type === initial?.type && item.name === initial.category)?.id ?? '');

    // Account dropdown items
    const accountItems: DropdownItem[] = useMemo(
        () =>
            accounts.map(account => ({
                id: account.id,
                label: account.name,
                icon: isValidIcon(account.icon) ? account.icon : 'wallet',
                color: normalizeColor(account.colorHex),
            })),
        [accounts],
    );

    // Filter categories by transaction type
    const filteredCategories = useMemo(
        () => categories.filter(category => category.type === type),
        [categories, type],
    );

    const categoryItems: DropdownItem[] = useMemo(
        () =>
            filteredCategories.map(category => ({
                id: category.id,
                label: category.name,
                icon: isValidIcon(category.icon) ? category.icon : 'wallet',
                color: normalizeColor(category.colorHex),
            })),
        [filteredCategories],
    );

    const selectedCategory = filteredCategories.find(item => item.id === categoryChoice)
        ?? (initial && initial.type === type ? undefined : filteredCategories[0]);
    const selectedCategoryId = selectedCategory?.id ?? '';
    const selectedAccountId = accounts.some(item => item.id === accountChoice)
        ? accountChoice : initial ? '' : accounts.find(item => item.isDefault)?.id ?? accounts[0]?.id ?? '';

    const handleConfirm = () => {
        const numericAmount = Number(amount);

        if (!Number.isSafeInteger(numericAmount) || numericAmount <= 0) {
            Alert.alert(t("Enter a positive amount."));
            return;
        }

        if (!selectedAccountId || !selectedCategoryId) {
            Alert.alert(t("Select an account and category."));
            return;
        }

        onConfirm({
            type,
            amount: numericAmount,
            accountId: selectedAccountId,
            categoryId: selectedCategoryId,
            date,
            details,
        });
    };

    return (
        <ScrollView keyboardShouldPersistTaps="handled" pointerEvents={saving ? "none" : "auto"}
            contentContainerStyle={{ flexGrow: 1, paddingBottom: 24 + insets.bottom }}
            contentContainerClassName="px-4 pt-12"
            style={{ backgroundColor: theme.background }}
        >
            {/* Hero Card */}
            <TransactionHeroCard
                type={type}
                amount={amount}
                details={details}
                imageUri={imageUri}
                selectedCategory={selectedCategory}
                onChangeAmount={setAmount}
                onChangeDetails={setDetails}
            />

            {/* Account & Category */}
            <TransactionSelectors
                categoryItems={selectedCategoryId ? categoryItems : [{ id: '', label: t("Select category") }, ...categoryItems]}
                accountItems={selectedAccountId ? accountItems : [{ id: '', label: t("Select account") }, ...accountItems]}
                selectedCategoryId={selectedCategoryId}
                selectedAccountId={selectedAccountId}
                onCategoryChange={setSelectedCategoryId}
                onAccountChange={setSelectedAccountId}
            />

            {/* Expense / Income */}
            <TransactionTypeSelector
                type={type}
                onChange={setType}
            />

            {/* Date */}
            <TransactionDatePicker
                date={date}
                onChange={setDate}
            />

            <View className="flex-1" />

            {/* Bottom Actions */}
            <TransactionFormActions
                onCancel={onCancel}
                saving={saving}
                onConfirm={handleConfirm}
            />
        </ScrollView>
    );
}
