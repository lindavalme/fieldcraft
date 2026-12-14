import { useEffect } from 'react';

/* Scales the phone frame to the window. `margin` is the vertical space kept free around it. */
export function useFitToWindow(margin: number) {
  useEffect(() => {
    const fit = () => {
      const m = matchMedia('(max-width:520px)').matches;
      const sc = m ? 1 : Math.max(.3, Math.min(1, (innerHeight - margin) / 864, (innerWidth - 24) / 410));
      document.querySelector<HTMLElement>('.dev-wrap')?.style.setProperty('--s', String(sc));
    };
    fit(); addEventListener('resize', fit); return () => removeEventListener('resize', fit);
  }, [margin]);
}
