import { useTransactionPhoto } from '@/features/transaction/hooks/use-transaction-photo';
import { usePhotoDraft } from '@/features/transaction/hooks/use-photo-draft';
import { useLanguage } from '@/language';
import { InvalidRoute } from '@/components/ui/invalid-route';
import { isDocumentId } from '@/utils/route-params';
import { useTransactionById } from '@/features/transaction/hooks/use-transaction-by-id';
import { useTransactionAction } from '@/features/transaction/hooks/use-transaction-action';
import { QueryState, RefreshNotice } from '@/components/ui/query-state';
import { useAccounts } from '@/features/account/hooks/use-accounts';
import { useCategories } from '@/features/category/hooks/use-categories';
import { useCreateTransaction } from '@/features/transaction/hooks/use-create-transaction';
import { Alert, Keyboard } from 'react-native';
import { useRef } from 'react';
import CreateTransactionScreen from '@/features/transaction/create-transaction-screen';
import { TransactionType } from '@/features/transaction/types/transaction.type';
import { router, useLocalSearchParams } from 'expo-router';

export default function TransactionCreatePage() {

    const { editId } = useLocalSearchParams();
    if (editId !== undefined && !isDocumentId(editId)) return <InvalidRoute />;
    return <TransactionForm key={editId} id={editId ?? ''} />;
}

function TransactionForm({ id }: { id: string }) {
    const { t } = useLanguage();
    const { uri } = usePhotoDraft();
    const existing = useTransactionById(id);
    const photo = useTransactionPhoto(id, existing.data?.photoPath);
    const update = useTransactionAction(id);
    const accounts = useAccounts();
    const categories = useCategories();
    const create = useCreateTransaction();
    const saving = useRef(false);
    if (id && existing.data === null) return <InvalidRoute />;
    if (id && !existing.data) return <QueryState queries={[existing]} />;
    if (!accounts.data || !categories.data) {
        return <QueryState queries={[accounts, categories]} />;
    }

    const handleCreateTransaction = async (data: {
        type: TransactionType;
        amount: number;
        accountId: string;
        categoryId: string;
        date: Date;
        details: string;
    }) => {
        if (saving.current) return;
        saving.current = true;
        Keyboard.dismiss();
        try {
            const selectedCategory = categories.data.find(
                category => category.id === data.categoryId,
            );

            if (!selectedCategory) {
                throw new Error(t("Category not found"));
            }

            const values = {
                accountId: data.accountId,
                amount: data.amount,
                category: selectedCategory.name,
                customCategoryId: data.categoryId,
                date: data.date.getTime(),
                type: data.type,
                note: data.details,
            };
            if (id) {
                await update.mutateAsync({ type: 'edit', changes: values });
            } else {
                await create.mutateAsync({ values, uri });
            }

            router.back();

        } catch {
            saving.current = false;
            Alert.alert(t("Could not save the transaction. Try again."));
        }
    };

    return (
        <>
            <RefreshNotice queries={[accounts, categories]} />
            <CreateTransactionScreen
                accounts={accounts.data}
                initial={existing.data ?? undefined}
                imageUri={id ? photo.uri : uri}
                saving={create.isPending || update.isPending}
                categories={categories.data}
                onConfirm={handleCreateTransaction}
                onCancel={() => router.back()}
            />
        </>
    );
}