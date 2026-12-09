import { useEffect, useRef } from 'react';
import type { KittThread } from '../kitt';
import { Composer } from './Composer';
import { TrustLine } from './PrivacyTag';
import { KittFace } from './KittFace';

import { scrollToEnd } from '../scrollToEnd';

/* The conversation with Kitt: messages, offers, composer and the trust line. */
export function Thread({ thread, placeholder = 'Reply to Kitt', card }: { thread: KittThread; placeholder?: string; card?: React.ReactNode }) {
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => { scrollToEnd(end.current, false); }, [thread.messages.length, thread.typing, thread.offers.length, !!card]);
  return (
    <div className="kchat">
      <span className="sr-only">Current chat</span>
      <div className="kmain">
        <div className="thread" role="log" aria-live="polite" aria-label="Conversation with Kitt">
          {thread.messages.map(m => (
            <div key={m.id} className={m.who === 'me' ? 'm-me' : 'm-message m-coach'}>{m.text}</div>
          ))}
          {thread.typing && (
            <div className="typing" role="status" aria-label="Kitt is thinking">
              <KittFace mood="thinking" /><span className="ty-dots"><i /><i /><i /></span>
            </div>
          )}
          {card}
          {thread.offers.length > 0 && (
            <div className="m-chips hk-offer">
              {thread.offers.map(o => <button key={o.label} type="button" className="chip" onPointerDown={e => e.preventDefault()} onClick={o.onPick}>{o.label}</button>)}
            </div>
          )}
          <div ref={end} />
        </div>
      </div>
      <div className="kdock">
        <Composer placeholder={placeholder} label="Message Kitt" onSend={thread.sendFromSam} />
        <TrustLine />
      </div>
    </div>
  );
}
