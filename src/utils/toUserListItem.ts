import { User, UserListItem, UsersListResponse, UsersResponse } from '@/types/user';

export function toUserListItem(user: User): UserListItem {
  return {
    id: user.id,
    firstName: user.firstName,
    lastName: user.lastName,
    age: user.age,
    email: user.email,
    phone: user.phone,
    username: user.username,
    birthDate: user.birthDate,
    image: user.image,
    bloodGroup: user.bloodGroup,
    height: user.height,
    weight: user.weight,
    address: user.address,
    company: user.company
      ? {
          department: user.company.department,
          name: user.company.name,
          title: user.company.title,
        }
      : undefined,
    university: user.university,
  };
}

export function toUsersListResponse(response: UsersResponse): UsersListResponse {
  return {
    users: response.users.map(toUserListItem),
    total: response.total,
    skip: response.skip,
    limit: response.limit,
  };
}
