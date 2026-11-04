// core/staffcase.mjs: the staff time a system takes off, at the sourced legal minimum; the sum Phase 7's page shows
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import S, { staffTime } from './staffcase.mjs';
import { barredIn } from './economy.mjs';

const COSTS = JSON.parse(readFileSync(new URL('./phase7/costs.json', import.meta.url), 'utf8'));
const CLAIMS6 = JSON.parse(readFileSync(new URL('./phase6/claims.json', import.meta.url), 'utf8'));

test('staffTime · the page\'s starting figures, at the sourced rate', () => {
  assert.equal(COSTS.nlwPence, 1271);
  assert.deepEqual(staffTime({ hours: 12, share: 70 }, COSTS.nlwPence), { ok: true, hoursOff: 8.4, pencePerMonth: 10676, pencePerYear: 128112 });
  assert.deepEqual(staffTime({ hours: 16, share: 75 }, COSTS.nlwPence), { ok: true, hoursOff: 12, pencePerMonth: 15252, pencePerYear: 183024 });
});

test('staffTime · the hours rounded to a hundredth, then whole pence, as the page has always done', () => {
  assert.deepEqual(staffTime({ hours: 1, share: 33.333 }, 1271), { ok: true, hoursOff: 0.33, pencePerMonth: 419, pencePerYear: 5028 });
  assert.deepEqual(staffTime({ hours: 0.005, share: 100 }, 1000), { ok: true, hoursOff: 0.01, pencePerMonth: 10, pencePerYear: 120 });
  assert.deepEqual(staffTime({ hours: 3, share: 50 }, 3), { ok: true, hoursOff: 1.5, pencePerMonth: 5, pencePerYear: 60 });
  assert.equal(staffTime({ hours: 10, share: 10 }, 7).pencePerMonth, 7);
});

test('staffTime · boundaries hold at both ends', () => {
  for (const ok of [{ hours: 0, share: 50 }, { hours: 744, share: 50 }, { hours: 10, share: 0 }, { hours: 10, share: 100 }]) assert.equal(staffTime(ok, 1271).ok, true, JSON.stringify(ok));
  assert.deepEqual(staffTime({ hours: 0, share: 0 }, 1271), { ok: true, hoursOff: 0, pencePerMonth: 0, pencePerYear: 0 });
  assert.deepEqual(staffTime({ hours: 744, share: 100 }, 1), { ok: true, hoursOff: 744, pencePerMonth: 744, pencePerYear: 8928 });
  assert.equal(staffTime({ hours: 1, share: 1 }, 1).ok, true, 'one penny an hour is a rate');
});

test('staffTime · each bad input refused with its reason', () => {
  for (const r of [0, -1, 12.71, '1271', NaN, Infinity, 2 ** 53]) assert.deepEqual(staffTime({ hours: 1, share: 1 }, r), { ok: false, why: 'a sourced hourly rate, in whole pence' }, String(r));
  for (const h of [-0.01, 744.01, '12', NaN, Infinity, null]) assert.equal(staffTime({ hours: h, share: 50 }, 1271).why, 'Enter hours a month, 0 to 744.', String(h));
  for (const s of [-0.01, 100.01, '70', NaN, -Infinity, undefined]) assert.equal(staffTime({ hours: 1, share: s }, 1271).why, 'Enter a share of 0 to 100.', String(s));
  assert.equal(staffTime(null, 1271).why, 'Enter hours a month, 0 to 744.');
  assert.equal(staffTime(undefined, 1271).why, 'Enter hours a month, 0 to 744.');
  const trap = {}; Object.defineProperty(trap, 'hours', { get() { throw new Error('no'); } });
  assert.deepEqual(staffTime(trap, 1271), { ok: false, why: 'the inputs could not be read' });
  assert.equal(S.staffTime, staffTime);
});

test('the module carries none of the sealed barred words (Phase 6 and Phase 7 hold their pages to them)', () => {
  const src = readFileSync(new URL('./staffcase.mjs', import.meta.url), 'utf8');
  assert.deepEqual(barredIn(src, CLAIMS6.barred, true), []);
});
