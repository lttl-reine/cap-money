import assert from 'node:assert/strict';
import test from 'node:test';
import { compressPhoto } from '../src/features/transaction/utils/compress-photo.ts';

test('small photos are not upscaled or repeatedly encoded', async () => {
    const attempts = [];
    const bytes = await compressPhoto(640, async edge => {
        attempts.push(edge);
        return new ArrayBuffer(82000);
    });
    assert.deepEqual(attempts, [640]);
    assert.equal(bytes.byteLength, 82000);
});

test('tries lower JPEG quality at 1080 before reducing dimensions', async () => {
    const attempts = [];
    const bytes = await compressPhoto(4000, async (edge, quality) => {
        attempts.push([edge, quality]);
        return new ArrayBuffer(attempts.length === 1 ? 150001 : 150000);
    });
    assert.deepEqual(attempts, [[1080, 0.82], [1080, 0.68]]);
    assert.equal(bytes.byteLength, 150000);
});

test('large photos shrink until the actual upload fits the byte limit', async () => {
    const bytes = await compressPhoto(3000, async edge => new ArrayBuffer(Math.ceil(edge * edge / 3)));
    assert.ok(bytes.byteLength <= 150000 && bytes.byteLength >= 100000);
    await assert.rejects(compressPhoto(1080, async () => new ArrayBuffer(200000)));
    await assert.rejects(compressPhoto(1080, async () => new ArrayBuffer(0)));
});
