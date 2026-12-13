import { Icon } from './Icon';
import { IconButton } from './IconButton';
import { Button } from './Button';
import { KittFace } from './KittFace';
import { useApp } from '../store';

/* Past chats: the live chat, earlier sessions, delete with the bin. */
export function Drawer({ title, onNew, onResume, onSess }: { title: string; onNew: () => void; onResume: () => void; onSess: (i: number) => void }) {
  const { s, d, toast } = useApp();
  let last = '';
  const bin = (label: string, fn: () => void) => <IconButton className="ch-del" label={`Delete chat: ${label}`} onClick={fn}><Icon name="trash" /></IconButton>;
  const items: React.ReactNode[] = [];
  s.sess.forEach((x, i) => {
    if (x.g !== last) { last = x.g; items.push(<div key={'g' + x.g} className="group">{x.g}</div>); }
    items.push(<div key={x.t} className="ch-slip"><button type="button" className="ch-open" onClick={() => onSess(i)}><b>{x.t}</b><small>{x.d} · {x.m}{x.rp ? ' · Rehearse' : ''}</small></button>{bin(x.t, () => { d({ type: 'sess', sess: s.sess.filter((_, j) => j !== i) }); toast('Chat deleted'); })}</div>);
  });
  return (
    <aside className={`drawer${s.drawer ? ' on' : ''}`} id="drawer" aria-label="Past chats" aria-hidden={!s.drawer}>
      <div className="dh"><h2>Past chats</h2><IconButton label="Close" onClick={() => d({ type: 'drawer', on: false })}><Icon name="close" /></IconButton></div>
      <div id="drawer-body">
        <Button variant="secondary" block className="newbtn" onClick={onNew}><Icon className="icf" name="plus" />New chat</Button>
        {s.chatLive && <><div className="group">Today</div><div className="ch-slip cur"><KittFace avatar /><button type="button" className="ch-open" onClick={onResume}><b>{title}</b><small>Current chat</small></button>{bin('current chat', () => { d({ type: 'sess', sess: s.sess, chatLive: false }); toast('Chat deleted'); })}</div></>}
        {items}
        {!s.chatLive && !s.sess.length ? <div className="ch-empty"><span className="ch-fern" aria-hidden="true" /><b>No chats yet</b><p>Start a new chat and it will show up here.</p></div> : <p className="ch-note">Delete a chat any time with the bin icon.</p>}
      </div>
    </aside>
  );
}
