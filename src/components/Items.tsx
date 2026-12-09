import { Icon } from './Icon';
import { Art } from '../art';
import { bld, fmtIcon, fmtLabel, metaLine, type Item } from '../model';
import { useApp, type Action } from '../store';
import type { SearchItem } from '../search';

export function SaveButton({ k }: { k: string }) {
  const { s, d } = useApp();
  const on = s.saved.includes(k);
  return (
    <button type="button" className="sv" aria-pressed={on} aria-label={on ? 'Remove from Saved' : 'Save'} onClick={e => { e.stopPropagation(); d({ type: 'save', key: k }); }}>
      <Icon className="icf" name={on ? 'bookmarkfill' : 'bookmark'} />
    </button>
  );
}

const open = (toast: (t: string) => void, it: SearchItem, d?: (a: Action) => void) => () => it.type === 'coc' && d ? d({ type: 'scene', scene: 'article', art: { id: (it as { id?: string }).id ?? it.key.replace('coc:', ''), step: null } }) :
  toast(it.type === 'course' ? 'Course opens here' : it.type === 'skill' ? 'Skill opens here' : it.type === 'act' ? 'Activity opens here' : 'Guided breathing and meditations are not in this prototype yet');
const onKey = (fn: () => void) => (e: React.KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(); } };

/* A list row: title and meta on the left, a square thumbnail on the right. */
export function ItemRow({ it, type = false, eyebrow = true, save = true }: { it: SearchItem; type?: boolean; eyebrow?: boolean; save?: boolean }) {
  const { toast, d } = useApp();
  const go = open(toast, it, d);
  const tags = (('media' in it && it.media) || []).filter(k => k !== 'Video');
  return (
    <div className="srow cocrow" role="button" tabIndex={0} onClick={go} onKeyDown={onKey(go)}>
      <span className="cct">
        {eyebrow && it.f && <span className="eyebrow">{bld(it.f)}</span>}
        <b>{it.t}</b>
        <span className="cfoot">
          <span className="meta"><span>{metaLine(it as Item, type)}</span>{tags.map(k => <span key={k} className="tag tag-m">{k}</span>)}</span>
          {save && <SaveButton k={it.key} />}
        </span>
      </span>
      <Art it={it as Item} mode="sq" cls="cthumb">{'dur' in it && it.dur && <Icon className="vp" name="playfill" />}</Art>
    </div>
  );
}

/* A shelf card: the cover sits inside the card as a rounded rectangle, text below. */
export function SkillCard({ it, quick = false }: { it: Item; quick?: boolean }) {
  const { toast, d } = useApp();
  const go = open(toast, it, d);
  return (
    <div className="card skcard">
      <button type="button" className="sk-open" aria-label={it.t} onClick={go} />
      <Art it={it} mode="wide" cls="sk-img" />
      <span className="sk-body">
        <span className="eyebrow">{quick ? (it.type === 'coc' ? 'Short Read' : it.type === 'act' ? 'Activity' : it.type === 'breath' ? 'Guided breathing' : it.type === 'med' ? 'Meditation' : 'Skill') : bld(it.f || '')}</span>
        <span className="sk-t">{it.t}</span>
        <span className="sk-d">{it.d}</span>
        <span className="sk-f">
          <span className="sk-m"><Icon name={fmtIcon(it.fmt)} />{quick ? `${it.min} min` : `${fmtLabel(it.fmt)} · ${it.min} min`}</span>
          <SaveButton k={it.key} />
        </span>
      </span>
    </div>
  );
}
