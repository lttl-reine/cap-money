import { parseOpeningBalance } from '../src/features/account/utils/opening-balance.ts';
import test from 'node:test';
import assert from 'node:assert/strict';
import { getTotalBalance } from '../src/features/account/utils/account.utils.ts';
import { getBudgetDaysRemaining, getBudgetSpentAmount } from '../src/features/budget/utils/budget-statistics.ts';
import { getDateRange } from '../src/features/statistic/utils/statistic-date.ts';
import { getCategoryStatistics, getTransactionSummary, filterTransactions } from '../src/features/statistic/utils/statistic-utils.ts';
import { getMonthSummary, getDateKey } from '../src/features/calendar/utils/calendar.ts';
import { isDocumentId, isLocalDay } from '../src/utils/route-params.ts';
import { formatCurrency } from '../src/utils/format-currency.ts';

const day = new Date(2026, 10, 1);
const expense = { accountId: 'a', category: 'Food', customCategoryId: 'food',
    amount: 25, type: 'EXPENSE', date: day.getTime() };
const rows = [
    expense,
    { ...expense, amount: 60, type: 'INCOME', date: day.getTime() - 1 },
    { ...expense, amount: 8, accountId: 'b' },
    { ...expense, amount: 5, date: new Date(2027, 0, 1).getTime() },
];

test('total balance sums only included accounts using their stored balances', () => {
    assert.equal(getTotalBalance([
        { initialBalance: 100, includeInTotal: true },
        { initialBalance: 12, includeInTotal: false },
        { initialBalance: -5, includeInTotal: true },
    ]), 95);
    assert.equal(getTotalBalance([]), 0);
});

test('local date ranges agree with calendar and preserve account filters', () => {
    assert.equal(getDateKey(day), '2026-11-01');
    const month = filterTransactions(rows, getDateRange('month', day));
    assert.deepEqual(getMonthSummary(rows, day), { expense: 33, income: 0 });
    assert.deepEqual(getTransactionSummary(month), { expense: 33, income: 0, balance: -33 });
    assert.deepEqual(getTransactionSummary(filterTransactions(rows, getDateRange('year', day), 'a')),
        { expense: 25, income: 60, balance: 35 });
    assert.equal(filterTransactions(rows, getDateRange('all', day)).length, 4);
});

test('category drilldown uses exact IDs before names and preserves deleted references', () => {
    const groups = getCategoryStatistics([...rows, { ...expense, customCategoryId: 'deleted' }],
        [{ id: 'other', name: 'Food' }, { id: 'food', name: 'Groceries' }]);
    assert.deepEqual(groups.map(g => [g.id, g.amount, g.transactions.length]),
        [['food', 38, 3], ['deleted', 25, 1]]);
});

test('budget includes last millisecond of local end day across DST', () => {
    const budget = { frequency: 'MONTHLY', categoryIdsJson: '{"ids":["food"]}', endDate: day.getTime() };
    const tomorrow = new Date(2026, 10, 2).getTime();
    assert.equal(getBudgetSpentAmount(budget, [
        { ...expense, date: tomorrow - 1 }, { ...expense, date: tomorrow },
    ], [], day), 25);
    assert.equal(getBudgetDaysRemaining(budget, day), 1);
    assert.equal(getBudgetDaysRemaining(budget, new Date(tomorrow)), 0);
});

test('invalid parameters are rejected and currency is formatted in VND', () => {
    assert.equal(isLocalDay('2024-02-29'), true);
    assert.equal(isLocalDay('2026-02-29'), false);
    for (const bad of [' ', 'a/b', '..', ['a']]) assert.equal(isDocumentId(bad), false);
    assert.equal(formatCurrency(123456), '123.456₫');
});

test('edited VND amount is the exact displayed balance', () => {
    const initialBalance = parseOpeningBalance('55.550');
    assert.equal(getTotalBalance([{ initialBalance, includeInTotal: true }]), 55550);
});

test('opening balance accepts zero and signed VND and rejects invalid amounts', () => {
    assert.equal(parseOpeningBalance('0'), 0);
    assert.equal(parseOpeningBalance('-1.000'), -1000);
    for (const input of ['', '1.25', '5,5', '12abc', '1e5', '9007199254740992']) {
        assert.equal(parseOpeningBalance(input), null);
    }
});

test('chart switches periods, accounts and income/expense without mixing category percentages', () => {
    const data = [...rows, { ...expense, type: 'INCOME', amount: 20, customCategoryId: 'bonus' }];
    const chart = (period, date, account, type) => getCategoryStatistics(
        filterTransactions(data, getDateRange(period, date), account), [], type,
    ).map(group => [group.amount, group.percentage]);
    assert.deepEqual(chart('month', day, null, 'EXPENSE'), [[33, 100]]);
    assert.deepEqual(chart('month', day, 'a', 'EXPENSE'), [[25, 100]]);
    assert.deepEqual(chart('month', day, 'b', 'INCOME'), []);
    assert.deepEqual(chart('month', day, 'a', 'INCOME'), [[20, 100]]);
    assert.deepEqual(chart('month', new Date(2026, 9, 1), 'a', 'INCOME'), [[60, 100]]);
    assert.deepEqual(chart('year', day, 'a', 'INCOME'), [[60, 75], [20, 25]]);
    assert.deepEqual(chart('year', new Date(2027, 0, 1), null, 'EXPENSE'), [[5, 100]]);
    assert.deepEqual(chart('all', day, null, 'EXPENSE'), [[38, 100]]);
});
