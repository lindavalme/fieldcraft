import { forwardRef } from 'react';
import { Button } from './Button';

/* The opening dialog on the hosted prototype: one button that loads it. */
export const Cover = forwardRef<HTMLButtonElement, { onLoad: () => void }>(function Cover({ onLoad }, ref) {
  return (
    <div className="cover" role="dialog" aria-modal="true" aria-labelledby="cover-t">
      <div className="cover-in">
        <p className="cover-mark">Fieldcraft</p>
        <h2 id="cover-t" className="cover-t">A prototype for first-time team leads</h2>
        <p className="cover-p">Step through one week with Sam, from the first questions to a hard conversation.</p>
        <Button variant="focal" block ref={ref} onClick={onLoad}>Load prototype</Button>
      </div>
    </div>
  );
});
