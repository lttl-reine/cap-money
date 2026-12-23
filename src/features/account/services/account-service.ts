import { db } from "@/services/firebase/config"
import { getBackupCollection } from "@/services/firebase/firestore-paths"
import { deleteDoc, doc, getDoc, getDocs, updateDoc, writeBatch } from "firebase/firestore"
import { Account, CreateAccountData, UpdateAccountData } from "../types/account.type"

// Collection refrence
const getAccountsRef = (backupId: string) => {
    return getBackupCollection(backupId, 'accounts')
}

// Get all accounts
export const getAccounts = async (
    backupId: string
): Promise<Account[]> => {
    const snapshot = await getDocs(getAccountsRef(backupId))

    const accounts = snapshot.docs.map((item) => ({
        ...item.data(),
        id: item.id,
    })) as Account[];
    return accounts.sort((a, b) => (a.order ?? Infinity) - (b.order ?? Infinity));
}

// Get account by Id
export const getAccountById = async (
    backupId: string,
    accountId: string
): Promise<Account | null> => {
    const accountRef = doc(getAccountsRef(backupId), accountId);

    const snapshot = await getDoc(accountRef);

    if (!snapshot.exists()) {
        return null;
    }

    return {
        ...snapshot.data(),
        id: snapshot.id,
    } as Account;

}

// Create account
export const createAccount = async (
    backupId: string,
    data: CreateAccountData,
): Promise<string> => {
    if (!Number.isSafeInteger(data.initialBalance)) throw new Error('Invalid opening balance');
    const accounts = getAccountsRef(backupId);
    const docRef = doc(accounts);
    const batch = writeBatch(db);
    if (data.isDefault) {
        const snapshot = await getDocs(accounts);
        for (const item of snapshot.docs) {
            if (item.data().isDefault) batch.update(item.ref, { isDefault: false });
        }
    }
    batch.set(docRef, data);
    await batch.commit();

    return docRef.id;
};

// Update account
export const updateAccount = async (
    backupId: string,
    accountId: string,
    data: UpdateAccountData,
): Promise<void> => {
    const accountRef = doc(getAccountsRef(backupId), accountId);

    if (data.initialBalance !== undefined && !Number.isSafeInteger(data.initialBalance)) {
        throw new Error('Invalid opening balance');
    }
    if (data.isDefault) {
        const accounts = await getDocs(getAccountsRef(backupId));
        const batch = writeBatch(db);
        for (const item of accounts.docs) {
            if (item.id !== accountId && item.data().isDefault) {
                batch.update(item.ref, { isDefault: false });
            }
        }
        batch.update(accountRef, data);
        await batch.commit();
        return;
    }
    await updateDoc(accountRef, data);
};

// Delete account
export const deleteAccount = async (
    backupId: string,
    accountId: string,
): Promise<void> => {
    const accountRef = doc(getAccountsRef(backupId), accountId);

    await deleteDoc(accountRef);
};

export const updateAccountOrder = async (
    backupId: string,
    accounts: Account[],
) => {
    const batch = writeBatch(db);

    accounts.forEach((account, index) => {
        const accountRef = doc(getAccountsRef(backupId), account.id);

        batch.update(accountRef, { order: index });
    });

    await batch.commit();
};
