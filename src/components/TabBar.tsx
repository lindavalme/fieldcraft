import { TABS } from '../mode';
import type { Tab } from '../store';
import { Icon } from './Icon';
import { TabButton } from './TabButton';

/* The four bottom tabs. `orgCount` is the number of open steps assigned by an employer, shown on Pathway. */
export function TabBar({ tab, hidden, inert, orgCount, onTab }: { tab: Tab | null; hidden: boolean; inert: { inert?: undefined }; orgCount: number; onTab: (t: Tab) => void }) {
  return (
    <nav className={`tabs${hidden ? ' hide' : ''}`} aria-label="Main" {...inert}>
      {TABS.map(t => (
        <TabButton key={t.id} on={tab === t.id} onClick={() => onTab(t.id)}>
          <span className="ico"><Icon name={t.icon} />{t.id === 'pathway' && orgCount > 0 && <b className="cnt">{orgCount}</b>}</span>{t.label}
        </TabButton>
      ))}
    </nav>
  );
}
