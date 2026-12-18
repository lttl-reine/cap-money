
import {
    collection,
    deleteDoc,
    doc,
    getDoc,
    getDocs,
    query,
    setDoc,
    updateDoc,
    where
} from 'firebase/firestore';

import { db } from '@/services/firebase/config';
import {
    CreateTransactionData,
    Transaction,
    UpdateTransactionData,
} from '../types/transaction.type';

const getTransactionsRef = (backupId: string) => {
    return collection(db, 'cloud_backups', backupId, 'transactions');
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
    const transactionRef = doc(
        db,
        'cloud_backups',
        backupId,
        'transactions',
        transactionId,
    );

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

// Tạo giao dịch
export const createTransaction = async (
    backupId: string,
    data: CreateTransactionData,
): Promise<string> => {
    const transactionRef = doc(getTransactionsRef(backupId));

    await setDoc(transactionRef, {
        ...data,
        id: transactionRef.id,
        createdAt: Date.now(),
        customCategoryId: data.customCategoryId ?? null,
        note: data.note ?? '',
        photoPath: data.photoPath ?? null,
        latitude: data.latitude ?? null,
        longitude: data.longitude ?? null,
        recurringTransactionId: data.recurringTransactionId ?? null,
    });

    return transactionRef.id;
};

// Cập nhật giao dịch
export const updateTransaction = async (
    backupId: string,
    transactionId: string,
    data: UpdateTransactionData,
): Promise<void> => {
    const transactionRef = doc(
        db,
        'cloud_backups',
        backupId,
        'transactions',
        transactionId,
    );

    await updateDoc(transactionRef, data);
};

// Xóa giao dịch
export const deleteTransaction = async (
    backupId: string,
    transactionId: string,
): Promise<void> => {
    const transactionRef = doc(
        db,
        'cloud_backups',
        backupId,
        'transactions',
        transactionId,
    );

    await deleteDoc(transactionRef);
};

// search transactions by category
export const getTransactionsByAccountAndCategory = async (
    backupId: string,
    accountId: string,
    categoryId: string,
): Promise<Transaction[]> => {
    const transactionsRef = collection(
        db,
        'cloud_backups',
        backupId,
        'transactions',
    );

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