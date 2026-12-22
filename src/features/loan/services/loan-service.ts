import { doc, getDocs, setDoc } from 'firebase/firestore';
import { getBackupCollection } from '@/services/firebase/firestore-paths';
import type { Loan } from '../types/loan';

const collectionRef = (backup: string) => getBackupCollection(backup, 'loans');

export async function getLoans(backup: string): Promise<Loan[]> {
    const result = await getDocs(collectionRef(backup));
    return result.docs.map(snapshot => {
        const data = snapshot.data();
        if (!['LENT', 'BORROWED', 'INSTALLMENT'].includes(data.type) ||
            !['ACTIVE', 'PAID', 'COMPLETED', 'CLOSED', 'CANCELLED', 'PAID_OFF'].includes(data.status) ||
            typeof data.name !== 'string' || typeof data.personName !== 'string' ||
            ![data.principalAmount, data.paidAmount, data.interestRate, data.createdAt].every(Number.isFinite) ||
            ![data.totalInstallments, data.paidInstallments].every(n => Number.isSafeInteger(n) && n >= 0) ||
            data.principalAmount <= 0 || data.paidAmount < 0) {
            throw new Error('Unsupported loan record');
        }
        return { ...data, id: snapshot.id } as Loan;
    }).sort((a, b) => b.createdAt - a.createdAt);
}

export type NewLoan = Pick<Loan, 'name' | 'personName' | 'linkedAccountId' | 'note' |
    'principalAmount' | 'type' | 'totalInstallments' | 'startDate' | 'dueDate'>;

export async function createLoan(backup: string, input: NewLoan) {
    const ref = doc(collectionRef(backup));
    const loan: Loan = {
        ...input, id: ref.id, status: 'ACTIVE', createdAt: Date.now(),
        interestCalculationMethod: 'SIMPLE', interestRate: 0, paidAmount: 0, paidInstallments: 0,
    };
    await setDoc(ref, loan);
    return loan;
}
