// page.test.mjs — the Fall Kit page explains itself, carries the business case, and every number written into its text
// is the number the kernel that makes it gives. A figure typed into prose that drifts from its kernel fails here.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { OPUS_5_5, talkCost } from './recycle.mjs';
import { DEFAULTS } from './costcase.mjs';

const html = readFileSync(new URL('./index.html', import.meta.url), 'utf8');
const text = html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ');
const says = (s) => assert.ok(text.includes(s), 'the page does not say: ' + s);
const valueOf = (id) => { const m = new RegExp('<input id="' + id + '"[^>]*\\bvalue="([^"]*)"').exec(html); return m ? Number(m[1]) : null; };
const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));

test('it explains itself: what it is, start here, how it works, the blueprint, the business case, the paper', () => {
  for (const id of ['start', 'how', 'recycling', 'keys', 'socket', 'try', 'blueprint', 'embed', 'business', 'cost', 'paper']) assert.ok(ids.has(id), '#' + id);
  for (const s of ['Start here', 'How it works', 'Blueprint', 'For a business', 'What it does for each role', 'Security, data protection and compliance', 'Rolling it out', 'Support and ownership', 'Risks, answered straight', 'The case for the board', 'The paper', 'Honest limits']) says(s);
  assert.match(html, /<figure class="diagram"[^>]*aria-label="[^"]{60,}">\s*<svg/, 'the flow is drawn');
  for (const role of ['CEO', 'CFO', 'COO', 'CTO / CISO', 'Teams', 'Procurement']) assert.ok(html.includes('<td><strong>' + role + '</strong></td>'), role);
});

test('every link to a section lands on one, and no id is used twice', () => {
  const names = [...new Set([...html.matchAll(/href="#([a-z0-9-]+)"/g)].map((m) => m[1]))];
  assert.ok(names.length >= 10);
  for (const n of names) assert.ok(ids.has(n), '#' + n);
  const all = [...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(all.filter((x, i) => all.indexOf(x) !== i), []);
});

test('every element the page scripts drive is on the page, and every module they import is in the repo', () => {
  // the page's own scripts: the inlined kit between its markers makes its own elements at run time, so it is left out
  const own = html.replace(/<!-- FALL_KIT_BEGIN[\s\S]*?<!-- FALL_KIT_END[^>]*-->/, ' ');
  assert.notEqual(own, html, 'the kit is inlined between its markers');
  const scripts = [...own.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]).join('\n');
  // every way the scripts name an element: getElementById, the $ helper, the num/val input readers, a #selector, and the id lists they loop over
  const used = new Set([
    ...[...scripts.matchAll(/(?:getElementById|\$|num|val)\('([a-z0-9-]+)'\)/g)].map((m) => m[1]),
    ...[...scripts.matchAll(/querySelector(?:All)?\('#([a-z0-9-]+)/g)].map((m) => m[1]),
    ...[...scripts.matchAll(/for \(const id of \[([^\]]+)\]\)/g)].flatMap((m) => [...m[1].matchAll(/'([a-z0-9-]+)'/g)].map((x) => x[1])),
  ]);
  for (const id of ['try-go', 'trace-go', 'calc-out', 'c-opening', 'c-seat', 'sock-sum', 'sock-table', 'cc-people', 'cc-hours', 'cc-years', 'cc-out', 'cc-line', 'cc-sources', 'cc-currency']) assert.ok(used.has(id), 'the scripts drive #' + id);
  for (const id of used) assert.ok(ids.has(id), '#' + id);
  for (const m of scripts.matchAll(/from '\.\/([^']+)'/g)) assert.ok(existsSync(new URL('./' + m[1], import.meta.url)), m[1]);
  assert.ok(existsSync(new URL('./basis/basis.json', import.meta.url)));
});

test('the recycling figures written in the text are recycle.mjs\'s', () => {
  const usd = (x) => '$' + String(x);
  says('a cache read costs ' + usd(OPUS_5_5.read.toFixed(2)) + ' per million tokens instead of ' + usd(OPUS_5_5.input));
  says('writing it costs ' + usd(OPUS_5_5.write) + ' per million, once');
  says('at least ' + OPUS_5_5.min + ' tokens');
  const talk = { opening: valueOf('c-opening'), asked: valueOf('c-asked'), answered: valueOf('c-answered'), questions: valueOf('c-questions') };
  const t = talkCost(talk);
  assert.equal(t.ok, true);
  says('each of ' + talk.questions + ' questions pays for ' + (talk.opening + talk.asked).toLocaleString('en-GB') + ' tokens in at ' + usd(OPUS_5_5.input) + ' a million and ' + talk.answered + ' out at ' + usd(OPUS_5_5.output) + ' a million: ' + usd(t.plain.toFixed(4)) + ' a talk');
  says('the ' + talk.opening.toLocaleString('en-GB') + '-token opening is written once at ' + usd(OPUS_5_5.write) + ' a million and read back ' + (talk.questions - 1) + ' times at ' + usd(OPUS_5_5.read.toFixed(2)) + ' a million');
  says(usd(t.recycled.toFixed(4)) + ' a talk');
  const people = valueOf('c-people'), talks = valueOf('c-talks');
  says(people + ' people × ' + talks + ' talks = ' + people * talks + ' talks a month');
});

test('the cost case starts at costcase.mjs\'s defaults, reads the sourced basis, and names no price of ours', () => {
  assert.equal(valueOf('cc-people'), DEFAULTS.people);
  assert.equal(valueOf('cc-q'), DEFAULTS.questionsPerWeek);
  assert.equal(valueOf('cc-in'), DEFAULTS.tokensIn);
  assert.equal(valueOf('cc-tout'), DEFAULTS.tokensOut);
  assert.equal(valueOf('cc-years'), DEFAULTS.years);
  assert.equal(valueOf('cc-hours'), null, 'left empty: every hour of the year is counted');
  assert.match(html, /import \{ aiCase, sourcesOf \} from '\.\/costcase\.mjs'/);
  assert.match(html, /fetch\('\.\/basis\/basis\.json'/);
  assert.match(html, /\$\('cc-currency'\)\.textContent = 'Currency, as the basis states it: ' \+ BASIS\.currency/, 'the currency line is the basis\'s own words');
  for (const bad of [/per seat a month from us/i, /our price/i, /\bpricing tier/i, /\bairdrop\b/i, /\bcrypto/i]) assert.doesNotMatch(text, bad);
});

test('the cost case names the model its own-key line is priced at, and the ratio to the kit\'s default is the two sources\' own', () => {
  const basis = JSON.parse(readFileSync(new URL('./basis/basis.json', import.meta.url), 'utf8'));
  assert.equal(basis.frontier.product, 'Claude Sonnet 5 (API)');
  says('the own-key line is at the frontier rate in the basis, Claude Sonnet 5\'s published API rate');
  // "twice" is written in the text: it must be what recycle.mjs's Opus 5.5 rates are to the basis's frontier rates, both ways
  assert.equal(OPUS_5_5.input / basis.frontier.inPerM, 2);
  assert.equal(OPUS_5_5.output / basis.frontier.outPerM, 2);
  says('on Claude Opus 5.5, the kit\'s default, the own-key line is twice that before recycling');
  assert.match(html, /'a year with your own key, at the Claude Sonnet 5 rate, recycling not counted; '/, 'the own-key tile says which rate it is at');
  says('The kit\'s default, Claude Opus 5.5, is twice that per token');
});

test('security answers the processor question and the supply-chain question', () => {
  says('Under UK GDPR and GDPR:');
  says('it is not a processor, because nothing it handles reaches us');
  says('the one-line loader fetches the newest kit from this repository\'s site on every load');
  says('copy the kit in with porter.mjs and serve it from your own host');
});

test('the blueprint\'s count of the kit\'s tests is the count in test.mjs', () => {
  const n = (readFileSync(new URL('./test.mjs', import.meta.url), 'utf8').match(/^test\(/gm) || []).length;
  says('test.mjs : ' + n + ' tests');
});

test('the supplier, the support terms and the credits are on the page', () => {
  assert.match(html, /Supplied by <a href="https:\/\/www\.ai-nativesolutions\.com"[^>]*>AI Native Solutions<\/a>/);
  says('Support, service levels, warranty and liability are agreed per deployment');
  says('keeps running without us');
  says('Powered by the Konomi architecture, created by Thomas Frumkin.');
  says('MIT');
});
