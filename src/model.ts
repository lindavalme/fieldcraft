/* Typed model: roles, pathways, catalog items, "what's next". Pure functions. */
import { CONTENT, type Fmt, type PathwayDef } from './content';
import type { AreaName } from './data';

export type Role = 'leader' | 'ic';
export type StepType = 'Course' | 'Skill' | 'Activity' | 'Practice' | 'Check-in';
export interface Prefs {
  ai: boolean; role: Role; learn: 'assigned' | 'progress' | 'fresh'; pprog: 'start' | 'mid' | 'almost' | 'done';
  pdone: number | null; pathway: 'set' | 'none'; npaths: '1' | '2'; primary: 0 | 1; name: string;
}
export const PREFS: Prefs = { ai: true, role: 'leader', learn: 'assigned', pprog: 'mid', pdone: null, pathway: 'set', npaths: '1', primary: 0, name: 'Sam' };

/* ---------- formats and times ---------- */
export const MODE_LABEL: Record<Fmt, string> = { read: 'Read', watch: 'Watch', listen: 'Listen', practice: 'Practice' };
export const MODE_ICON: Record<Fmt, string> = { read: 'read', watch: 'watch', listen: 'listen', practice: 'sprout' };
export const fmtMin = (n: number) => { if (n < 60) return `${n} min`; const h = Math.round(n / 30) / 2; return `${h} ${h === 1 ? 'hr' : 'hrs'}`; };
export const fmtLabel = (f?: string) => MODE_LABEL[f as Fmt] ?? 'Read';
export const fmtIcon = (f?: string) => MODE_ICON[f as Fmt] ?? 'read';

export const SKILL_ALL = CONTENT.skills;
export const SKILLS = SKILL_ALL.filter(s => s.browse);
export const SKILL_FORMAT: Record<string, Fmt> = Object.fromEntries(SKILL_ALL.map(s => [s.t, s.fmt]));
const skillMin = (t: string) => SKILL_ALL.find(s => s.t === t)?.min ?? 20;
export const courseOf = (t: string) => CONTENT.courses.find(c => c.t === t);
export const modeOf = (x: { type: StepType; t: string }): Fmt => x.type === 'Skill' ? (SKILL_FORMAT[x.t] ?? 'read') : x.type === 'Course' ? 'watch' : 'practice';

export interface Step { t: string; type: StepType; min: number; ph?: boolean; part: number; p?: number; mod?: string; modT?: string }
export interface Part { n: number; f: AreaName; title: string; steps: Step[] }
export interface Path { name: string; midAt: number; at: number; parts: Part[]; steps: Step[] }
export const stepRem = (x: { min: number; p?: number }) => { const r = (x.min * (100 - (x.p || 0))) / 100; return r < 10 ? Math.max(1, Math.round(r)) : Math.round(r / 5) * 5; };
export const stepName = (x: { type: StepType; t: string }) => (x.type === 'Check-in' ? 'Check in' : x.t);

function mkPath(def: PathwayDef): Path {
  const parts: Part[] = def.order.map((f, i) => {
    const steps: Step[] = (def.skills[f] ?? []).map(t => ({ t, type: 'Skill' as const, min: skillMin(t), part: i }));
    (def.courses[f] ?? []).forEach(c => steps.push({ t: c.t, type: 'Course', min: c.min ?? courseOf(c.t)?.min ?? 60, part: i }));
    if (def.practice.f === f) steps.push({ t: def.practice.t, type: 'Practice', min: 15, ph: true, part: i });
    steps.push({ t: `Check in: Part ${i + 1}`, type: 'Check-in', min: 3, ph: true, part: i });
    return { n: i + 1, f, title: CONTENT.factors[f].title, steps };
  });
  const steps = parts.flatMap(p => p.steps);
  Object.assign(steps[def.midAt], def.first);
  return { name: def.name, midAt: def.midAt, at: def.at, parts, steps };
}
export const PATH_LEAD = mkPath(CONTENT.pathways.lead);
export const PATH_STEADY = mkPath(CONTENT.pathways.steady);

/* ---------- roles ---------- */
export interface Assigned { t: string; p: number; mod: string; modT: string; left?: string; min: number; act: string; req?: boolean; why?: string; type?: 'Skill'; m?: string; img?: string }
export interface RoleData { leadership: boolean; focus: AreaName[]; paths: [Path, Path]; freshWhy: string; assigned: Assigned[]; started: Assigned; sug: Assigned[] }
export const ROLES: Record<Role, RoleData> = {
  leader: {
    leadership: true, focus: ['Handling disagreements', 'Staying calm', 'Handing off work'], paths: [PATH_LEAD, PATH_STEADY],
    freshWhy: 'Supports Leading your first team',
    assigned: [
      { t: 'Your first year leading people', p: 40, mod: 'Section 3 of 5', modT: 'Having your first feedback conversation', left: 'About 40 min left', min: 40, act: 'Plan one feedback conversation this week' },
      { t: 'Running team meetings people want to attend', req: true, p: 0, mod: 'Section 1 of 4', modT: 'Inviting the quiet voices', left: 'About 2 hrs', min: 120, act: '' },
    ],
    started: { t: 'Handing work to people who used to be your peers', p: 60, mod: 'Section 3 of 4', modT: 'Saying what done looks like', left: 'About 25 min left', min: 25, act: 'Hand off one task you usually keep' },
    sug: [
      { t: 'Coaching a direct report', p: 0, mod: 'Section 1 of 5', modT: 'Coaching versus telling', why: 'Supports Leading your first team', min: 180, act: 'Block 20 minutes this week to start Coaching' },
      { t: 'Spot your own stress signals', type: 'Skill', p: 0, why: 'Strengthens how you lead', mod: '', modT: '', left: '', min: 0, act: '' },
      { t: 'Say the hard thing plainly', type: 'Skill', p: 0, mod: '', modT: '', left: '', min: 0, act: '' },
    ],
  },
  ic: {
    leadership: false, focus: ['Staying calm', 'Speaking up', 'Handling disagreements'], paths: [PATH_STEADY, PATH_LEAD],
    freshWhy: 'Supports Keeping your head under pressure',
    assigned: [
      { t: 'Getting useful feedback from peers', p: 25, mod: 'Section 2 of 4', modT: 'Asking a specific question', left: 'About 35 min left', min: 35, act: 'Ask one teammate about one thing you did last week' },
      { t: 'Fair treatment on a team', req: true, p: 0, mod: 'Section 1 of 3', modT: 'What fair looks like in daily work', left: 'About 1 hr', min: 60, act: '' },
    ],
    started: { t: 'Writing a status update people read', p: 35, mod: 'Section 2 of 3', modT: 'Put the decision first', left: 'About 30 min left', min: 30, act: 'Rewrite one update so the ask is in the first line' },
    sug: [
      { t: 'Setting expectations with your manager', p: 0, mod: 'Section 1 of 4', modT: 'Learn what your manager needs from you', min: 120, act: 'Block 20 minutes this week to start' },
      { t: 'Say the hard thing plainly', type: 'Skill', p: 0, mod: '', modT: '', left: '', min: 0, act: '' },
      { t: 'Get back to work after an interruption', type: 'Skill', p: 0, why: 'A quick win for this week', mod: '', modT: '', left: '', min: 0, act: '' },
    ],
  },
};
Object.values(ROLES).forEach(ro => [...ro.assigned, ro.started, ...ro.sug].forEach(x => {
  if (x.type === 'Skill') { const s = SKILL_ALL.find(k => k.t === x.t)!; x.m = `${s.min} min`; x.min = s.min; x.img = s.img; }
  else x.m = courseOf(x.t)?.m;
}));

/* ---------- pathway model ---------- */
export interface ModelStep extends Step { i: number; org: boolean; req: boolean; st: 'done' | 'now' | 'next' }
export interface ModelPart extends Part { steps: ModelStep[]; done: number; total: number; st: 'done' | 'now' | 'next' }
export interface PathModel {
  noPath: boolean; r: RoleData; path?: Path; steps: ModelStep[]; parts: ModelPart[]; done: number; total: number;
  next: ModelStep | null; left: number; orgOut: Assigned[]; others: { idx: number; name: string; done: number; total: number; next: Step | null }[];
}
export const curPath = (p: Prefs) => ROLES[p.role].paths[p.primary];
export const activePaths = (p: Prefs): Path[] => { if (p.pathway === 'none') return []; const ps = ROLES[p.role].paths; return p.npaths === '2' ? [ps[p.primary], ps[(1 - p.primary) as 0 | 1]] : [ps[p.primary]]; };
export function pathModel(p: Prefs): PathModel {
  const r = ROLES[p.role];
  if (p.pathway === 'none') return { noPath: true, r, steps: [], parts: [], done: 0, total: 0, next: null, left: 0, orgOut: p.learn === 'assigned' ? r.assigned : [], others: [] };
  const path = curPath(p), n = path.steps.length;
  const done = p.pdone != null ? Math.min(p.pdone, n) : { start: 0, mid: path.midAt, almost: n - 2, done: n }[p.pprog];
  const org = (x: Step) => (p.learn === 'assigned' ? r.assigned.find(a => a.t === x.t) : undefined);
  const steps: ModelStep[] = path.steps.map((x, i) => ({ ...x, i, org: !!org(x), req: !!(org(x)?.req), st: i < done ? 'done' : i === done ? 'now' : 'next', p: i < done ? 100 : i === done ? x.p || 0 : 0 }));
  const left = steps.filter(x => x.st !== 'done').reduce((t, x) => t + stepRem(x), 0);
  const parts: ModelPart[] = path.parts.map(pt => {
    const ps = steps.filter(x => x.part === pt.n - 1), d = ps.filter(x => x.st === 'done').length;
    return { ...pt, steps: ps, done: d, total: ps.length, st: d === ps.length ? 'done' : ps.some(x => x.st === 'now') ? 'now' : 'next' };
  });
  const orgOut = p.learn === 'assigned' ? r.assigned.filter(a => !path.steps.some(x => x.t === a.t)) : [];
  const others = p.npaths === '2' ? [(1 - p.primary) as 0 | 1].map(i => { const q = r.paths[i]; return { idx: i, name: q.name, done: q.at, total: q.steps.length, next: q.steps[q.at] ?? null }; }) : [];
  return { r, path, steps, parts, done, total: n, next: steps[done] ?? null, left, orgOut, others, noPath: false };
}

/* ---------- catalog ---------- */
export type ItemType = 'skill' | 'coc' | 'act' | 'breath' | 'med' | 'course';
export interface Item { type: ItemType; key: string; id?: string; t: string; d: string; min: number; img?: string; f: AreaName | ''; fmt: Fmt; meta: string; media?: string[]; dur?: string; tone?: string }
export const itemsAll = (): Item[] => [
  ...SKILLS.map(s => ({ type: 'skill' as const, key: `skill:${s.t}`, t: s.t, d: s.d ?? '', min: s.min, img: s.img, f: s.f ?? '' as const, fmt: SKILL_FORMAT[s.t] ?? 'read', meta: `${s.min} min` })),
  ...CONTENT.shortReads.map(x => ({ type: 'coc' as const, key: `coc:${x.id}`, id: x.id, t: x.t, d: x.d, img: x.img, f: x.f, fmt: x.fmt, min: x.min, meta: `${x.min} min`, media: x.media, dur: x.dur })),
  ...CONTENT.activities.map(x => ({ type: 'act' as const, key: `act:${x.t}`, t: x.t, d: x.d, f: x.f, fmt: 'practice' as const, min: x.min, meta: `${x.min} min` })),
  ...CONTENT.breathing.map(x => ({ type: 'breath' as const, key: `breath:${x.t}`, t: x.t, d: x.d, f: '' as const, fmt: 'practice' as const, min: x.min, tone: x.tone, meta: `${x.min} min` })),
  ...CONTENT.meditations.map(x => ({ type: 'med' as const, key: `med:${x.t}`, t: x.t, d: x.d, f: '' as const, fmt: 'listen' as const, min: x.min, tone: x.tone, meta: `${x.min} min` })),
];
export const itemByKey = (k: string) => itemsAll().find(i => i.key === k);
export const bld = (f: string) => `Builds ${CONTENT.builds[f as AreaName] ?? f.toLowerCase()}`;
export const metaLine = (it: { type: ItemType; fmt: Fmt; meta: string }, withType = false) =>
  [withType && CONTENT.types[it.type] && !CONTENT.types[it.type].toLowerCase().includes(fmtLabel(it.fmt).toLowerCase()) ? CONTENT.types[it.type] : '', fmtLabel(it.fmt), it.meta].filter(Boolean).join(' · ');

/* ---------- areas ---------- */
export interface Dim { n: AreaName; a: number; b: number; w: Record<Role, string> }
export const DIMS: Dim[] = [
  { n: 'Giving feedback', a: 68, b: 74, w: { leader: 'Hard feedback put off tends to grow. Saying it plainly and kindly keeps trust and gives people something they can use.', ic: 'Hard feedback put off tends to grow. Saying it plainly and kindly keeps relationships strong and helps your ideas land.' } },
  { n: 'Handling disagreements', a: 50, b: 57, w: { leader: 'A disagreement does not have to cost you the relationship. Staying curious helps you find out what the other person needs and settle it together.', ic: 'A disagreement does not have to cost you the relationship. Staying curious helps you reach a better answer together.' } },
  { n: 'Handing off work', a: 52, b: 63, w: { leader: 'Handing work off well frees your time. Saying what good looks like, then stepping back, lets your team grow into it.', ic: 'Work slips when a handoff is unclear. Saying what you are passing on, and what done looks like, builds trust.' } },
  { n: 'Dealing with change', a: 49, b: 60, w: { leader: 'Plans change, and your team watches how you take it. Adjusting quickly keeps people steady and moving.', ic: 'Plans change often. Adjusting quickly keeps you productive while things settle.' } },
  { n: 'Staying calm', a: 43, b: 56, w: { leader: 'Tense moments are when your team looks to you. Staying steady helps everyone think clearly.', ic: 'Tense moments are when mistakes happen. Staying steady helps you think clearly and avoid words you would take back.' } },
  { n: 'Speaking up', a: 44, b: 58, w: { leader: 'Concerns that go unsaid come back bigger. Speaking up early helps problems surface while they are still small.', ic: 'Ideas and concerns lose their value the longer they wait. Speaking up in the moment helps you be heard.' } },
];
export const lowFactor = () => DIMS.slice().sort((a, b) => a.b - b.b)[0];
export const AREA_PICKS: Record<AreaName, string[]> = {
  'Giving feedback': ['coc:meetings', 'act:Write the opening for a difficult talk', 'skill:Say the hard thing plainly'],
  'Handling disagreements': ['skill:Ask one more question before you answer', 'act:Separate what you feel from what you will do', 'skill:Check your first read of a person'],
  'Handing off work': ['act:Sort your list into mine, theirs and dropped', 'skill:Say what done looks like', 'skill:Check in without taking the work back'],
  'Dealing with change': ['coc:change', 'skill:When a plan falls apart', 'coc:purpose'],
  'Staying calm': ['coc:calm', 'skill:Spot your own stress signals', 'breath:Two breaths before you answer'],
  'Speaking up': ['skill:Say the hard thing plainly', 'coc:calm', 'act:Write the opening for a difficult talk'],
};
export const pathwayKeys = (p: Prefs) => new Set(activePaths(p).flatMap(q => q.steps).filter(x => x.type === 'Skill').map(x => `skill:${x.t}`));
export function growPicks(p: Prefs): Item[] {
  if (!ROLES[p.role].leadership) return [];
  const low = lowFactor(), inPath = pathwayKeys(p);
  return itemsAll().filter(x => x.f === low.n && !inPath.has(x.key)).slice(0, 3);
}

/* ---------- what's next ---------- */
export const STEP_ACT: Record<StepType, string> = { Course: 'course', Skill: 'skill', Activity: 'activity', Practice: 'quick', 'Check-in': 'quick' };
export const estimate = (x: { min: number; p?: number }) => `About ${fmtMin(stepRem(x))}${(x.p ?? 0) > 0 ? ' left' : ''}`;
export const stepMeta = (x: ModelStep) => `${MODE_LABEL[modeOf(x)]} · ${x.st === 'now' && (x.p ?? 0) > 0 ? `${fmtMin(stepRem(x))} left` : fmtMin(x.min)}`;
export interface HeroCard { t: string; type?: string; p?: number; mod?: string; modT?: string; left?: string; m?: string; act?: string; actName?: string; min?: number }
export interface Hero { kind: 'pathway' | 'org' | 'progress' | 'fresh'; why: string; c: HeroCard; step?: ModelStep; m?: PathModel }
const stepAsHero = (x: ModelStep, r: RoleData): HeroCard => {
  const src = [...r.assigned, r.started, ...r.sug].find(c => c.t === x.t);
  return { t: x.t, type: x.type, p: x.p || 0, mod: x.mod || x.type, modT: x.modT || fmtMin(x.min), left: estimate(x), m: stepMeta(x), act: src?.act || '', actName: STEP_ACT[x.type] };
};
export function heroFor(p: Prefs): Hero {
  const r = ROLES[p.role];
  if (p.pathway === 'set') {
    const m = pathModel(p), x = m.next;
    if (x) return { kind: x.org ? 'org' : 'pathway', why: x.org ? 'From your org' : 'Next step on your pathway', c: stepAsHero(x, r), step: x, m };
  }
  if (p.learn === 'assigned') return { kind: 'org', why: 'From your org', c: r.assigned[0] };
  if (p.learn === 'progress') return { kind: 'progress', why: 'Pick up where you left off', c: r.started };
  return { kind: 'fresh', why: r.freshWhy, c: r.sug[0] };
}

/* The pathway an employer assigned, or -1. 'before': each role's own pathway, set up front. 'after': the one Sam did not pick. */
export const orgIdxOf = (org: 'none' | 'before' | 'after', p: Prefs): number => org === 'before' ? (p.role === 'leader' ? 0 : 1) : org === 'after' ? 1 - p.primary : -1;
