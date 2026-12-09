import { useCallback, useRef, useState } from 'react';
import { prefersReducedMotion } from './lib';

export interface Message { id: number; who: 'me' | 'kitt'; text: string }
export interface Offer { label: string; onPick: () => void }

/* One Kitt thread, shared by the Home sheet and the Ask Kitt sheet. Replies are scripted. */
export function useKittThread() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [typing, setTyping] = useState(false);
  const [offers, setOffers] = useState<Offer[]>([]);
  const id = useRef(0);
  const add = useCallback((who: Message['who'], text: string) => setMessages(m => [...m, { id: ++id.current, who, text }]), []);

  const say = useCallback((text: string, then?: () => void) => {
    setTyping(true);
    const wait = prefersReducedMotion() ? 200 : Math.round(Math.min(2200, 700 + text.length * 8) * (0.9 + Math.random() * 0.25));
    window.setTimeout(() => { setTyping(false); add('kitt', text); then?.(); }, wait);
  }, [add]);

  const handler = useRef<null | ((text: string) => void)>(null);   /* the screen decides how Kitt answers typed text */
  const sendFromSam = useCallback((text: string) => {
    add('me', text);
    setOffers([]);
    if (handler.current) handler.current(text);
    else say('Thanks for telling me. Take a minute, and I am here when you want to talk it through.');
  }, [add, say]);
  const sayAll = useCallback((texts: string[], then?: () => void) => { const run = (i: number) => { if (i >= texts.length) { then?.(); return; } say(texts[i], () => run(i + 1)); }; run(0); }, [say]);

  const offer = useCallback((list: Offer[]) => setOffers(list.map(o => ({ label: o.label, onPick: () => { setOffers([]); add('me', o.label); o.onPick(); } }))), [add]);
  const reset = useCallback(() => { setMessages([]); setTyping(false); setOffers([]); }, []);
  return { messages, typing, offers, say, sayAll, add, offer, sendFromSam, reset, handler };
}
export type KittThread = ReturnType<typeof useKittThread>;
