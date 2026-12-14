// @vitest-environment jsdom
import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import { Chip } from '../components/Chip';
import { Row } from '../components/Row';
import { TabButton } from '../components/TabButton';
import { Button } from '../components/Button';
import { IconButton } from '../components/IconButton';

afterEach(cleanup);

describe('shared components', () => {
  it('Chip marks the chosen one', () => {
    render(<><Chip>All</Chip><Chip on>Courses</Chip></>);
    expect(screen.getByText('All').className).toBe('chip');
    expect(screen.getByText('Courses').className).toBe('chip on');
  });
  it('Row maps its variant to a class and keeps extra classes', () => {
    render(<Row variant="focus" on className="dim">Focus</Row>);
    expect(screen.getByRole('button').className).toBe('fc-row on dim');
  });
  it('TabButton segment carries the tab role and aria-selected', () => {
    render(<TabButton kind="segment" on>Saved</TabButton>);
    const t = screen.getByRole('tab');
    expect(t.getAttribute('aria-selected')).toBe('true');
    expect(t.className).toBe('dtab on');
  });
  it('TabButton bar has no tab role', () => {
    render(<TabButton>Home</TabButton>);
    expect(screen.queryByRole('tab')).toBeNull();
  });
  it('Button defaults to a Spruce primary and passes block through', () => {
    render(<Button block>Continue</Button>);
    expect(screen.getByRole('button').className).toBe('btn primary block');
  });
  it('IconButton uses its label as the accessible name', () => {
    render(<IconButton label="Close">x</IconButton>);
    expect(screen.getByRole('button', { name: 'Close' })).toBeTruthy();
  });
});
