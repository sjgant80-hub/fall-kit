// costcase.mjs — the cost case on the Fall Kit page's "For a business": what an AI helper costs a team a year, three ways,
// like for like. (1) A rented assistant seat for each person: Microsoft 365 Copilot, the seat in the basis. (2) Fall Kit
// with the team's own key to a frontier model, paying the provider for the words each question sends and gets back:
// Claude Sonnet 5, the frontier rate in the basis. Recycling is NOT counted here (the basis carries no cache rate), so this
// line is a ceiling: with the opening recycled it is lower. (3) Fall Kit with the model in each person's own browser,
// paying only the laptop's extra electricity: the basis's laptop-chip draw, for as many hours a year as the reader says,
// and by default all of them (the basis's always-on year), so it is never understated. Off costs nothing at all.
//
// Every external figure is read from the vendored, sourced basis (basis/basis.json, byte for byte from
// sovereign-enterprise at the commit basis/SOURCES.json names); the people, the questions, the words and the hours are
// the reader's own. Every line rises by CPI each year after the first. No price of ours appears here: the kit is MIT and
// has none. Pure, total, deterministic (integer powers by repeated multiplication): garbage in gives { ok: false, why },
// never a throw.

export const DEFAULTS = Object.freeze({ people: 20, questionsPerWeek: 50, tokensIn: 2150, tokensOut: 400, years: 3 });
export const BASIS_KEYS = Object.freeze(['seat.copilot', 'frontier', 'fxGbpPerUsd', 'laptopExtraWatts', 'hoursPerYear', 'electricityPencePerKwh', 'cpi']);

const isNum = (x) => typeof x === 'number' && Number.isFinite(x) && x >= 0;
const r2 = (x) => Math.round(x * 100) / 100;

/** the basis entries the case reads, each a sourced number; null when one is missing or unreadable */
function figures(basis) {
  const b = basis || {}, f = (k) => b[k] || {};
  const out = {
    seat: f('seat.copilot').value, apiIn: f('frontier').inPerM, apiOut: f('frontier').outPerM, fx: f('fxGbpPerUsd').value,
    watts: f('laptopExtraWatts').value, year: f('hoursPerYear').value, pence: f('electricityPencePerKwh').value, cpi: f('cpi').value,
  };
  return Object.values(out).every(isNum) ? out : null;
}

/** the unit of each figure the basis states without one, read off the basis's own key names; words, never numbers */
export const UNITS = Object.freeze({ fxGbpPerUsd: 'pounds per US dollar', laptopExtraWatts: 'watts', hoursPerYear: 'hours a year', electricityPencePerKwh: 'pence per kWh', cpi: 'a year, as a fraction' });

/** where each figure came from, for the page to list beside the numbers: what it is, its unit, its source */
export function sourcesOf(basis) {
  try { return BASIS_KEYS.map((k) => ({ key: k, what: basis[k].what || basis[k].product, unit: basis[k].unit || UNITS[k], source: basis[k].source })); } catch { return []; }
}

/** a yearly cost carried over `years`, rising by CPI each year after the first */
export function over(perYear, cpi, years) {
  let total = 0, factor = 1;
  for (let y = 0; y < years; y++) { total += perYear * factor; factor *= 1 + cpi; }
  return r2(total);
}

/**
 * The case. input (all optional, defaults above): people (a whole number, 1 to 100,000), questionsPerWeek (each person,
 * 0 to 10,000), tokensIn and tokensOut (each question, 0 to 1,000,000), hoursPerYear (the hours each laptop runs the model;
 * 0 to the basis's year; left out, the whole year), years (1 to 10). All money in pounds.
 */
export function aiCase(basis, input) {
  try {
    const f = figures(basis);
    if (!f) return { ok: false, why: 'a sourced basis with every figure the case reads' };
    const i = { ...DEFAULTS, hoursPerYear: f.year, ...(input || {}) };
    if (!Number.isInteger(i.people) || i.people < 1 || i.people > 100000) return { ok: false, why: 'people: a whole number, 1 to 100,000' };
    if (!isNum(i.questionsPerWeek) || i.questionsPerWeek > 10000) return { ok: false, why: 'questions a week: 0 to 10,000 each' };
    if (!isNum(i.tokensIn) || !isNum(i.tokensOut) || i.tokensIn > 1e6 || i.tokensOut > 1e6) return { ok: false, why: 'words a question, in tokens: 0 to 1,000,000 each way' };
    if (!isNum(i.hoursPerYear) || i.hoursPerYear > f.year) return { ok: false, why: 'hours a year the model runs: 0 to ' + f.year };
    if (!Number.isInteger(i.years) || i.years < 1 || i.years > 10) return { ok: false, why: 'years: 1 to 10' };
    const questions = i.people * i.questionsPerWeek * 52;                                            // a year, the whole team
    const seats = r2(i.people * 12 * f.seat);                                                        // a rented seat each
    const ownKey = r2(questions * (i.tokensIn * f.apiIn + i.tokensOut * f.apiOut) / 1e6 * f.fx);      // the provider, per word
    const inBrowser = r2(i.people * f.watts * i.hoursPerYear / 1000 * f.pence / 100);                 // the laptops' extra draw
    const perYear = { seats, ownKey, inBrowser, off: 0 };
    const total = Object.fromEntries(Object.entries(perYear).map(([k, v]) => [k, over(v, f.cpi, i.years)]));
    return {
      ok: true, inputs: i, questions, perYear, over: total,
      savingPerYear: { ownKey: r2(seats - ownKey), inBrowser: r2(seats - inBrowser) },
      savingOver: { ownKey: r2(total.seats - total.ownKey), inBrowser: r2(total.seats - total.inBrowser) },
    };
  } catch { return { ok: false, why: 'the inputs could not be read' }; }
}

export default { DEFAULTS, BASIS_KEYS, UNITS, sourcesOf, over, aiCase };
