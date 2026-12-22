import test from 'node:test';
import assert from 'node:assert/strict';
import { loanProgress, summarizeLoans } from '../src/features/loan/utils/loan-summary.ts';

const lent = { type: 'LENT', status: 'ACTIVE', principalAmount: 500000, paidAmount: 0,
    totalInstallments: 1, paidInstallments: 0, interestRate: 0 };

test('loan overview reconciles the three active loans in the reference', () => {
    const result = summarizeLoans([lent, { ...lent, principalAmount: 1000000 },
        { ...lent, type: 'BORROWED', principalAmount: 11600000 }]);
    assert.equal(result.net, -10100000);
    assert.equal(result.ongoing.length, 3);
    assert.equal(result.history.length, 0);
});

test('only outstanding installment debt reduces net balance and settled loans move to history', () => {
    const installment = { ...lent, type: 'INSTALLMENT', paidAmount: 125000,
        totalInstallments: 4, paidInstallments: 1 };
    const result = summarizeLoans([lent, installment, { ...lent, status: 'CLOSED' },
        { ...lent, paidAmount: 500000 }]);
    assert.equal(result.net, 125000);
    assert.equal(result.history.length, 2);
    assert.deepEqual(loanProgress(installment), { active: true, remaining: 375000, percent: 25, next: 125000 });
    assert.equal(loanProgress({ ...lent, totalInstallments: 0 }).next, 500000);
    assert.equal(loanProgress({ ...lent, interestRate: 3 }).next, null);
});
