
import { useEffect, useMemo, useState } from 'react';
import {
    View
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
    imageUri?: string | null;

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
    imageUri,
    onCancel,
    onConfirm,
}: CreateTransactionScreenProps) {
    const { theme } = useTheme();

    // Transaction state
    const [type, setType] = useState<TransactionType>('EXPENSE');
    const [amount, setAmount] = useState('');
    const [date, setDate] = useState(new Date());
    const [details, setDetails] = useState('');

    // Selected items
    const [selectedAccountId, setSelectedAccountId] = useState('');
    const [selectedCategoryId, setSelectedCategoryId] = useState('');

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

    // Get selected category
    const selectedCategory = categories.find(
        category => category.id === selectedCategoryId,
    );

    // Keep selected category valid when type changes
    useEffect(() => {
        if (filteredCategories.length === 0) {
            setSelectedCategoryId('');
            return;
        }

        const exists = filteredCategories.some(
            category => category.id === selectedCategoryId,
        );

        if (!exists) {
            setSelectedCategoryId(filteredCategories[0].id);
        }
    }, [filteredCategories, selectedCategoryId]);

    // Keep selected account valid
    useEffect(() => {
        if (accounts.length === 0) {
            setSelectedAccountId('');
            return;
        }

        const exists = accounts.some(
            account => account.id === selectedAccountId,
        );

        if (!exists) {
            setSelectedAccountId(accounts[0].id);
        }
    }, [accounts, selectedAccountId]);

    const handleConfirm = () => {
        const numericAmount = Number(amount);

        if (!numericAmount || numericAmount <= 0) {
            return;
        }

        if (!selectedAccountId || !selectedCategoryId) {
            return;
        }

        onConfirm({
            type,
            amount: Number(amount),
            accountId: selectedAccountId,
            categoryId: selectedCategoryId,
            date,
            details,
        });
    };

    return (
        <View
            className="flex-1 p-4 pb-6 pt-12"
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
                categoryItems={categoryItems}
                accountItems={accountItems}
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
                onConfirm={handleConfirm}
            />
        </View>
    );
}
