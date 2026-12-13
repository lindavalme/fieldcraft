import { useEffect, useRef, useState } from 'react';
import { IconButton } from '../components/IconButton';
import { Icon } from '../components/Icon';
import { Button } from '../components/Button';
import { ItemRow } from '../components/Items';
import { washSvg } from '../art';
import { CONTENT } from '../content';
import { itemByKey, fmtMin, pathModel, type Item } from '../model';
import { READS } from '../data';
import { useApp } from '../store';
import { useAdvance } from '../advance';
import type { SearchItem } from '../search';

const secs = (s: string) => { const p = s.split(':'); return +p[0] * 60 + +p[1]; };
const mmss = (s: number) => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
const Wash = ({ t }: { t: string }) => <span style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: washSvg({ t, type: 'coc' }, 'wide') }} />;

function Body() {
  return (
    <>
      <p>The start of a feedback conversation sets how the rest goes. Most people tense up in the first minute, and when the other person sees that, they tense up too. A little structure helps, especially the first few times, or when the person used to be a peer.</p>
      <h2>Say why you asked to talk</h2>
      <p>Give the topic in one sentence so they are not guessing. For example: “I want to talk about how the handoff went on Tuesday.” If a chat about the weekend feels forced, skip it. A short, plain opening is easier on both of you than a long one.</p>
      <h2>Describe what you saw</h2>
      <p>Stick to what you observed: when it happened and what was said or done. “In Tuesday’s review, the update went out without the numbers.” Leave out words like always, never and careless. They start an argument about the word instead of the work.</p>
      <h2>Say what it caused</h2>
      <p>Then say the effect, in your own terms. “I rebuilt the summary that night, and the client call started late.” This is the part that makes the feedback matter, so be specific.</p>
      <h2>Ask, then stop</h2>
      <p>End with one open question, such as “How did it look from your side?” Then stay quiet. Five or ten seconds of silence feels long, but it is usually when the other person starts to talk. Try not to fill it.</p>
      <h2>Have these ready</h2>
      <ul><li>One example, with the date</li><li>The effect, in a sentence</li><li>Your question</li><li>What you would like to happen next, if you know</li></ul>
      <p>You do not need to get it perfect. If it goes badly, you can say so at the end: “I’m still learning how to do this, and I’d like to try again next week.” Most people take that well.</p>
    </>
  );
}

/* Short Reads reader, also used for a pathway Read step (the step's own text, then Mark as done). */
export function Article() {
  const { s, d } = useApp();
  const advance = useAdvance();
  const on = s.scene === 'article';
  const { id, step } = s.art;
  const a = CONTENT.shortReads.find(x => x.id === id) ?? CONTENT.shortReads[0];
  const [prog, setProg] = useState(0), [aud, setAud] = useState(0), [audOn, setAudOn] = useState(false), [vid, setVid] = useState(0), [vidOn, setVidOn] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);
  useEffect(() => { setProg(0); setAud(0); setAudOn(false); setVid(0); setVidOn(false); scroller.current?.scrollTo({ top: 0 }); }, [id, step, on]);
  const ADUR = a.aud ? secs(a.aud) : 0, VDUR = a.dur ? secs(a.dur) : 0;
  useEffect(() => { if (!audOn) return; const t = window.setInterval(() => setAud(x => { if (x + 1 >= ADUR) { setAudOn(false); return ADUR; } return x + 1; }), 1000); return () => clearInterval(t); }, [audOn, ADUR]);
  useEffect(() => { if (!vidOn) return; const t = window.setInterval(() => setVid(x => { if (x + 1 >= VDUR) { setVidOn(false); return 0; } return x + 1; }), 1000); return () => clearInterval(t); }, [vidOn, VDUR]);
  const back = () => { d({ type: 'scene', scene: null }); d({ type: 'tab', tab: step ? 'home' : 'discover' }); };
  const real = a.id === 'meetings';
  const more = CONTENT.shortReads.filter(x => x.id !== a.id).slice(0, 2).map(x => itemByKey('coc:' + x.id) as Item | undefined).filter((x): x is Item => !!x);
  const title = step ?? a.t, stepMin = step ? pathModel(s.prefs).steps.find(x => x.t === step)?.min ?? 5 : 0;
  return (
    <section id="v-article" className={`view${on ? ' on' : ''}`} aria-hidden={!on}>
      <div className="art-bar"><IconButton label="Back" onClick={back}><Icon name="back" /></IconButton><span className="art-kind">Short Read</span><span /></div>
      <div className="art-prog" id="art-prog"><i style={{ width: `${prog}%` }} /></div>
      <div className="art-scroll" id="art-scroll" ref={scroller} onScroll={e => { const t = e.currentTarget, max = t.scrollHeight - t.clientHeight; setProg(max > 0 ? Math.min(100, (t.scrollTop / max) * 100) : 0); }}>
        <article>
          <div className="art-hero" id="art-hero">
            {!step && a.dur
              ? <button type="button" className={`inv vid${vidOn ? ' playing' : ''}`} aria-label={vidOn ? 'Pause video' : 'Play video'} onClick={() => setVidOn(v => !v)}><span className="vbg art"><Wash t={a.t} /></span><span className="play"><Icon name="playfill" /></span><span className="vctrl"><span className="vt">{mmss(vid)}</span><span className="vtrack"><i style={{ width: `${(vid / VDUR) * 100}%` }} /></span><span className="vt vtot">{a.dur}</span><i className="vfs"><Icon name="expand" /></i></span></button>
              : <div className="art-hero-img art" aria-hidden="true"><Wash t={title} /></div>}
          </div>
          <h1 className="art-title" id="art-title">{title}</h1>
          <p className="art-meta" id="art-meta">{step ? `${fmtMin(stepMin)} · Read` : [a.m, ...a.media].join(' · ')}</p>
          <div className="art-media" id="art-media">
            {!step && a.aud && <div className="card aud"><button type="button" className="aud-btn" aria-label={audOn ? 'Pause read-aloud' : 'Play read-aloud'} onClick={() => setAudOn(v => !v)}><Icon className="icf" name={audOn ? 'pause' : 'play'} /></button><div className="aud-txt"><b>Listen to this Short Read</b><small>{aud ? `${mmss(aud)} / ${a.aud}` : `Read aloud · ${a.aud}`}</small><div className="aud-bar"><i style={{ width: `${(aud / ADUR) * 100}%` }} /></div></div></div>}
          </div>
          {step
            ? <div className="art-body">{(READS[step] ?? []).map((x, i) => <p key={i}>{x}</p>)}<Button block className="art-done" onClick={advance}>Mark as done</Button></div>
            : real ? <div className="art-body"><Body /></div>
              : <div className="art-skel" id="art-skel">{Array.from({ length: 10 }, (_, i) => <i key={i} />)}</div>}
          {!step && <div className="art-more"><div className="group">Keep reading</div><div id="art-more-list">{more.map(it => <ItemRow key={it.key} it={it as unknown as SearchItem} />)}</div></div>}
        </article>
      </div>
    </section>
  );
}
