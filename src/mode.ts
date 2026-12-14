import type { Tab } from './store';

export const TABS: { id: Tab; label: string; icon: string }[] = [
  { id: 'home', label: 'Home', icon: 'home' }, { id: 'pathway', label: 'Pathway', icon: 'route' },
  { id: 'insights', label: 'Insights', icon: 'trend' }, { id: 'discover', label: 'Discover', icon: 'compass' },
];
export const BACK: Record<Tab, string> = { home: 'Home', pathway: 'Pathway', insights: 'Insights', discover: 'Discover' };

export const GATE = new URLSearchParams(location.search).get('gate') === '1';
export const EMBED = new URLSearchParams(location.search).get('embed') === '1';
/* The hosted prototype opens behind a cover with one button, then starts at the first intro page. ?cover=0 skips both (tests, a11y, deep links). */
export const COVER = new URLSearchParams(location.search).get('cover') !== '0';
export const FRAMED = EMBED || (() => { try { return window.self !== window.top; } catch { return true; } })();
