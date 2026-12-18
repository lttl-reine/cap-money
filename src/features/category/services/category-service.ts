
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
import { Category, CreateCategoryData, UpdateCategoryData } from '../types/category.type';


// Collection reference
const getCategoriesRef = (backupId: string) =>
    collection(db, 'cloud_backups', backupId, 'categories');

// Get all categories
export const getCategories = async (
    backupId: string,
): Promise<Category[]> => {
    const snapshot = await getDocs(getCategoriesRef(backupId));

    return snapshot.docs
        .map((item) => ({
            ...item.data(),
            id: item.id,
        }) as Category)
        .sort((a, b) => a.order - b.order);
};

// Get category by ID
export const getCategoryById = async (
    backupId: string,
    categoryId: string,
): Promise<Category | null> => {
    const categoryRef = doc(
        db,
        'cloud_backups',
        backupId,
        'categories',
        categoryId,
    );

    const snapshot = await getDoc(categoryRef);

    if (!snapshot.exists()) return null;

    return {
        ...snapshot.data(),
        id: snapshot.id,
    } as Category;
};

// Create category
export const createCategory = async (
    backupId: string,
    data: CreateCategoryData,
): Promise<string> => {
    const categoryRef = doc(getCategoriesRef(backupId));

    await setDoc(categoryRef, {
        ...data,
        id: categoryRef.id,
        isSystem: false,
        createdAt: Date.now(),
    });

    return categoryRef.id;
};

// Update category
export const updateCategory = async (
    backupId: string,
    categoryId: string,
    data: UpdateCategoryData,
): Promise<void> => {
    const categoryRef = doc(
        db,
        'cloud_backups',
        backupId,
        'categories',
        categoryId,
    );

    await updateDoc(categoryRef, data);
};

// Delete category
export const deleteCategory = async (
    backupId: string,
    categoryId: string,
): Promise<void> => {
    const categoryRef = doc(
        db,
        'cloud_backups',
        backupId,
        'categories',
        categoryId,
    );

    await deleteDoc(categoryRef);
};