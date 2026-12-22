import test from 'node:test';
import assert from 'node:assert/strict';
import { transferBalances } from '../src/features/account/utils/transfer.ts';

const wallet = { id: 'wallet', initialBalance: -1944450, currencyCode: 'VND' };
const bank = { id: 'bank', initialBalance: 12065215, currencyCode: 'VND' };

test('transfer debits and credits exactly once and conserves the combined balance', () => {
    const { debit, credit } = transferBalances(wallet, bank, 50000);
    assert.equal(debit, -1994450);
    assert.equal(credit, 12115215);
    assert.equal(debit + credit, wallet.initialBalance + bank.initialBalance);
    assert.deepEqual(transferBalances(bank, wallet, 50000), { debit: 12015215, credit: -1894450 });
});

test('reject invalid transfers before writing balances', () => {
    for (const amount of [0, -1, 1.2, NaN, Infinity, Number.MAX_SAFE_INTEGER]) {
        assert.throws(() => transferBalances(wallet, bank, amount));
    }
    assert.throws(() => transferBalances(wallet, wallet, 1));
    assert.throws(() => transferBalances(wallet, { ...bank, currencyCode: 'USD' }, 1));
    assert.throws(() => transferBalances(wallet, { ...bank, initialBalance: null }, 1));
});
