// core/staffcase.mjs — staff time a system takes off people, in pence: the hours a month the reader's people spend on a
// task, the share of those hours a system takes off (in percent), and what one hour of a person costs at the least the
// law allows. That rate is a sourced figure the caller passes in (Phase 7 reads it, with its source, from
// core/phase7/costs.json), never a number typed here. A floor, not a top end: people cost more than the legal minimum.
// The sum is the one Phase 7's page has always shown: the hours taken off rounded to a hundredth of an hour, then whole
// pence. Pure, total, deterministic: junk in gives { ok: false, why }, never a throw.

const isNum = (x) => typeof x === 'number' && Number.isFinite(x);

/** input: { hours (0 to 744, the hours in the longest month), share (0 to 100) }; ratePence: a whole number above 0 */
export function staffTime(input, ratePence) {
  try {
    if (!Number.isSafeInteger(ratePence) || ratePence < 1) return { ok: false, why: 'a sourced hourly rate, in whole pence' };
    const i = input || {};
    if (!isNum(i.hours) || i.hours < 0 || i.hours > 744) return { ok: false, why: 'Enter hours a month, 0 to 744.' };
    if (!isNum(i.share) || i.share < 0 || i.share > 100) return { ok: false, why: 'Enter a share of 0 to 100.' };
    const hoursOff = Math.round(i.hours * i.share) / 100;
    const pencePerMonth = Math.round(hoursOff * ratePence);
    return { ok: true, hoursOff, pencePerMonth, pencePerYear: pencePerMonth * 12 };
  } catch { return { ok: false, why: 'the inputs could not be read' }; }
}

export default { staffTime };
