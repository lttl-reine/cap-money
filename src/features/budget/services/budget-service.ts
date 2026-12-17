import { db } from '@/services/firebase/config';
import {
    collection,
    deleteDoc,
    doc,
    getDoc,
    getDocs,
    setDoc,
    updateDoc,
} from 'firebase/firestore';
import { Budget, CreateBudgetData, UpdateBudgetData } from '../types/budget.type';


// Collection reference
const getBudgetsRef = (backupId: string) =>
    collection(db, 'cloud_backups', backupId, 'budgets');

// Get all budgets
export const getBudgets = async (
    backupId: string,
): Promise<Budget[]> => {
    const snapshot = await getDocs(getBudgetsRef(backupId));

    return snapshot.docs.map((item) => ({
        ...item.data(),
        id: item.id,
    })) as Budget[];
};

// Get budget by ID
export const getBudgetById = async (
    backupId: string,
    budgetId: string,
): Promise<Budget | null> => {
    const budgetRef = doc(
        db,
        'cloud_backups',
        backupId,
        'budgets',
        budgetId,
    );

    const snapshot = await getDoc(budgetRef);

    if (!snapshot.exists()) return null;

    return {
        ...snapshot.data(),
        id: snapshot.id,
    } as Budget;
};

// Create budget
export const createBudget = async (
    backupId: string,
    data: CreateBudgetData,
): Promise<string> => {
    const budgetRef = doc(getBudgetsRef(backupId));

    await setDoc(budgetRef, {
        ...data,
        id: budgetRef.id,
        createdAt: Date.now(),
        lastNotifiedPeriodStart: null,
        lastNotifiedThreshold: 'NONE',
    });

    return budgetRef.id;
};

// Update budget
export const updateBudget = async (
    backupId: string,
    budgetId: string,
    data: UpdateBudgetData,
): Promise<void> => {
    const budgetRef = doc(
        db,
        'cloud_backups',
        backupId,
        'budgets',
        budgetId,
    );

    await updateDoc(budgetRef, data);
};

// Delete budget
export const deleteBudget = async (
    backupId: string,
    budgetId: string,
): Promise<void> => {
    const budgetRef = doc(
        db,
        'cloud_backups',
        backupId,
        'budgets',
        budgetId,
    );

    await deleteDoc(budgetRef);
};
