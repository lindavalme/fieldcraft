/* Discover helpers: recent activity, the plan's keys, and the filter rule. Ported from js/discover.js. */
import { activePaths, growPicks, pathwayKeys, type Item, type Prefs } from './model';

export const RECENT: { key: string; when: string; p?: number }[] = [{ key: 'coc:calm', when: 'Yesterday' }, { key: 'skill:Check your first read of a person', when: 'Mon', p: 40 }];
export const ACT_META = (x: { min: number }) => `${x.min} min`;
export interface Filters { fmt: string[]; fac: string[]; len: 'lt5' | '5-15' | 'gt15' | null }
export const NO_FILTERS: Filters = { fmt: [], fac: [], len: null };
export const planKeys = (p: Prefs) => new Set([...pathwayKeys(p), ...growPicks(p).map(x => x.key)]);
void activePaths;
export function rowMatchesFilter(it: Item, f: Filters) {
  if (f.fmt.length && !f.fmt.includes(it.fmt)) return false;
  if (f.fac.length && !f.fac.includes(it.f)) return false;
  if (f.len === 'lt5' && !(it.min < 5)) return false;
  if (f.len === '5-15' && !(it.min >= 5 && it.min <= 15)) return false;
  if (f.len === 'gt15' && !(it.min > 15)) return false;
  return true;
}
