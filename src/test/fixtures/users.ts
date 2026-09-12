import { User, UserListItem } from '@/types/user';
import { toUserListItem } from '@/utils/toUserListItem';

export const mockUser = (overrides: Partial<User> = {}): User => ({
  id: 1,
  firstName: 'John',
  lastName: 'Doe',
  age: 30,
  gender: 'male',
  email: 'john@example.com',
  phone: '+1-555-0100',
  username: 'johnd',
  password: 'secret',
  birthDate: '1994-01-01',
  image: 'https://dummyjson.com/icon/svg/avataaars/1.svg',
  company: {
    name: 'Acme Inc',
    department: 'Engineering',
    title: 'Developer',
    address: {
      address: '123 Main St',
      city: 'Springfield',
      state: 'IL',
      stateCode: 'IL',
      postalCode: '62701',
      country: 'USA',
      coordinates: { lat: 0, lng: 0 },
    },
  },
  ...overrides,
});

export const mockUserListItem = (overrides: Partial<UserListItem> = {}): UserListItem => ({
  ...toUserListItem(mockUser()),
  ...overrides,
});
