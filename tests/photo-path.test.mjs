import assert from 'node:assert/strict';
import test from 'node:test';
import { ownedObject, photoFolder, photoPrefix } from '../src/features/transaction/utils/photo-path.ts';

test('transaction stores a stable private object reference', () => {
    const path = photoPrefix + photoFolder('owner', 'backup-1', 'tx_1') + 'file.jpg';
    assert.equal(ownedObject(path, 'owner', 'backup-1', 'tx_1'), 'owner/backup-1/tx_1/file.jpg');
});

test('reject references outside the active user, backup or transaction', () => {
    for (const value of ['other/b/t/file.jpg', 'u/other/t/file.jpg', 'u/b/other/file.jpg',
        'u/b/t/../other.jpg', 'u/b/t/f.jpg?token=abc', 'u/b/t/f.png']) {
        assert.throws(() => ownedObject(photoPrefix + value, 'u', 'b', 't'));
    }
    assert.throws(() => photoFolder('u', '../b', 't'));
});
