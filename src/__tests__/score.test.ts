import { describe, it, expect } from 'vitest';
import { answerToScore, applyAward, overall, reassess, roomThisWeek, WEEK_MS, type Award, type Scores } from '../score';

const base: Scores = { 'Giving feedback': 60, 'Staying calm': 45 };
const t0 = 1_000_000_000_000;

describe('answerToScore', () => {
  it('maps 1 to 5 onto 30, 45, 60, 75, 90', () => {
    expect([1, 2, 3, 4, 5].map(n => answerToScore(n as 1 | 2 | 3 | 4 | 5))).toEqual([30, 45, 60, 75, 90]);
  });
});

describe('applyAward', () => {
  it('never gives more than +1 in one award', () => {
    expect(applyAward(base, [], 'Giving feedback', 5, t0).applied).toBe(1);
  });
  it('stops at +2 per area in a week, then allows more once the week has passed', () => {
    let s = base, log: Award[] = [];
    for (let i = 0; i < 3; i++) ({ scores: s, log } = applyAward(s, log, 'Giving feedback', 1, t0 + i * 1000));
    expect(s['Giving feedback']).toBe(62);
    expect(roomThisWeek(log, 'Giving feedback', t0 + 5000)).toBe(0);
    expect(applyAward(s, log, 'Giving feedback', 1, t0 + WEEK_MS + 5000).applied).toBe(1);
  });
  it('counts each area on its own', () => {
    const a = applyAward(base, [], 'Giving feedback', 1, t0);
    const b = applyAward(a.scores, a.log, 'Staying calm', 1, t0);
    expect(b.scores['Staying calm']).toBe(46);
  });
  it('never lowers a score or goes past 100', () => {
    expect(applyAward(base, [], 'Giving feedback', -3, t0).scores).toBe(base);
    expect(applyAward({ x: 100 }, [], 'x', 1, t0).applied).toBe(0);
  });
  it('ignores unknown areas', () => {
    expect(applyAward(base, [], 'Nope', 1, t0).applied).toBe(0);
  });
});

describe('reassess and overall', () => {
  it('blends 60% new and 40% old, and is the only way to go down', () => {
    expect(reassess({ a: 80 }, { a: 50 }).a).toBe(62);
  });
  it('averages areas for the overall number', () => {
    expect(overall({ a: 50, b: 60 })).toBe(55);
    expect(overall({})).toBe(0);
  });
});
