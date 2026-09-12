import { describe, it, expect } from 'vitest';
import { toUserListItem, toUsersListResponse } from './toUserListItem';
import { mockUser } from '@/test/fixtures/users';

describe('toUserListItem', () => {
  it('strips sensitive fields from API user', () => {
    const apiUser = mockUser({
      password: 'secret',
      ssn: '123-45-6789',
      bank: {
        cardNumber: '4111',
        cardExpire: '12/25',
        cardType: 'visa',
        currency: 'USD',
        iban: 'DE89370400440532013000',
      },
    });

    const item = toUserListItem(apiUser);

    expect(item).not.toHaveProperty('password');
    expect(item).not.toHaveProperty('ssn');
    expect(item).not.toHaveProperty('bank');
    expect(item.firstName).toBe('John');
    expect(item.company?.name).toBe('Acme Inc');
  });

  it('maps users list response', () => {
    const response = toUsersListResponse({
      users: [mockUser()],
      total: 1,
      skip: 0,
      limit: 10,
    });

    expect(response.users).toHaveLength(1);
    expect(response.users[0]).not.toHaveProperty('password');
    expect(response.total).toBe(1);
  });
});
