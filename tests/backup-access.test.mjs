import test from 'node:test';
import assert from 'node:assert/strict';
import { ownsBackup } from '../src/features/auth/backup-access.ts';

test('only a verified user matching the assigned backup owner passes the app gate', () => {
    assert.equal(ownsBackup('a', true, 'a'), true);
    assert.equal(ownsBackup('a', false, 'a'), false);
    for (const other of [undefined, null, '', 'b', ['a']]) {
        assert.equal(ownsBackup('a', true, other), false);
    }
});
