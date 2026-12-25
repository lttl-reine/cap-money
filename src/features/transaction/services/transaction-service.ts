import { db } from '@/services/firebase/config';
import { balanceDeltas } from '../utils/transaction-balance';
import { getBackupCollection } from '@/services/firebase/firestore-paths';

import {
    runTransaction,
    type Transaction as FirestoreTransaction,
    doc,
    getDoc,
    getDocFromServer,
    getDocs,
    query,
    updateDoc,
    where
} from 'firebase/firestore';

import {
    CreateTransactionData,
    Transaction,
    UpdateTransactionData,
} from '../types/transaction.type';

const getTransactionsRef = (backupId: string) => {
    return getBackupCollection(backupId, 'transactions');
};

// Lấy toàn bộ giao dịch
export const getTransactions = async (
    backupId: string,
): Promise<Transaction[]> => {
    const snapshot = await getDocs(getTransactionsRef(backupId));

    return snapshot.docs.map((item) => ({
        ...item.data(),
        id: item.id,
    })) as Transaction[];
};

// Lấy giao dịch theo ID
export const getTransactionById = async (
    backupId: string,
    transactionId: string,
): Promise<Transaction | null> => {
    const transactionRef = doc(getTransactionsRef(backupId), transactionId);

    const snapshot = await getDoc(transactionRef);

    if (!snapshot.exists()) return null;

    return {
        ...snapshot.data(),
        id: snapshot.id,
    } as Transaction;
};

// Lấy giao dịch theo account
export const getTransactionsByAccount = async (
    backupId: string,
    accountId: string,
): Promise<Transaction[]> => {
    const q = query(
        getTransactionsRef(backupId),
        where('accountId', '==', accountId),
    );

    const snapshot = await getDocs(q);

    return snapshot.docs.map((item) => ({
        ...item.data(),
        id: item.id,
    })) as Transaction[];
};

async function applyBalances(tx: FirestoreTransaction, backupId: string, changes: Map<string, number>) {
    const accounts = getBackupCollection(backupId, 'accounts');
    const updates = await Promise.all([...changes].map(async ([id, delta]) => {
        const ref = doc(accounts, id);
        const account = await tx.get(ref);
        const balance = account.get('initialBalance');
        if (!account.exists() || !Number.isSafeInteger(balance) || !Number.isSafeInteger(balance + delta)) {
            throw new Error('Account unavailable or invalid balance');
        }
        return { ref, initialBalance: balance + delta };
    }));
    for (const { ref, initialBalance } of updates) tx.update(ref, { initialBalance });
}

export const newTransactionId = (backupId: string) => doc(getTransactionsRef(backupId)).id;

export async function transactionExistsOnServer(backupId: string, id: string) {
    const snapshot = await getDocFromServer(doc(getTransactionsRef(backupId), id));
    return snapshot.exists();
}

export async function createTransaction(
    backupId: string,
    data: CreateTransactionData,
    id = newTransactionId(backupId),
): Promise<string> {
    const ref = doc(getTransactionsRef(backupId), id);
    const record = {
        ...data, id, balanceApplied: true,
        customCategoryId: data.customCategoryId ?? null,
        note: data.note ?? '',
        photoPath: data.photoPath ?? null,
        latitude: data.latitude ?? null,
        longitude: data.longitude ?? null,
        recurringTransactionId: data.recurringTransactionId ?? null,
    };
    const createdAt = Date.now();
    await runTransaction(db, async tx => {
        const existing = await tx.get(ref);
        if (existing.exists()) {
            if (Object.entries(record).some(([key, value]) => existing.get(key) !== value)) {
                throw new Error('Transaction already saved with different values');
            }
            return;
        }
        await applyBalances(tx, backupId, balanceDeltas(null, data));
        tx.set(ref, { ...record, createdAt });
    });
    return id;
}

async function changeTransaction(backupId: string, id: string, patch: UpdateTransactionData | null) {
    const ref = doc(getTransactionsRef(backupId), id);
    await runTransaction(db, async tx => {
        const snapshot = await tx.get(ref);
        if (!snapshot.exists()) {
            if (patch) throw new Error('Transaction unavailable');
            return;
        }
        // Legacy entries never adjusted the stored balance, so there is nothing to reverse.
        if (snapshot.get('balanceApplied') === true) {
            const before = snapshot.data() as Transaction;
            const after = patch ? { ...before, ...patch } : null;
            await applyBalances(tx, backupId, balanceDeltas(before, after));
        }
        if (patch) tx.update(ref, patch);
        else tx.delete(ref);
    });
}

export function updateTransaction(backupId: string, id: string, data: UpdateTransactionData) {
    if (data.amount === undefined && data.type === undefined && data.accountId === undefined) {
        return updateDoc(doc(getTransactionsRef(backupId), id), data);
    }
    return changeTransaction(backupId, id, data);
}

export function deleteTransaction(backupId: string, id: string) {
    return changeTransaction(backupId, id, null);
}

// search transactions by category
export const getTransactionsByAccountAndCategory = async (
    backupId: string,
    accountId: string,
    categoryId: string,
): Promise<Transaction[]> => {
    const transactionsRef = getTransactionsRef(backupId);

    const q = query(
        transactionsRef,
        where('accountId', '==', accountId),
        where('customCategoryId', '==', categoryId),
    );

    const snapshot = await getDocs(q);

    return snapshot.docs.map((item) => ({
        ...item.data(),
        id: item.id,
    })) as Transaction[];
};
