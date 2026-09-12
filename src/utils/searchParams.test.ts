import { describe, it, expect } from 'vitest';
import { parseSkipParam } from './searchParams';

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
