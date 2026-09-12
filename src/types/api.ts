import { getApiBaseUrl } from '@/config/api';
import { UsersResponse } from '@/types/user';

const fetchOptions: RequestInit = {
  next: { revalidate: 60 },
};

export async function fetchUsers(limit: number = 10, skip: number = 0): Promise<UsersResponse> {
  const res = await fetch(
    `${getApiBaseUrl()}/users?limit=${limit}&skip=${skip}`,
    fetchOptions
  );
  if (!res.ok) {
    throw new Error(`Failed to fetch users: ${res.status}`);
  }
  return res.json();
}

export async function searchUsers(
  query: string,
  limit: number = 10,
  skip: number = 0
): Promise<UsersResponse> {
  const res = await fetch(
    `${getApiBaseUrl()}/users/search?q=${encodeURIComponent(query)}&limit=${limit}&skip=${skip}`,
    fetchOptions
  );
  if (!res.ok) {
    throw new Error(`Failed to search users: ${res.status}`);
  }
  return res.json();
}
