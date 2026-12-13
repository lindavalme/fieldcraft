import { useRef, useState } from 'react';
import { IconButton } from './IconButton';
import { Icon } from './Icon';

/* The one composer: a pill at rest that grows into a soft rectangle as Sam types. */
export function Composer({ placeholder, label, onSend, onOpen }: { placeholder: string; label: string; onSend: (text: string) => void; onOpen?: () => void }) {
  const [text, setText] = useState('');
  const ref = useRef<HTMLTextAreaElement>(null);
  const send = () => {
    const t = text.trim();
    if (!t) return;
    onSend(t);
    setText('');
  };
  return (
    <div className="composer">
      <IconButton label="Speak"><Icon name="mic" /></IconButton>
      <div className="field">
        <textarea
          ref={ref}
          rows={1}
          value={text}
          placeholder={placeholder}
          aria-label={label}
          enterKeyHint="send"
          autoComplete="off"
          onFocus={onOpen}
          onChange={e => setText(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } }}
        />
      </div>
      <button type="button" className="send" aria-label="Send" onClick={send}><Icon name="up" /></button>
    </div>
  );
}
