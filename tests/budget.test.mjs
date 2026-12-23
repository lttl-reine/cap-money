import test from 'node:test';
import assert from 'node:assert/strict';
import { getBudgetDetail, getBudgetSpentAmount, getBudgetDaysRemaining, getBudgetCarry } from '../src/features/budget/utils/budget-statistics.ts';

const day = (month, date) => new Date(2026, month - 1, date);
const budget = {
    amount: 100, createdAt: +day(1, 10), categoryIdsJson: '{"ids":[]}',
    frequency: 'MONTHLY', isGlobal: true, rollover: true,
};
const expense = (month, date, amount) => ({ date: +day(month, date), amount, type: 'EXPENSE' });

test('total budgets count uncategorized expenses while category budgets filter by ID', () => {
    const rows = [expense(1, 2, 5), { ...expense(1, 4, 10), customCategoryId: 'food' },
        { ...expense(1, 4, 50), type: 'INCOME' }];
    assert.equal(getBudgetSpentAmount(budget, rows, [], day(1, 11)), 15);
    const food = { ...budget, isGlobal: false, categoryIdsJson: '{"ids":["food"]}' };
    assert.equal(getBudgetSpentAmount(food, rows, [], day(1, 11)), 10);
});

test('recurring allowance carries both surplus and debt from completed cycles', () => {
    const rows = [expense(1, 14, 70), expense(2, 10, 150), expense(3, 1, 25)];
    assert.equal(getBudgetCarry(budget, rows, [], day(2, 12)), 30);
    assert.equal(getBudgetCarry(budget, rows, [], day(3, 2)), -20);
    assert.equal(getBudgetCarry({ ...budget, rollover: false }, rows, [], day(3, 2)), 0);
});

test('biweekly budgets reset after exactly fourteen local days', () => {
    const cycle = { ...budget, frequency: 'BIWEEKLY', startDate: +day(1, 10) };
    const rows = [expense(1, 23, 30), expense(1, 24, 8)];
    assert.equal(getBudgetDaysRemaining(cycle, day(1, 23)), 1);
    assert.equal(getBudgetSpentAmount(cycle, rows, [], day(1, 24)), 8);
    assert.equal(getBudgetCarry(cycle, rows, [], day(1, 24)), 70);
});

test('custom ranges cross months, include the final day and never roll over', () => {
    const cycle = { ...budget, frequency: 'CUSTOM', startDate: +day(1, 31), endDate: +day(2, 1) };
    const rows = [expense(1, 30, 2), expense(1, 31, 3), expense(2, 1, 4), expense(2, 2, 5)];
    assert.equal(getBudgetSpentAmount(cycle, rows, [], day(2, 1)), 7);
    assert.equal(getBudgetDaysRemaining(cycle, day(1, 10)), 2);
    assert.equal(getBudgetCarry(cycle, rows, [], day(3, 2)), 0);
});

test('budget detail reconciles December spending with the category and date filters', () => {
    const concert = { ...budget, isGlobal: false, amount: 500000, rollover: false,
        categoryIdsJson: '{"ids":["food"]}' };
    const rows = [23000, 76461, 20000, 20000].map((amount, i) =>
        ({ ...expense(12, 14 + i, amount), customCategoryId: 'food' }));
    const data = [...rows, expense(12, 18, 5000), { ...rows[0], type: 'INCOME' },
        { ...rows[0], date: +day(11, 30) }];
    const now = day(12, 23);
    const result = getBudgetDetail(concert, data, [], now);
    assert.equal(result.spent, getBudgetSpentAmount(concert, data, [], now));
    assert.equal(result.rows.length, 4);
    assert.equal(result.rows[0], rows[3]);
    assert.equal(result.spent, 139461);
    assert.equal(result.remaining, 360539);
    assert.equal(result.percent, 27);
    assert.equal(result.average, 34865);
    assert.equal(result.days, 9);
    assert.equal(result.perDay, 40060);
});

test('empty and overspent details keep daily allowance nonnegative', () => {
    const empty = getBudgetDetail(budget, [], [], day(1, 31));
    assert.equal(empty.average, 0);
    assert.equal(empty.perDay, 100);
    const over = getBudgetDetail(budget, [expense(1, 15, 180), expense(2, 1, 35)], [], day(2, 1));
    assert.equal(over.carry, -80);
    assert.equal(over.remaining, -15);
    assert.equal(over.perDay, 0);
    assert.equal(over.percent, 175);
});
