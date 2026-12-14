// @vitest-environment jsdom
import { describe, it, expect, beforeAll } from 'vitest';
import { render, screen, within, fireEvent, cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';
import type { ComponentType } from 'react';

let App: ComponentType;
beforeAll(async () => {
  window.history.replaceState({}, '', '/?cover=0');   /* skip the cover and the intro, as the a11y run does */
  window.matchMedia = window.matchMedia || ((q: string) => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {}, onchange: null, dispatchEvent: () => false }) as MediaQueryList);
  window.ResizeObserver = window.ResizeObserver || class { observe() {} unobserve() {} disconnect() {} };
  Element.prototype.scrollTo = Element.prototype.scrollTo || (() => {});
  Element.prototype.scrollIntoView = Element.prototype.scrollIntoView || (() => {});
  ({ App } = await import('../App'));
});
afterEach(cleanup);

describe('app shell', () => {
  it('shows the four tabs and opens on Home', () => {
    render(<App />);
    const nav = screen.getByRole('navigation', { name: 'Main' });
    const labels = within(nav).getAllByRole('button').map(b => b.textContent?.trim());
    expect(labels).toEqual(['Home', 'Pathway', 'Insights', 'Discover']);
    expect(within(nav).getByRole('button', { name: 'Home' }).className).toContain('on');
  });

  it.each([['Pathway', 'v-grow'], ['Insights', 'v-insights'], ['Discover', 'v-discover'], ['Home', 'v-today']])('%s tab shows its screen only', (label, id) => {
    const { container } = render(<App />);
    const nav = screen.getByRole('navigation', { name: 'Main' });
    fireEvent.click(within(nav).getByRole('button', { name: label }));
    expect(container.querySelector(`#${id}`)?.className).toContain(' on');
    expect(container.querySelectorAll('section.view.tabbed.on')).toHaveLength(1);
    expect(within(nav).getByRole('button', { name: label }).className).toContain('on');
  });

  it('Discover has a row of view tabs with one selected', () => {
    render(<App />);
    fireEvent.click(within(screen.getByRole('navigation', { name: 'Main' })).getByRole('button', { name: 'Discover' }));
    const tabs = screen.getAllByRole('tab');
    expect(tabs.length).toBeGreaterThan(1);
    expect(tabs.filter(t => t.getAttribute('aria-selected') === 'true')).toHaveLength(1);
  });

});
