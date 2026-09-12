import { describe, it, expect } from 'vitest';
import { computeAvgAge, computeUniqueCompaniesCount } from './userMetrics';
import { mockUserListItem } from '@/test/fixtures/users';

describe('computeAvgAge', () => {
  it('returns 0 for empty list', () => {
    expect(computeAvgAge([])).toBe(0);
  });

  it('calculates average age for users', () => {
    const users = [
      mockUserListItem({ age: 20 }),
      mockUserListItem({ id: 2, age: 40 }),
    ];
    expect(computeAvgAge(users)).toBe(30);
  });
});

describe('computeUniqueCompaniesCount', () => {
  it('returns 0 when no companies', () => {
    const users = [mockUserListItem({ company: undefined })];
    expect(computeUniqueCompaniesCount(users)).toBe(0);
  });

  it('counts unique company names', () => {
    const users = [
      mockUserListItem({ company: { name: 'Acme', department: 'A', title: 'Dev' } }),
      mockUserListItem({ id: 2, company: { name: 'Acme', department: 'B', title: 'Lead' } }),
      mockUserListItem({ id: 3, company: { name: 'Globex', department: 'C', title: 'Mgr' } }),
    ];
    expect(computeUniqueCompaniesCount(users)).toBe(2);
  });
});
