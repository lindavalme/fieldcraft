/* Scrolls the nearest scrollable parent to show the end marker. Unlike scrollIntoView it never moves the page that embeds the app. */
export function scrollToEnd(end: HTMLElement | null, instant: boolean) {
  let el = end?.parentElement ?? null;
  while (el && !(el.scrollHeight > el.clientHeight && /(auto|scroll)/.test(getComputedStyle(el).overflowY))) el = el.parentElement;
  if (!el || !end) return;
  const top = el.scrollTop + end.getBoundingClientRect().bottom - el.getBoundingClientRect().bottom;
  el.scrollTo({ top, behavior: instant ? 'auto' : 'smooth' });
}
