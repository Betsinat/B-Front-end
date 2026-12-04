import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createGate, createGlobalLimit } from '../../src/limits.js';
import { createLogger } from '../../src/logger.js';

test('global limit: N per minute, resets next window', () => {
  let t = 0;
  const g = createGlobalLimit(2, () => t);
  assert.equal(g.tryTake(), true);
  assert.equal(g.tryTake(), true);
  assert.equal(g.tryTake(), false);
  t += 60_000;
  assert.equal(g.tryTake(), true);
});

test('gate: max in flight, waiters get the next free slot, others time out', async () => {
  const gate = createGate(1, 50);
  const r1 = await gate.acquire();
  assert.ok(r1);
  const waiting = gate.acquire();
  assert.equal(gate.waiting, 1);
  r1();
  const r2 = await waiting;
  assert.ok(r2);
  assert.equal(gate.active, 1);
  const timedOut = await gate.acquire(); // r2 still held, 50ms wait expires
  assert.equal(timedOut, null);
  r2();
  assert.equal(gate.active, 0);
});

test('logger: only allowlisted fields, free text redacted', () => {
  const lines = [];
  const log = createLogger({ sink: (l) => lines.push(JSON.parse(l)) });
  log.request({ method: 'POST', path: '/chat', status: 200, ms: 5, message: 'my secret question', ip: '1.2.3.4' });
  log.event('x', { reason: 'he hit me yesterday' });
  log.error('boom', Object.assign(new Error('user text inside error'), { name: 'SyntaxError' }));
  const all = JSON.stringify(lines);
  assert.ok(!all.includes('secret') && !all.includes('1.2.3.4') && !all.includes('hit me') && !all.includes('user text'));
  assert.equal(lines[1].reason, '[redacted]');
  assert.equal(lines[2].error_name, 'SyntaxError');
});
