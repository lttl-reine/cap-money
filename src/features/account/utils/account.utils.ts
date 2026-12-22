import type { Account } from '../types/account.type';

export function getTotalBalance(accounts: Account[]): number {
    return accounts.reduce(
        (total, account) => account.includeInTotal ? total + account.initialBalance : total,
        0,
    );
}
