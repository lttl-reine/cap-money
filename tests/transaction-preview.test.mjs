import test from 'node:test';
import assert from 'node:assert/strict';
import { transactionPreview } from '../src/features/calendar/utils/transaction-preview.ts';

const icon = { id: 'one', photoPath: null };
const photo = { id: 'two', photoPath: 'photo.jpg' };

test('calendar brings the newest photo forward even outside the first two rows', () => {
    const entries = Object.freeze([icon, { ...icon, id: 'three' }, photo, { ...photo, id: 'four' }]);
    assert.deepEqual(transactionPreview(entries), [photo, icon]);
    assert.equal(entries[0], icon);
});

test('calendar preserves icon-only days and never duplicates a single photo', () => {
    assert.deepEqual(transactionPreview([]), []);
    assert.deepEqual(transactionPreview([icon]), [icon]);
    assert.deepEqual(transactionPreview([photo]), [photo]);
    assert.deepEqual(transactionPreview([photo, icon]), [photo, icon]);
});
