import { UsersResponse } from '@/types/user';

const BASE_URL = 'https://dummyjson.com';

export async function fetchUsers(limit: number = 10, skip: number = 0): Promise<UsersResponse> {
  const res = await fetch(`${BASE_URL}/users?limit=${limit}&skip=${skip}`);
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
    `${BASE_URL}/users/search?q=${encodeURIComponent(query)}&limit=${limit}&skip=${skip}`
  );
  if (!res.ok) {
    throw new Error(`Failed to search users: ${res.status}`);
  }
  return res.json();
}