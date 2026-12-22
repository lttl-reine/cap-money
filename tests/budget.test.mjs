import test from 'node:test';
import assert from 'node:assert/strict';
import { getBudgetSpentAmount, getBudgetDaysRemaining, getBudgetCarry } from '../src/features/budget/utils/budget-statistics.ts';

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
