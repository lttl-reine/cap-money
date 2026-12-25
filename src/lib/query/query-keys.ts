function resource(name: string) {
    return {
        list: (backup: string) => ['backup', backup, name, 'list'] as const,
        detail: (backup: string, id: string) => ['backup', backup, name, 'detail', id] as const,
    };
}

export const queryKeys = {
    transactionPhotos: resource('transaction-photos'),
    avatar: resource('avatar'),
    loans: resource('loans'),
    transfers: resource('transfers'),
    accounts: resource('accounts'),
    categories: resource('categories'),
    transactions: resource('transactions'),
    budgets: resource('budgets'),
};
