import type { Account } from '../types/account.type';

export type Transfer = {
    fromAccountId: string;
    toAccountId: string;
    amount: number;
    date: number;
    note: string;
};

type Balance = Pick<Account, 'id' | 'initialBalance' | 'currencyCode'>;

export function transferBalances(from: Balance, to: Balance, amount: number) {
    if (from.id === to.id) throw new Error('Choose two different accounts.');
    if (![from, to].every(account => account.currencyCode?.toUpperCase() === 'VND')) {
        throw new Error('Choose two VND accounts.');
    }
    if (!Number.isSafeInteger(amount) || amount <= 0) throw new Error('Invalid amount.');
    const debit = from.initialBalance - amount;
    const credit = to.initialBalance + amount;
    if (![from.initialBalance, to.initialBalance, debit, credit].every(Number.isSafeInteger)) {
        throw new Error('Invalid account balance.');
    }
    return { debit, credit };
}
