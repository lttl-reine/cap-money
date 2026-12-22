import { doc, getDocs, runTransaction, serverTimestamp } from 'firebase/firestore';
import { db } from '@/services/firebase/config';
import { getBackupCollection } from '@/services/firebase/firestore-paths';
import { transferBalances, type Transfer } from '../utils/transfer';

export const newTransferId = (backup: string) =>
    doc(getBackupCollection(backup, 'transfers')).id;

export function recordTransfer(backup: string, id: string, data: Transfer) {
    const accounts = getBackupCollection(backup, 'accounts');
    const source = doc(accounts, data.fromAccountId);
    const target = doc(accounts, data.toAccountId);
    const record = doc(getBackupCollection(backup, 'transfers'), id);

    return runTransaction(db, async tx => {
        // Reuse the form's document ID if confirmation of a previous commit was lost.
        const existing = await tx.get(record);
        if (existing.exists()) {
            if (Object.entries(data).some(([key, value]) => existing.get(key) !== value)) {
                throw new Error('Transfer already recorded with different details.');
            }
            return;
        }
        const [from, to] = await Promise.all([tx.get(source), tx.get(target)]);
        if (!from.exists() || !to.exists()) throw new Error('Account unavailable.');
        const { debit, credit } = transferBalances(
            { id: from.id, initialBalance: from.get('initialBalance'), currencyCode: from.get('currencyCode') },
            { id: to.id, initialBalance: to.get('initialBalance'), currencyCode: to.get('currencyCode') },
            data.amount,
        );
        tx.update(source, { initialBalance: debit });
        tx.update(target, { initialBalance: credit });
        tx.set(record, { ...data, id, currencyCode: 'VND', createdAt: serverTimestamp() });
    });
}

export async function getTransfers(backup: string) {
    const result = await getDocs(getBackupCollection(backup, 'transfers'));
    return result.docs.map(snapshot => {
        const data = snapshot.data();
        if (!Number.isFinite(data.amount) || !Number.isFinite(data.date)) throw new Error('Invalid transfer');
        return { ...data, id: snapshot.id } as Transfer & { id: string };
    }).sort((a, b) => b.date - a.date);
}
