/* Search over the whole catalog. Synonym groups, stemming and scoring. */
import { ROLES, itemsAll, type Item, type Prefs } from './model';

const SYN: string[][] = [
  ['stress','stressed','overwhelmed','overwhelm','anxious','anxiety','pressure','burnout','frazzled','worried','worry','panic','tense'],
  ['calm','relax','settle','unwind','breathe','breathing','pause','reset','mindful','mindfulness','meditate','meditation'],
  ['feedback','criticism','review','critique'],
  ['focus','focused','distracted','distraction','concentrate','attention','procrastinate','procrastination'],
  ['conflict','difficult','hard','tough','argument','confrontation','conversation','talk'],
  ['decision','decisions','priorities','prioritize','prioritise','plate','busy','workload','overloaded'],
  ['change','adapt','transition','uncertainty'],
  ['confidence','confident','doubt','imposter','speak','communication','communicate'],
  ['team','lead','leadership','manage','delegate','delegating','coach','coaching'],
  ['listen','listening','understand','empathy','bias'],
  ['optimism','setback','setbacks','positive','motivation','purpose','meaning'],
  ['sleep','tired','fatigue','exhausted','rest','wind']
];
const TYPE_WORDS: Record<string, string> = {breath:'breathe breathing calm pause stress anxiety',med:'meditate meditation mindfulness calm relax reset',act:'exercise practice try',coc:'article read',skill:'learn',course:'course learn'};
const FACTOR_WORDS: Record<string, string> = {'Staying calm':'stress anxiety overwhelm calm emotions pressure frustration feelings focus distraction attention','Handling disagreements':'listening understand conflict people bias disagreement','Giving feedback':'feedback conversation hard talk message','Handing off work':'priorities problem decision meetings prioritize plate solve delegate handoff','Dealing with change':'change learning growth adapt mistakes setbacks optimism purpose','Speaking up':'confidence communication speak'};
const stem = (w0: string) => { let w = w0.toLowerCase().replace(/[^a-z]/g, ''); if (w.length <= 4) return w; if (/ing$/.test(w)) w = w.slice(0, -3); else if (/ed$/.test(w)) w = w.slice(0, -2); else if (/es$/.test(w)) w = w.slice(0, -2); else if (/[^su]s$/.test(w)) w = w.slice(0, -1); return w.replace(/e$/, ''); };
const STOP = new Set('a an and are as at be but by can do does for from how i if in is it me my of on or so that the to we what when with you your about need help want get'.split(' ').map(w => stem(w)));
const words = (t?: string) => (t || '').split(/\s+/).map(stem).filter(w => w && !STOP.has(w));

export type SearchItem = Item | (Omit<Item, 'type'> & { type: 'course' });
function searchPool(p: Prefs): SearchItem[] {
  const r = ROLES[p.role];
  const courses: SearchItem[] = [...r.assigned, r.started, ...r.sug].filter(c => c.type !== 'Skill').map(c => ({ type: 'course' as const, key: `course:${c.t}`, t: c.t, d: c.modT || '', f: '' as const, min: 0, fmt: 'watch' as const, meta: (c.m ?? '').split(' · ').pop() ?? '' }));
  return [...itemsAll(), ...courses];
}
export function searchItems(p: Prefs, q: string, { limit = 5, prefix = false } = {}): SearchItem[] {
  const base = words(q);
  const pre = prefix ? (q.trim().split(/\s+/).pop() || '').toLowerCase().replace(/[^a-z]/g, '') : '';
  if (!base.length && pre.length < 2) return [];
  const want = new Map<string, number>();
  base.forEach(w => want.set(w, 4));
  SYN.forEach(g => { const st = g.map(stem); if (base.some(w => st.includes(w))) st.forEach(w => { if (!want.has(w)) want.set(w, 1); }); });
  if (pre.length >= 3) SYN.forEach(g => { if (g.some(w => w.startsWith(pre))) g.map(stem).forEach(w => { if (!want.has(w)) want.set(w, 1); }); });
  return searchPool(p).map(it => {
    const T = new Set(words(it.t)), D = new Set(words(it.d));
    const F = new Set(words(`${it.f || ''} ${FACTOR_WORDS[it.f] || ''} ${TYPE_WORDS[it.type] || ''} ${it.fmt || ''} ${(('media' in it && it.media) || []).join(' ')}`));
    let sc = 0;
    want.forEach((wt, w) => { if (T.has(w)) sc += 3 * wt; if (D.has(w)) sc += 2 * wt; if (F.has(w)) sc += 1.5 * wt; });
    if (pre.length >= 2) { const hit = (set: Set<string>, k: number) => { for (const w of set) if (w.startsWith(pre)) return k; return 0; }; sc += hit(T, 12) + hit(D, 8) + hit(F, 6); }
    return { it, sc };
  }).filter(x => x.sc > 0).sort((a, b) => b.sc - a.sc || (a.it.min || 99) - (b.it.min || 99)).slice(0, limit).map(x => x.it);
}
