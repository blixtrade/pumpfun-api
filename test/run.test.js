import { test, assert, calls, reset } from './harness.js';
import { pump } from '../index.js';

test('has the pump.fun calls', () => { for (const f of ['launches', 'graduating', 'graduated', 'curveProgress', 'firstBuyers', 'bundles', 'coinCreator', 'creatorTrades', 'holdersTop', 'safety']) assert.equal(typeof pump[f], 'function', f); });
test('launches', async () => { reset(); const d = await pump.launches({ limit: 3 }); assert.ok(d.launches.length); assert.match(calls[0].url, /\/v1\/memecoin\/launches\?limit=3$/); });
test('bad mint fails before a request', async () => { reset(); assert.throws(() => pump.curveProgress('nope'), /doesn't look like/); assert.equal(calls.length, 0); });
test('padLaunches accepts a launchpad slug', async () => { reset(); await pump.padLaunches('pumpfun'); assert.match(calls[0].url, /\/v1\/memecoin\/pads\/pumpfun\/launches$/); });
test('padStats accepts a launchpad slug', async () => { reset(); await pump.padStats('letsbonk'); assert.match(calls[0].url, /\/v1\/memecoin\/pads\/letsbonk\/stats$/); });
test('bad pad fails before a request', async () => { reset(); assert.throws(() => pump.padLaunches(''), /doesn't look like a launchpad/); assert.throws(() => pump.padStats('../etc'), /doesn't look like a launchpad/); assert.equal(calls.length, 0); });
test('bad wallet fails before a request', async () => { reset(); assert.throws(() => pump.creator('nope'), /doesn't look like/); assert.equal(calls.length, 0); });
test('null options does not throw', async () => { reset(); const d = await pump.launches(null); assert.ok(d.launches.length); assert.match(calls[0].url, /\/v1\/memecoin\/launches$/); await pump.firstBuyers('So11111111111111111111111111111111111111112', null); assert.match(calls[1].url, /\/v1\/memecoin\/token\/So11111111111111111111111111111111111111112\/first-buyers$/); });
test('launches honours timeoutMs', async () => { reset(); await assert.rejects(() => pump.launches({ limit: 99, timeoutMs: 1 }), /timed out|TimeoutError|aborted/i); });
test('launches honours signal', async () => { reset(); const c = new AbortController(); c.abort(new Error('user-aborted')); await assert.rejects(() => pump.launches({ signal: c.signal }), /user-aborted/); });
