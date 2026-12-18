import { Account } from '../types/account.type';

export function getTotalBalance(accounts: Account[]): number {
    return accounts.reduce((total, account) => {
        if (!account.includeInTotal) return total;

        return total + account.initialBalance;
    }, 0);
}

export function getAccountAmountByName(
    accounts: Account[],
    name: string,
): number {
    const account = accounts.find(
        (item) => item.name.toLowerCase() === name.toLowerCase(),
    );

    return account?.initialBalance ?? 0;
}