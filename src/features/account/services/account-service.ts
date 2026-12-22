import { isValidIcon } from "@/components/ui/icons"
import { db } from "@/services/firebase/config"
import { getBackupCollection } from "@/services/firebase/firestore-paths"
import { normalizeColor } from "@/utils/color"
import { addDoc, deleteDoc, doc, getDoc, getDocs, updateDoc, writeBatch } from "firebase/firestore"
import { Account, AccountStyle, CreateAccountData, UpdateAccountData } from "../types/account.type"

// Collection refrence
const getAccountsRef = (backupId: string) => {
    return getBackupCollection(backupId, 'accounts')
}

// Get all accounts
export const getAccounts = async (
    backupId: string
): Promise<Account[]> => {
    const snapshot = await getDocs(getAccountsRef(backupId))

    return snapshot.docs.map((item) => ({
        id: item.id,
        ...item.data(),
    })) as Account[];
}

// Get account by Id
export const getAccountById = async (
    backupId: string,
    accountId: string
): Promise<Account | null> => {
    const accountRef = doc(
        db,
        'cloud_backups',
        backupId,
        'accounts',
        accountId
    );

    const snapshot = await getDoc(accountRef);

    if (!snapshot.exists()) {
        return null;
    }

    return {
        id: snapshot.id,
        ...snapshot.data(),
    } as Account;

}

// Create account
export const createAccount = async (
    backupId: string,
    data: CreateAccountData,
): Promise<string> => {
    const docRef = await addDoc(getAccountsRef(backupId), data);

    return docRef.id;
};

// Update account
export const updateAccount = async (
    backupId: string,
    accountId: string,
    data: UpdateAccountData,
): Promise<void> => {
    const accountRef = doc(
        db,
        'cloud_backups',
        backupId,
        'accounts',
        accountId,
    );

    await updateDoc(accountRef, data);
};

// Delete account
export const deleteAccount = async (
    backupId: string,
    accountId: string,
): Promise<void> => {
    const accountRef = doc(
        db,
        'cloud_backups',
        backupId,
        'accounts',
        accountId,
    );

    await deleteDoc(accountRef);
};

export const updateAccountOrder = async (
    backupId: string,
    accounts: Account[],
) => {
    const batch = writeBatch(db);

    accounts.forEach((account, index) => {
        const accountRef = doc(
            db,
            'cloud_backups',
            backupId,
            'accounts',
            account.id,
        );

        batch.update(accountRef, { order: index });
    });

    await batch.commit();
};


export const getAccountStyle = async (
    backupId: string,
    accountId: string,
): Promise<AccountStyle | null> => {
    const accountRef = doc(
        db,
        'cloud_backups',
        backupId,
        'accounts',
        accountId,
    );

    const snapshot = await getDoc(accountRef);

    if (!snapshot.exists()) return null;

    const data = snapshot.data();

    return {
        icon: isValidIcon(data.icon) ? data.icon : 'wallet',
        color: normalizeColor(data.colorHex ?? '#64748B'),
        name: data.name,
    };
};