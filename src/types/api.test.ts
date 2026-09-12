import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { fetchUsers, searchUsers } from './api';

const mockResponse = {
  users: [{ id: 1, firstName: 'John' }],
  total: 100,
  skip: 0,
  limit: 10,
};

describe('api', () => {
  beforeEach(() => {
    vi.stubEnv('API_BASE_URL', 'https://dummyjson.com');
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: () => Promise.resolve(mockResponse),
      })
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it('fetchUsers calls correct endpoint', async () => {
    const result = await fetchUsers(10, 20);

    expect(fetch).toHaveBeenCalledWith(
      'https://dummyjson.com/users?limit=10&skip=20',
      expect.objectContaining({ next: { revalidate: 60 } })
    );
    expect(result).toEqual(mockResponse);
  });

  it('uses API_BASE_URL from environment', async () => {
    vi.stubEnv('API_BASE_URL', 'https://custom.api.test');
    await fetchUsers(5, 0);

    expect(fetch).toHaveBeenCalledWith(
      'https://custom.api.test/users?limit=5&skip=0',
      expect.any(Object)
    );
  });

  it('searchUsers encodes query and calls correct endpoint', async () => {
    await searchUsers('john doe', 5, 0);

    expect(fetch).toHaveBeenCalledWith(
      'https://dummyjson.com/users/search?q=john%20doe&limit=5&skip=0',
      expect.objectContaining({ next: { revalidate: 60 } })
    );
  });

  it('throws when response is not ok', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: false, status: 500 })
    );

    await expect(fetchUsers()).rejects.toThrow('Failed to fetch users: 500');
  });
});
