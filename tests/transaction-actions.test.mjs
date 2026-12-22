import test from 'node:test';
import assert from 'node:assert/strict';
import { applyTransactionChange } from '../src/features/transaction/utils/transaction-cache.ts';
import { getTransactionSummary } from '../src/features/statistic/utils/statistic-utils.ts';

const original = { id: 'a', amount: 20000, type: 'EXPENSE', photoPath: 'receipt', createdAt: 123 };
const income = { id: 'b', amount: 45000, type: 'INCOME' };

test('editing a transaction preserves its photo, identity, and creation time', () => {
    const rows = applyTransactionChange([original, income], 'a', { amount: 15000 });
    assert.deepEqual(rows[0], { ...original, amount: 15000 });
    assert.equal(rows[1], income);
    assert.equal(original.amount, 20000);
    assert.equal(getTransactionSummary(rows).balance, 30000);
});

test('attaching a photo leaves totals unchanged and delete removes only the chosen transaction', () => {
    const rows = applyTransactionChange([original, income], 'a', { photoPath: 'new' });
    assert.equal(rows[0].photoPath, 'new');
    assert.equal(getTransactionSummary(rows).expense, 20000);
    const remaining = applyTransactionChange(rows, 'a', null);
    assert.deepEqual(remaining, [income]);
    assert.equal(getTransactionSummary(remaining).expense, 0);
});
