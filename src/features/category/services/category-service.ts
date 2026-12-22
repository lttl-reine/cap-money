import { isValidIcon } from '@/components/ui/icons';
import { BACKUP_ID } from '@/config/backup';
import { db } from '@/services/firebase/config';
import { normalizeColor } from '@/utils/color';
import {
    collection,
    deleteDoc,
    doc,
    getDoc,
    getDocs,
    setDoc,
    updateDoc,
} from 'firebase/firestore';
import {
    Category,
    CategoryStyle,
    CreateCategoryData,
    UpdateCategoryData,
} from '../types/category.type';

// Collection reference
const getCategoriesRef = (backupId: string) =>
    collection(db, 'cloud_backups', backupId, 'categories');

// Document reference
const getCategoryRef = (backupId: string, categoryId: string) =>
    doc(db, 'cloud_backups', backupId, 'categories', categoryId);

// Firestore does not accept `undefined` values, so strip them out
const removeUndefined = <T extends object>(data: T): T =>
    Object.fromEntries(
        Object.entries(data).filter(([, value]) => value !== undefined),
    ) as T;

// Get all categories
export const getCategories = async (
    backupId: string,
): Promise<Category[]> => {
    const snapshot = await getDocs(getCategoriesRef(backupId));

    return snapshot.docs
        .map(
            (item) =>
                ({
                    ...item.data(),
                    id: item.id,
                }) as Category,
        )
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
};

// Get category by ID
export const getCategoryById = async (
    backupId: string,
    categoryId: string,
): Promise<Category | null> => {
    const snapshot = await getDoc(getCategoryRef(backupId, categoryId));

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

    await setDoc(
        categoryRef,
        removeUndefined({
            ...data,
            id: categoryRef.id,
            isSystem: false,
            createdAt: Date.now(),
        }),
    );

    return categoryRef.id;
};

// Update category
export const updateCategory = async (
    backupId: string,
    categoryId: string,
    data: UpdateCategoryData,
): Promise<void> => {
    await updateDoc(
        getCategoryRef(backupId, categoryId),
        removeUndefined(data),
    );
};

// Delete category
export const deleteCategory = async (
    backupId: string,
    categoryId: string,
): Promise<void> => {
    await deleteDoc(getCategoryRef(backupId, categoryId));
};

export const getCategoryStyle = async (
    categoryId: string,
): Promise<CategoryStyle | null> => {
    const categoryRef = doc(
        db,
        'cloud_backups',
        BACKUP_ID,
        'categories',
        categoryId,
    );

    const snapshot = await getDoc(categoryRef);

    if (!snapshot.exists()) {
        return {
            icon: 'wallet',
            color: '#64748B',
        };
    }

    const data = snapshot.data();

    return {
        icon: isValidIcon(data.icon) ? data.icon : 'wallet',
        color: normalizeColor(data.colorHex ?? '#64748B'),
    };
};