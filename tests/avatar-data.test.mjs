import test from 'node:test';
import assert from 'node:assert/strict';
import { avatarPrefix, isAvatarData } from '../src/features/profile/utils/avatar-data.ts';

test('avatar data accepts JPEG data URIs and rejects external URLs or oversized data', () => {
    assert.equal(isAvatarData(avatarPrefix + '/9j/2Q=='), true);
    for (const input of [null, 'https://example.org/image', avatarPrefix, avatarPrefix + '/9j/?',
        avatarPrefix + '/9j/' + 'A'.repeat(524288)]) {
        assert.equal(isAvatarData(input), false);
    }
});
