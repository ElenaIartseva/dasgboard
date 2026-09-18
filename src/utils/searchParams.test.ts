import { describe, it, expect } from 'vitest';
import { alignSkip, clampSkip, parseSkipParam } from './searchParams';

describe('parseSkipParam', () => {
  it('parses valid skip values', () => {
    expect(parseSkipParam('0')).toBe(0);
    expect(parseSkipParam('10')).toBe(10);
    expect(parseSkipParam('50')).toBe(50);
  });

  it('returns 0 for invalid values', () => {
    expect(parseSkipParam('abc')).toBe(0);
    expect(parseSkipParam('')).toBe(0);
    expect(parseSkipParam('-5')).toBe(0);
  });
});

describe('alignSkip', () => {
  it('snaps skip down to the nearest page boundary', () => {
    expect(alignSkip(0, 10)).toBe(0);
    expect(alignSkip(10, 10)).toBe(10);
    expect(alignSkip(15, 10)).toBe(10);
    expect(alignSkip(7, 10)).toBe(0);
  });
});

describe('clampSkip', () => {
  it('clamps skip to the last page', () => {
    expect(clampSkip(200, 10, 100)).toBe(90);
    expect(clampSkip(10, 10, 100)).toBe(10);
    expect(clampSkip(0, 10, 100)).toBe(0);
  });

  it('returns 0 when there are no results', () => {
    expect(clampSkip(20, 10, 0)).toBe(0);
  });
});
