import { pathModel } from './model';
import { useApp } from './store';
import { hopFrom, hop } from './hop';

const stepName = (n: { t: string }) => n.t;

/* Finish the next step: go to Pathway, fly the pin, move the count on, and open the part-done sheet when a part is complete (js/pathway.js advanceStep). */
export function useAdvance() {
  const { s, d, toast } = useApp();
  return () => {
    const m = pathModel(s.prefs);
    d({ type: 'scene', scene: null }); d({ type: 'tab', tab: 'pathway' });
    if (m.noPath || !m.next) return;
    const pt = m.parts.find(p => p.st === 'now');
    hopFrom(); hop.pop = m.next.i;
    const after = pathModel({ ...s.prefs, pdone: m.done + 1 });
    d({ type: 'prefs', patch: { pdone: m.done + 1 } });
    if (pt && after.parts.find(p => p.n === pt.n)?.st === 'done') d({ type: 'sheet', sheet: 'part', area: String(pt.n) });
    else toast(`Step done. ${after.next ? stepName(after.next) : 'Finish'} is next.`);
  };
}
