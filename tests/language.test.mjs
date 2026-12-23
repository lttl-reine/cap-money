import test from 'node:test';
import assert from 'node:assert/strict';
import { translator, vietnamese } from '../src/messages.ts';

test('both languages preserve placeholders and provide nonempty labels', () => {
    const placeholders = text => text.match(/\{\w+\}/g)?.sort() ?? [];
    for (const [key, translated] of Object.entries(vietnamese)) {
        assert.equal(translator('en')(key), key);
        assert.ok(translated.trim(), key);
        assert.deepEqual(placeholders(key), placeholders(translated), key);
    }
});

test('changing the language only translates the surrounding message', () => {
    for (const name of ['Income', 'Savings', 'Tiền trọ', 'Travel $& {name}']) {
        assert.equal(translator('vi')('Delete “{name}”?', { name }), 'Xóa “' + name + '”?');
        assert.equal(translator('en')('Delete “{name}”?', { name }), 'Delete “' + name + '”?');
    }
});
