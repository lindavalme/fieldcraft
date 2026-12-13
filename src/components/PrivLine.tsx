import { Icon } from './Icon';
import { TextLink } from './TextLink';

/* The one privacy line: same words and place on every screen that has a main button. */
export function PrivLine({ onOpen, spruce = false }: { onOpen: () => void; spruce?: boolean }) {
  return <p className="priv-line"><span className="pl-ic" aria-hidden="true"><Icon name="lock" /></span><span>Private to you.</span> <TextLink onSpruce={spruce} onClick={onOpen}>What does this mean?</TextLink></p>;
}
