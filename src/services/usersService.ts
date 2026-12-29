import { apiClient } from './apiClient';
import type { Group, User } from '../types/domain';

export interface UserProfileResponse {
  user: User;
  userGroups: Group[];
  allUsers: User[];
}

export const usersService = {
  async getProfileById(userId: string): Promise<UserProfileResponse> {
    const db = await apiClient.fetchDatabase();
    const user = db.users.find((u) => u.id === userId) ?? db.users[0];

    if (!user) {
      throw new Error('No se encontró el usuario');
    }

    const userGroups = db.groups.filter((g) => g.memberIds.includes(user.id));

    return {
      user,
      userGroups,
      allUsers: db.users,
    };
  },
};