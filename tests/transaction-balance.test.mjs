import test from 'node:test';
import assert from 'node:assert/strict';
import { balanceDeltas } from '../src/features/transaction/utils/transaction-balance.ts';

const expense = { accountId: 'wallet', type: 'EXPENSE', amount: 20000 };
const income = { ...expense, type: 'INCOME', amount: 50000 };

test('income credits and expense debits the selected account', () => {
    let balance = 100000;
    for (const entry of [expense, income]) balance += balanceDeltas(null, entry).get('wallet');
    assert.equal(balance, 130000);
});

test('edits apply only the difference and metadata edits have no effect', () => {
    assert.deepEqual([...balanceDeltas(expense, { ...expense, amount: 15000 })], [['wallet', 5000]]);
    assert.deepEqual([...balanceDeltas(expense, income)], [['wallet', 70000]]);
    assert.equal(balanceDeltas(income, { ...income, note: 'updated' }).size, 0);
});

test('moving an expense restores the original account and charges the destination', () => {
    assert.deepEqual([...balanceDeltas(expense, { ...expense, accountId: 'bank' })],
        [['wallet', 20000], ['bank', -20000]]);
});

test('deleting a posted entry reverses its effect', () => {
    assert.equal(balanceDeltas(expense, null).get('wallet'), 20000);
    assert.equal(balanceDeltas(income, null).get('wallet'), -50000);
});

test('reject invalid entries before writing balances', () => {
    for (const amount of [0, -1, NaN, Infinity, Number.MAX_SAFE_INTEGER + 1]) {
        assert.throws(() => balanceDeltas(null, { ...income, amount }));
    }
    assert.throws(() => balanceDeltas(null, { ...income, accountId: '' }));
});
