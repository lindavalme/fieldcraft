/* Score rules from the score-system proposal (2026-11-30). Pure functions; the prototype UI still shows sample scores.
   - The starting check sets a baseline per area (answers 1 to 5 map to 30, 45, 60, 75, 90).
   - Activity adds small awards: no single award above +1, and at most +2 per area in any 7 days.
   - Scores never drop from activity. They can only change down at a reassessment.
   - A reassessment blends 60% new check and 40% old estimate. */

export type Scores = Record<string, number>;
export interface Award { area: string; at: number; pts: number }

export const MAX_AWARD = 1;
export const MAX_PER_AREA_PER_WEEK = 2;
export const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

export const answerToScore = (answer: 1 | 2 | 3 | 4 | 5): number => 15 + answer * 15;

export const overall = (s: Scores): number => {
  const v = Object.values(s);
  return v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length) : 0;
};

/** Points left for an area in the 7 days before `now`. */
export const roomThisWeek = (log: Award[], area: string, now: number): number =>
  Math.max(0, MAX_PER_AREA_PER_WEEK - log.filter(a => a.area === area && now - a.at < WEEK_MS && now >= a.at).reduce((t, a) => t + a.pts, 0));

/** Adds an award if the rules allow it. Returns the new scores and log, and the points actually applied (0 to 1). */
export function applyAward(scores: Scores, log: Award[], area: string, pts: number, now: number) {
  if (!(area in scores)) return { scores, log, applied: 0 };
  const applied = Math.min(Math.max(0, pts), MAX_AWARD, roomThisWeek(log, area, now), 100 - scores[area]);
  if (applied <= 0) return { scores, log, applied: 0 };
  return { scores: { ...scores, [area]: scores[area] + applied }, log: [...log, { area, at: now, pts: applied }], applied };
}

/** Blend a fresh check into the old estimate: 60% new, 40% old. This is the only place a score can fall. */
export const reassess = (old: Scores, fresh: Scores): Scores =>
  Object.fromEntries(Object.keys(old).map(k => [k, Math.round(0.6 * (fresh[k] ?? old[k]) + 0.4 * old[k])]));
