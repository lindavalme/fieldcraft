const { chromium } = require('playwright');
const fs = require('fs');
const OUT = '/tmp/w/frames';
fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });

const I = {
  chat: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
  branch: '<line x1="6" x2="6" y1="3" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',
  zap: '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
  lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  list: '<path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/><path d="M13 6h8"/><path d="M13 12h8"/><path d="M13 18h8"/>',
  trend: '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>',
};
// side: L or R, y = fraction of phone height from top
const CALLS = {
  a: { i: 'chat', t: 'One check-in at a time', side: 'R', y: 0.2 },
  b: { i: 'branch', t: 'Kitt offers a side step', side: 'R', y: 0.62 },
  c: { i: 'zap', t: 'Practice opens ready to go', side: 'R', y: 0.2 },
  e: { i: 'list', t: 'Debrief with one thing to try', side: 'R', y: 0.3 },
};

const CSS = `
html,body{background:linear-gradient(135deg,#E8ECE6 0%,#D9E0DA 100%)!important;overflow:hidden}
body::before{display:none!important}
.sc-open,.sc-panel,.sc-scrim{display:none!important}
.dev-wrap{position:absolute!important;left:50%;top:50%;transform:translate(-50%,-50%)}
.co{position:fixed;display:flex;align-items:center;gap:12px;padding:12px 20px 12px 14px;border-radius:999px;background:#fff;color:#0E2229;
 font:600 16px/1.2 "Instrument Sans",system-ui,sans-serif;white-space:nowrap;opacity:0;transform:translateY(8px) scale(.98);
 transition:opacity .45s ease,transform .45s ease;box-shadow:0 1px 2px rgba(14,34,41,.08),0 10px 28px -8px rgba(14,34,41,.22);z-index:999}
.co.on{opacity:1;transform:none}
.tap{position:fixed;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;background:rgba(245,247,246,.55);box-shadow:0 0 0 2px rgba(14,34,41,.25);pointer-events:none;z-index:998;opacity:0}
.tap.go{animation:tapgo .6s ease-out}
@keyframes tapgo{0%{opacity:.95;transform:scale(.5)}100%{opacity:0;transform:scale(1.5)}}
.co i{width:34px;height:34px;border-radius:50%;background:#E3ECE8;color:#3A5F56;display:grid;place-items:center;flex:none}
.co svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
`;

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 960, height: 540 }, deviceScaleFactor: 2 });
  const p = await ctx.newPage();
  await p.addInitScript(()=>{const st=window.setTimeout.bind(window);window.setTimeout=(f,ms,...a)=>st(f,ms>=400?ms*0.5:ms,...a);});
  await p.goto('http://localhost:4173/?cover=0&embed=1');
  await p.addStyleTag({ content: CSS });
  await p.evaluate(({ CALLS, I }) => {
    document.querySelector('.dev-wrap').style.setProperty('--s', '0.6');
    const r = document.querySelector('.device').getBoundingClientRect();
    for (const [k, c] of Object.entries(CALLS)) {
      const d = document.createElement('div'); d.className = 'co'; d.id = 'co-' + k;
      d.innerHTML = `<i><svg viewBox="0 0 24 24">${I[c.i]}</svg></i><span>${c.t}</span>`;
      document.body.appendChild(d);
      const top = r.top + r.height * c.y;
      d.style.top = top + 'px';
      if (c.side === 'R') d.style.left = (r.right + 22) + 'px'; else d.style.right = (innerWidth - r.left + 22) + 'px';
    }
  }, { CALLS, I });
  await p.waitForTimeout(500);

  const cdp = await ctx.newCDPSession(p);
  const frames = [];
  cdp.on('Page.screencastFrame', async f => {
    const n = frames.length; const file = `${OUT}/f${String(n).padStart(5, '0')}.jpg`;
    fs.writeFileSync(file, Buffer.from(f.data, 'base64'));
    frames.push({ file, ts: f.metadata.timestamp });
    cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {});
  });
  const show = (k, on = true) => p.evaluate(([k, on]) => document.getElementById('co-' + k).classList.toggle('on', on), [k, on]);
  const T0 = Date.now(); const at = async ms => { const w = ms - (Date.now() - T0); if (w > 0) await p.waitForTimeout(w); };
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 92, maxWidth: 1920, maxHeight: 1080, everyNthFrame: 1 });
  const T = {};
  const mark = n => { T[n] = Date.now() - T0; };

  const tap = async sel => { const l = p.locator(sel).first(); const bb = await l.boundingBox();
    await p.evaluate(([x, y]) => { const d = document.createElement('div'); d.className = 'tap go'; d.style.left = x + 'px'; d.style.top = y + 'px'; document.body.appendChild(d); setTimeout(() => d.remove(), 700); }, [bb.x + bb.width / 2, bb.y + bb.height / 2]);
    await p.waitForTimeout(180); await l.click(); };
  const hold = ms => p.waitForTimeout(ms);
  await at(400); await show('a');
  await at(2600); await show('a', false); await hold(300);
  await tap('button:has-text("Nervous")'); mark('nervous');
  await p.waitForSelector('button:has-text("How Dana will react")'); await hold(300);
  await tap('button:has-text("How Dana will react")');
  await p.waitForSelector('button:has-text("Start practice")'); mark('offer');
  await hold(300); await show('b');
  await hold(2600); await show('b', false); await hold(300);
  await tap('button:has-text("Start practice")'); mark('rehearse');
  await hold(500); await show('c');
  await hold(2200); await show('c', false);
  await tap('textarea:visible');
  await p.keyboard.type('Thanks for making time. I want to share some feedback.', { delay: 28 }); await hold(300); await p.keyboard.press('Enter');
  await p.waitForSelector('text=Hm. Did someone say'); mark('dana');
  await hold(1200);
  await tap('button:text-is("Finish"):visible'); mark('debrief');
  await hold(600); await show('e');
  await hold(3200); mark('end');
  const endTs = Date.now() / 1000;
  await cdp.send('Page.stopScreencast');
  await p.screenshot({ path: '/tmp/w/last.png' });
  console.log(JSON.stringify(T), frames.length);
  // ffconcat
  let s = 'ffconcat version 1.0\n';
  for (let i = 0; i < frames.length; i++) {
    const d = i + 1 < frames.length ? frames[i + 1].ts - frames[i].ts : Math.max(0.5, endTs - frames[i].ts);
    s += `file '${frames[i].file}'\nduration ${d.toFixed(4)}\n`;
  }
  s += `file '${frames[frames.length - 1].file}'\n`;
  fs.writeFileSync('/tmp/w/frames.ffconcat', s);
  console.log('span', (frames[frames.length - 1].ts - frames[0].ts).toFixed(2));
  await b.close();
})();
