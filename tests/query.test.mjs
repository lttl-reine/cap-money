import test from 'node:test';
import assert from 'node:assert/strict';
import { queryClient as client } from '../src/lib/query/query-client.ts';
import { queryKeys } from '../src/lib/query/query-keys.ts';

test('deduplicate concurrent reads and isolate invalidation by backup', async t => {
    t.after(() => client.clear());
    let count = 0;
    const fetch = backup => client.fetchQuery({
        queryKey: queryKeys.transactions.list(backup),
        queryFn: async () => ++count,
    });
    assert.deepEqual(await Promise.all([fetch('a'), fetch('a')]), [1, 1]);
    assert.equal(await fetch('b'), 2);
    await client.invalidateQueries({ queryKey: queryKeys.transactions.list('a') });
    assert.equal(await fetch('b'), 2);
    assert.equal(await fetch('a'), 3);
});

test('a failed refresh keeps the previous total and reports an error', async t => {
    t.after(() => client.clear());
    const queryKey = queryKeys.transactions.list('a');
    client.setQueryData(queryKey, [{ amount: 20 }]);
    await client.invalidateQueries({ queryKey });
    await assert.rejects(client.fetchQuery({
        queryKey, queryFn: async () => { throw new Error('offline'); },
    }));
    assert.equal(client.getQueryState(queryKey).status, 'error');
    assert.deepEqual(client.getQueryData(queryKey), [{ amount: 20 }]);
});

test('avatar cache is shared across screens but isolated by user and backup', t => {
    t.after(() => client.clear());
    const key = queryKeys.avatar.detail('a', 'first');
    client.setQueryData(key, { uri: 'photo', local: false });
    assert.equal(client.getQueryData(queryKeys.avatar.detail('a', 'first')).uri, 'photo');
    assert.equal(client.getQueryData(queryKeys.avatar.detail('a', 'second')), undefined);
    assert.equal(client.getQueryData(queryKeys.avatar.detail('b', 'first')), undefined);
});
