import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, type ReactNode } from 'react';
import { PREFS, type Prefs } from './model';
import { NO_FILTERS, type Filters } from './discover';

export interface SideItem { id: string; t: string; min: number; when: string }
export type Tab = 'home' | 'pathway' | 'insights' | 'discover';
export type SheetName = 'privacy' | 'type' | 'why' | 'area' | 'switch' | 'part' | 'filter' | 'step' | 'setup' | 'debrief' | null;
export type SubName = 'settings' | 'kept' | 'note' | 'credits' | 'article' | 'walk' | 'reflect' | null;
export interface KeptNote { d: string; t: string; a: string[] }
export interface Sess { t: string; d: string; m: string; s: string; g: string; rp?: boolean }
export interface RCfg { scene: string; persona: string; level: 'Open' | 'Guarded' | 'Resistant'; custom: string; side: boolean; key: number }
export const KEPT_SEED: KeptNote[] = [
  { d: 'Tue, Nov 25', t: 'Pushing back on the deadline', a: ['I said the date was not realistic and offered two options.', 'My voice got quiet when she pushed back.', 'Say the trade-off first, then ask what matters most.'] },
  { d: 'Fri, Nov 14', t: 'Repair after the review', a: ['I told him the review had landed harder than I meant.', 'I was defensive before I was curious.', 'Ask what he heard before I explain what I meant.'] },
  { d: 'Mon, Nov 3', t: 'First week as a lead', a: ['Eight 1:1s in four days, most of them about workload.', 'I kept trying to fix things instead of listening.', 'Ask one more question before offering an answer.'] },
];
export const SESS_SEED: Sess[] = [
  { t: 'Planning a heavy week', d: 'Yesterday', m: '18 min', s: 'Picked the two things to protect and moved one status meeting.', g: 'This week' },
  { t: 'Setting limits on late messages', d: 'Fri', m: '24 min', s: 'Wrote a short reply you can send to late-evening requests.', g: 'This week' },
  { t: 'Feedback for a direct report', d: 'Oct. 28', m: '31 min', s: 'Rehearsed the opening, then noted what to change.', g: 'Earlier', rp: true },
  { t: 'Listening without fixing', d: 'Oct. 24', m: '12 min', s: 'Practiced repeating back what you heard before suggesting anything.', g: 'Earlier' },
];
export const RCFG0: RCfg = { scene: 'Give tough feedback', persona: 'A former peer', level: 'Guarded', custom: '', side: false, key: 0 };

export interface AppState {
  prefs: Prefs; tab: Tab; sheet: SheetName; sub: SubName; subFrom: string; toast: string; toastKey: number;
  side: { items: SideItem[]; declined: boolean }; kind: 'checkin' | 'after' | 'moved' | 'new'; saved: string[]; filters: Filters; fview: 'radar' | 'list'; area: string; partOpen: Record<string, boolean>; noteIx: number;
  scene: null | 'role' | 'article'; art: { id: string; step: string | null }; kept: KeptNote[]; wnotes: string[]; focus: number[]; drawer: boolean; sess: Sess[]; chatLive: boolean; rcfg: RCfg; kittReq: null | 'debrief'; org: 'none' | 'before' | 'after'; orgSeen: boolean; flow: null | 'intro' | 'introresults' | 'check' | 'results';
}
const SAVED_SEED = ['skill:Check your first read of a person', 'coc:calm', 'act:Write the opening for a difficult talk'];
export const INITIAL: AppState = { prefs: PREFS, tab: 'home', sheet: null, sub: null, subFrom: 'Home', toast: '', toastKey: 0, side: { items: [], declined: false }, kind: 'checkin', saved: SAVED_SEED, filters: NO_FILTERS, fview: 'radar', area: 'Giving feedback', partOpen: {}, noteIx: 0, scene: null, art: { id: 'meetings', step: null }, kept: KEPT_SEED, wnotes: [], focus: [], drawer: false, sess: SESS_SEED, chatLive: true, rcfg: RCFG0, kittReq: null, org: 'none', orgSeen: false, flow: new URLSearchParams(location.search).get('cover') === '0' ? null : 'intro' };

export type Action =
  | { type: 'tab'; tab: Tab } | { type: 'sheet'; sheet: SheetName; area?: string } | { type: 'sub'; sub: SubName; from?: string; ix?: number }
  | { type: 'toast'; text: string } | { type: 'toastOff' } | { type: 'save'; key: string } | { type: 'prefs'; patch: Partial<Prefs> }
  | { type: 'part'; key: string } | { type: 'fview'; v: 'radar' | 'list' } | { type: 'filters'; f: Filters } | { type: 'sideAdd'; item: SideItem } | { type: 'sideNo' } | { type: 'kind'; kind: AppState['kind'] } | { type: 'reset' }
  | { type: 'scene'; scene: AppState['scene']; art?: AppState['art'] } | { type: 'kept'; notes: KeptNote[] } | { type: 'wnotes'; notes: string[] } | { type: 'focus'; k: number }
  | { type: 'drawer'; on: boolean } | { type: 'sess'; sess: Sess[]; chatLive?: boolean } | { type: 'rcfg'; patch: Partial<RCfg> } | { type: 'kittReq'; req: AppState['kittReq'] } | { type: 'flow'; flow: AppState['flow'] } | { type: 'sideEnd' } | { type: 'org'; org: AppState['org'] } | { type: 'orgSeen' };

function reduce(s: AppState, a: Action): AppState {
  switch (a.type) {
    case 'tab': return { ...s, tab: a.tab, sub: null, sheet: null, scene: null, flow: null, drawer: false };
    case 'sheet': return { ...s, sheet: a.sheet, area: a.area ?? s.area, drawer: false };
    case 'sub': return { ...s, sub: a.sub, subFrom: a.from ?? s.subFrom, noteIx: a.ix ?? s.noteIx, sheet: null };
    case 'toast': return { ...s, toast: a.text, toastKey: s.toastKey + 1 };
    case 'toastOff': return { ...s, toast: '' };
    case 'save': {
      const on = !s.saved.includes(a.key);
      return { ...s, saved: on ? [...s.saved, a.key] : s.saved.filter(k => k !== a.key), toast: on ? 'Saved' : 'Removed from Saved', toastKey: s.toastKey + 1 };
    }
    case 'prefs': return { ...s, prefs: { ...s.prefs, ...a.patch } };
    case 'part': return { ...s, partOpen: { ...s.partOpen, [a.key]: !s.partOpen[a.key] } };
    case 'sideAdd': return s.side.items.some(x => x.id === a.item.id) ? s : { ...s, side: { ...s.side, items: [...s.side.items, a.item] } };
    case 'sideNo': return { ...s, side: { ...s.side, declined: true } };
    case 'kind': return { ...s, kind: a.kind, side: { items: [], declined: false } };
    case 'filters': return { ...s, filters: a.f };
    case 'fview': return { ...s, fview: a.v };
    case 'reset': return INITIAL;
    case 'scene': return { ...s, scene: a.scene, art: a.art ?? s.art, sheet: null, sub: null, flow: a.scene ? null : s.flow };
    case 'kept': return { ...s, kept: a.notes };
    case 'wnotes': return { ...s, wnotes: a.notes };
    case 'focus': { const at = s.focus.indexOf(a.k); const f = at >= 0 ? s.focus.filter(x => x !== a.k) : s.focus.length < 3 ? [...s.focus, a.k] : s.focus; return { ...s, focus: f }; }
    case 'drawer': return { ...s, drawer: a.on };
    case 'sess': return { ...s, sess: a.sess, chatLive: a.chatLive ?? s.chatLive };
    case 'rcfg': return { ...s, rcfg: { ...s.rcfg, ...a.patch } };
    case 'kittReq': return { ...s, kittReq: a.req };
    case 'flow': return { ...s, flow: a.flow, sub: null, sheet: null, scene: null };
    case 'org': return { ...s, org: a.org, orgSeen: false };
    case 'orgSeen': return { ...s, orgSeen: true };
    case 'sideEnd': return { ...s, side: { ...s.side, items: s.side.items.filter(x => x.id !== 'dana') } };
  }
}

const Ctx = createContext<{ s: AppState; d: React.Dispatch<Action> } | null>(null);
export function AppProvider({ children }: { children: ReactNode }) {
  const [s, d] = useReducer(reduce, INITIAL);
  const timer = useRef(0);
  useEffect(() => {
    if (!s.toast) return;
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => d({ type: 'toastOff' }), 2200);
    return () => clearTimeout(timer.current);
  }, [s.toast, s.toastKey]);
  const v = useMemo(() => ({ s, d }), [s]);
  return <Ctx.Provider value={v}>{children}</Ctx.Provider>;
}
export function useApp() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useApp outside AppProvider');
  const toast = useCallback((text: string) => c.d({ type: 'toast', text }), [c]);
  return { ...c, toast };
}
