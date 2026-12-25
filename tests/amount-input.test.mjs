import test from 'node:test';
import assert from 'node:assert/strict';
import { amountDigits, formatAmountInput } from '../src/utils/format-currency.ts';

test('typing and deleting VND amounts keeps separators out of the saved value', () => {
    let displayed = '';
    for (const digit of '42000') displayed = formatAmountInput(amountDigits(displayed + digit));
    assert.equal(displayed, '42.000');
    assert.equal(Number(amountDigits(displayed)), 42000);
    assert.equal(formatAmountInput(amountDigits(displayed.slice(0, -1))), '4.200');
    assert.equal(formatAmountInput(amountDigits('')), '');
});

test('formats existing and pasted amounts', () => {
    assert.equal(formatAmountInput('1234567'), '1.234.567');
    assert.equal(formatAmountInput(amountDigits('0001.234.567')), '1.234.567');
    assert.equal(amountDigits('000'), '0');
});
