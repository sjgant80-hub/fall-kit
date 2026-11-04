// the For a business cost case: every figure from the sourced basis, like for like, the reader's inputs, never a throw
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import CC, { DEFAULTS, BASIS_KEYS, UNITS, sourcesOf, over, aiCase } from './costcase.mjs';

const RAW = readFileSync(new URL('./basis/basis.json', import.meta.url));
const BASIS = JSON.parse(RAW.toString('utf8'));
const PINS = JSON.parse(readFileSync(new URL('./basis/SOURCES.json', import.meta.url), 'utf8'));
const base = (patch) => ({ ...BASIS, ...patch });
const r2 = (x) => Math.round(x * 100) / 100;

test('the basis is the vendored file, byte for byte as pinned', () => {
  const pin = PINS.files.find((f) => f.path === 'basis/basis.json');
  assert.equal(createHash('sha256').update(RAW).digest('hex'), pin.sha256);
  assert.equal(pin.repo, 'sovereign-enterprise');
  assert.match(pin.commit, /^[0-9a-f]{40}$/);
});

test('aiCase · the default case, every line from the sourced basis', () => {
  const r = aiCase(BASIS, {});
  assert.equal(r.ok, true);
  assert.deepEqual(r.inputs, { ...DEFAULTS, hoursPerYear: 8760 });
  assert.equal(r.questions, 52000);
  assert.deepEqual(r.perYear, { seats: 5544, ownKey: 325.41, inBrowser: 644.12, off: 0 });
  assert.deepEqual(r.over, { seats: 17152.92, ownKey: 1006.81, inBrowser: 1992.88, off: 0 });
  assert.deepEqual(r.savingPerYear, { ownKey: 5218.59, inBrowser: 4899.88 });
  assert.deepEqual(r.savingOver, { ownKey: 16146.11, inBrowser: 15160.04 });
  assert.deepEqual(aiCase(BASIS), r, 'no input is the defaults');
  assert.deepEqual(aiCase(BASIS, null), r);
});

test('aiCase · each line is its own sum, on the basis figures', () => {
  const r = aiCase(BASIS, { people: 3, questionsPerWeek: 10, tokensIn: 1000, tokensOut: 200, hoursPerYear: 100, years: 1 });
  assert.equal(r.questions, 3 * 10 * 52);
  assert.equal(r.perYear.seats, r2(3 * 12 * BASIS['seat.copilot'].value));
  assert.equal(r.perYear.ownKey, r2(1560 * (1000 * BASIS.frontier.inPerM + 200 * BASIS.frontier.outPerM) / 1e6 * BASIS.fxGbpPerUsd.value));
  assert.equal(r.perYear.inBrowser, r2(3 * BASIS.laptopExtraWatts.value * 100 / 1000 * BASIS.electricityPencePerKwh.value / 100));
  assert.deepEqual(r.perYear, { seats: 831.6, ownKey: 4.7, inBrowser: 1.1, off: 0 });
  assert.deepEqual(r.over, r.perYear, 'one year is the year itself');
  assert.deepEqual(r.savingPerYear, { ownKey: 826.9, inBrowser: 830.5 });
});

test('aiCase · the figures move with the basis, not with anything typed', () => {
  assert.equal(aiCase(base({ 'seat.copilot': { value: 30 } }), {}).perYear.seats, 20 * 12 * 30);
  assert.equal(aiCase(base({ frontier: { inPerM: 1, outPerM: 0 } }), {}).perYear.ownKey, r2(52000 * 2150 / 1e6 * BASIS.fxGbpPerUsd.value));
  assert.equal(aiCase(base({ frontier: { inPerM: 0, outPerM: 1 } }), {}).perYear.ownKey, r2(52000 * 400 / 1e6 * BASIS.fxGbpPerUsd.value));
  assert.equal(aiCase(base({ fxGbpPerUsd: { value: 1 } }), {}).perYear.ownKey, r2(52000 * 8300 / 1e6));
  assert.equal(aiCase(base({ laptopExtraWatts: { value: 10 } }), {}).perYear.inBrowser, r2(20 * 10 * 8760 / 1000 * BASIS.electricityPencePerKwh.value / 100));
  assert.equal(aiCase(base({ electricityPencePerKwh: { value: 10 } }), {}).perYear.inBrowser, r2(20 * 15 * 8760 / 1000 * 10 / 100));
  assert.equal(aiCase(base({ hoursPerYear: { value: 1000 } }), {}).perYear.inBrowser, r2(20 * 15 * 1000 / 1000 * BASIS.electricityPencePerKwh.value / 100));
  const flat = aiCase(base({ cpi: { value: 0 } }), {});
  assert.deepEqual(flat.over, { seats: 5544 * 3, ownKey: r2(325.41 * 3), inBrowser: r2(644.12 * 3), off: 0 }, 'a CPI of 0 is a figure, not a gap');
});

test('aiCase · boundaries hold at both ends of every input', () => {
  for (const ok of [{ people: 1 }, { people: 100000 }, { questionsPerWeek: 0 }, { questionsPerWeek: 10000 }, { tokensIn: 0, tokensOut: 0 }, { tokensIn: 1e6 }, { tokensOut: 1e6 }, { hoursPerYear: 0 }, { hoursPerYear: 8760 }, { years: 1 }, { years: 10 }]) assert.equal(aiCase(BASIS, ok).ok, true, JSON.stringify(ok));
  const none = aiCase(BASIS, { questionsPerWeek: 0, hoursPerYear: 0 });
  assert.deepEqual([none.perYear.ownKey, none.perYear.inBrowser, none.questions], [0, 0, 0]);
  assert.deepEqual(none.savingPerYear, { ownKey: 5544, inBrowser: 5544 });
  assert.equal(aiCase(BASIS, { people: 1, years: 1 }).over.seats, r2(12 * BASIS['seat.copilot'].value));
  assert.equal(aiCase(BASIS, { years: 10 }).over.seats, over(5544, BASIS.cpi.value, 10));
});

test('aiCase · each bad input refused with its reason', () => {
  const why = (i) => aiCase(BASIS, i).why;
  for (const p of [0, -1, 1.5, 100001, '20', NaN]) assert.equal(why({ people: p }), 'people: a whole number, 1 to 100,000', String(p));
  for (const q of [-1, 10000.5, '5', Infinity]) assert.equal(why({ questionsPerWeek: q }), 'questions a week: 0 to 10,000 each', String(q));
  for (const t of [{ tokensIn: -1 }, { tokensOut: -1 }, { tokensIn: 1e6 + 1 }, { tokensOut: 1e6 + 1 }, { tokensIn: 'x' }, { tokensOut: NaN }]) assert.equal(why(t), 'words a question, in tokens: 0 to 1,000,000 each way', JSON.stringify(t));
  for (const h of [-1, 8760.5, '100', Infinity]) assert.equal(why({ hoursPerYear: h }), 'hours a year the model runs: 0 to 8760', String(h));
  assert.equal(aiCase(base({ hoursPerYear: { value: 2000 } }), { hoursPerYear: 2001 }).why, 'hours a year the model runs: 0 to 2000', 'the ceiling is the basis\'s year');
  for (const y of [0, 11, 2.5, '3']) assert.equal(why({ years: y }), 'years: 1 to 10', String(y));
  const trap = {}; Object.defineProperty(trap, 'people', { enumerable: true, get() { throw new Error('no'); } });
  assert.deepEqual(aiCase(BASIS, trap), { ok: false, why: 'the inputs could not be read' });
});

test('aiCase · refuses a basis missing any figure it reads', () => {
  const refused = { ok: false, why: 'a sourced basis with every figure the case reads' };
  assert.deepEqual(aiCase(null, {}), refused);
  assert.deepEqual(aiCase(undefined, {}), refused);
  for (const k of BASIS_KEYS) { const b = { ...BASIS }; delete b[k]; assert.deepEqual(aiCase(b, {}), refused, k); }
  assert.deepEqual(aiCase(base({ cpi: { value: -0.1 } }), {}), refused);
  assert.deepEqual(aiCase(base({ frontier: { inPerM: 2 } }), {}), refused);
  assert.deepEqual(aiCase(base({ frontier: { outPerM: 10 } }), {}), refused);
  assert.deepEqual(aiCase(base({ 'seat.copilot': { value: Infinity } }), {}), refused);
  assert.deepEqual(aiCase(base({ fxGbpPerUsd: { value: '0.75' } }), {}), refused);
});

test('over · CPI on every year after the first, compounding', () => {
  assert.equal(over(100, 0.1, 1), 100);
  assert.equal(over(100, 0.1, 2), 210);
  assert.equal(over(100, 0.1, 3), 331);
  assert.equal(over(100, 0, 4), 400);
  assert.equal(over(100, 0.1, 0), 0);
  assert.equal(over(1, 0.005, 2), 2.01, 'rounded to the penny');
});

test('sourcesOf · every figure the case reads, with what it is and where it came from', () => {
  const s = sourcesOf(BASIS);
  assert.deepEqual(s.map((x) => x.key), [...BASIS_KEYS]);
  const by = Object.fromEntries(s.map((x) => [x.key, x]));
  assert.equal(by['seat.copilot'].what, 'Microsoft 365 Copilot (enterprise)', 'a product names itself');
  assert.match(by['seat.copilot'].source, /^https:\/\/www\.microsoft\.com\//);
  assert.equal(by.frontier.what, 'Claude Sonnet 5 (API)');
  assert.match(by.frontier.source, /^https:\/\/platform\.claude\.com\//);
  assert.match(by.laptopExtraWatts.what, /^Intel Core i7-1255U/, 'a figure says what it is');
  for (const k of ['seat.copilot', 'frontier', 'fxGbpPerUsd', 'laptopExtraWatts', 'electricityPencePerKwh', 'cpi']) assert.match(by[k].source, /^https:\/\//, k);
  // every figure carries a unit: the basis's own where it states one, else the words its key name says
  assert.equal(by['seat.copilot'].unit, 'GBP per user per month', 'the basis\'s own unit comes first');
  assert.equal(by.frontier.unit, 'USD per million tokens');
  assert.deepEqual(Object.fromEntries(['fxGbpPerUsd', 'laptopExtraWatts', 'hoursPerYear', 'electricityPencePerKwh', 'cpi'].map((k) => [k, by[k].unit])),
    { fxGbpPerUsd: 'pounds per US dollar', laptopExtraWatts: 'watts', hoursPerYear: 'hours a year', electricityPencePerKwh: 'pence per kWh', cpi: 'a year, as a fraction' });
  for (const x of s) assert.ok(typeof x.unit === 'string' && x.unit.length > 0 && !/\d/.test(UNITS[x.key] || ''), x.key);
  assert.equal(sourcesOf({ ...BASIS, cpi: { ...BASIS.cpi, unit: 'per cent' } }).find((x) => x.key === 'cpi').unit, 'per cent', 'a unit in the basis wins over the key name');
  assert.ok(Object.isFrozen(UNITS));
  assert.deepEqual(sourcesOf(null), []);
  assert.deepEqual(sourcesOf({}), []);
});

test('the module carries no price of ours and the defaults are frozen', () => {
  assert.ok(Object.isFrozen(DEFAULTS) && Object.isFrozen(BASIS_KEYS));
  assert.deepEqual(DEFAULTS, { people: 20, questionsPerWeek: 50, tokensIn: 2150, tokensOut: 400, years: 3 });
  assert.equal(CC.aiCase, aiCase); assert.equal(CC.over, over); assert.equal(CC.sourcesOf, sourcesOf);
  assert.equal(CC.DEFAULTS, DEFAULTS); assert.equal(CC.BASIS_KEYS, BASIS_KEYS); assert.equal(CC.UNITS, UNITS);
});
