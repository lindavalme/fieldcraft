import { describe, it, expect } from 'vitest';
import { fmtMin, stepRem, pathModel, ROLES } from '../model';
import { PREFS } from '../model';
import { countAt, COUNT_MS } from '../lib';

describe('fmtMin', () => {
  it('shows minutes under an hour and rounds to half hours after', () => {
    expect(fmtMin(25)).toBe('25 min');
    expect(fmtMin(60)).toBe('1 hr');
    expect(fmtMin(90)).toBe('1.5 hrs');
  });
});

describe('stepRem', () => {
  it('never reports less than a minute and shrinks with progress', () => {
    expect(stepRem({ min: 20 })).toBe(20);
    expect(stepRem({ min: 20, p: 100 })).toBeGreaterThanOrEqual(1);
    expect(stepRem({ min: 20, p: 50 })).toBeLessThan(20);
  });
});

describe('pathModel', () => {
  for (const role of ['leader', 'ic'] as const) {
    it(`keeps done, now and next consistent for ${role}`, () => {
      const m = pathModel({ ...PREFS, role });
      if (m.noPath) throw new Error('expected a pathway');
      expect(m.total).toBe(m.steps.length);
      expect(m.steps.filter(s => s.st === 'now').length).toBeLessThanOrEqual(1);
      expect(m.steps.filter(s => s.st === 'done').length).toBe(m.done);
      expect(m.parts.reduce((t, p) => t + p.total, 0)).toBe(m.total);
    });
  }
  it('returns an empty model with no pathway', () => {
    const m = pathModel({ ...PREFS, pathway: 'none' });
    expect(m.noPath).toBe(true);
    expect(m.total).toBe(0);
  });
  it('clamps finished progress to the number of steps', () => {
    const m = pathModel({ ...PREFS, pdone: 999 });
    expect(m.done).toBe(m.total);
    expect(m.next).toBeNull();
  });
  it('has two pathways per role', () => {
    expect(ROLES.leader.paths).toHaveLength(2);
  });
});

describe('countAt (score count-up)', () => {
  it('starts at 0, ends on the target, and never goes backwards', () => {
    let prev = 0;
    for (let t = 0; t <= COUNT_MS + 200; t += 25) {
      const v = countAt(52, t);
      expect(v).toBeGreaterThanOrEqual(prev);
      prev = v;
    }
    expect(countAt(52, 0)).toBe(0);
    expect(countAt(52, COUNT_MS + 1000)).toBe(52);
  });
});
