/* Live demos for the design-system site. The real components from src/components are
   mounted in a shadow root with the app's own CSS, so a demo cannot drift from the app.
   Controls are listed here by the prop names in design/components.json. */
import { useState, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import appCss from '../../src/styles/index.css?inline';
import { Button } from '../../src/components/Button';
import { TextLink } from '../../src/components/TextLink';
import { IconButton } from '../../src/components/IconButton';
import { Pill } from '../../src/components/Pill';
import { Chip } from '../../src/components/Chip';
import { TabButton } from '../../src/components/TabButton';
import { Row } from '../../src/components/Row';
import { Icon } from '../../src/components/Icon';
import spec from '../../design/components.json';

/* Fonts and images are removed at build time (see vite.config.ts). Custom properties from :root go on the shadow host instead. */
const css = appCss.replace(/:root/g, ':host') +
  ':host{display:block;font-family:var(--font-sans);color:var(--text-body)} .lstage{border:1px solid rgba(14,34,41,.12);padding:24px;border-radius:16px;display:flex;flex-direction:column;gap:12px;align-items:flex-start;background:var(--surface-page)} .lstage.spruce{background:var(--spruce-900)}';

type Spec = { props?: Record<string, { values?: Record<string, string> }> };
const components = spec.components as Record<string, Spec>;

function Demo({ name }: { name: string }) {
  const [variant, setVariant] = useState('primary');
  const [block, setBlock] = useState(false);
  const [compact, setCompact] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [onSpruce, setOnSpruce] = useState(false);
  const [solid, setSolid] = useState(false);
  const variants = Object.keys(components.Button.props?.variant?.values ?? {});
  let out: ReactNode, controls: ReactNode;
  const check = (label: string, v: boolean, set: (b: boolean) => void) => (
    <label className="lc"><input type="checkbox" checked={v} onChange={e => set(e.target.checked)} /> {label}</label>);
  if (name === 'Button') {
    const dark = variant === 'focal';
    out = <div className={`lstage${dark ? ' spruce' : ''}`} style={{ alignItems: block ? 'stretch' : 'flex-start' }}>
      <Button variant={variant as 'primary'} block={block} density={compact ? 'compact' : undefined} disabled={disabled}>Continue</Button></div>;
    controls = <>
      <label className="lc">variant <select value={variant} onChange={e => setVariant(e.target.value)}>{variants.map(v => <option key={v}>{v}</option>)}</select></label>
      {check('block', block, setBlock)}{check('density: compact', compact, setCompact)}{check('disabled', disabled, setDisabled)}</>;
  } else if (name === 'TextLink') {
    out = <div className={`lstage${onSpruce ? ' spruce' : ''}`}><TextLink onSpruce={onSpruce}>Skip for now</TextLink></div>;
    controls = check('onSpruce', onSpruce, setOnSpruce);
  } else if (name === 'IconButton') {
    out = <div className="lstage"><IconButton label="Close"><Icon name="close" /></IconButton></div>;
    controls = <span className="lc">label is required and becomes the aria-label</span>;
  } else if (name === 'Chip') {
    out = <div className="lstage" style={{ flexDirection: 'row' }}><Chip on={solid}>Courses</Chip><Chip>Skills</Chip></div>;
    controls = check('on (first chip)', solid, setSolid);
  } else if (name === 'TabButton') {
    out = <div className="lstage" style={{ flexDirection: 'row' }}><TabButton kind="segment" on={solid}>For you</TabButton><TabButton kind="segment">Browse</TabButton></div>;
    controls = check('on (first tab)', solid, setSolid);
  } else if (name === 'Row') {
    out = <div className="lstage" style={{ alignItems: 'stretch' }}><Row variant="goal" on={solid}><span><b>Leading your first team</b></span></Row><Row variant="goal"><span><b>Keeping your head under pressure</b></span></Row></div>;
    controls = check('on (first row)', solid, setSolid);
  } else {
    out = <div className="lstage"><Pill solid={solid}>Yes, that fits</Pill></div>;
    controls = check('solid', solid, setSolid);
  }
  return <><div className="lcs">{controls}</div>{out}</>;
}

document.querySelectorAll<HTMLElement>('[data-live-component]').forEach(host => {
  const root = host.attachShadow({ mode: 'open' });
  const style = document.createElement('style');
  style.textContent = css + '.lcs{display:flex;flex-wrap:wrap;gap:8px 20px;margin-bottom:12px;font:500 14px var(--font-sans)} .lc{display:inline-flex;gap:6px;align-items:center;min-height:44px} .lc select{font:inherit;min-height:44px;border-radius:8px;padding:0 8px}';
  const mount = document.createElement('div');
  mount.setAttribute('data-platform', 'mobile');
  root.append(style, mount);
  createRoot(mount).render(<Demo name={host.dataset.liveComponent!} />);
});
