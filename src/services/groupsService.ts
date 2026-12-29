import { apiClient } from './apiClient';
import type { Expense, Group, User } from '../types/domain';

export interface GroupDetailResponse {
  group: Group;
  expenses: Expense[];
  users: User[];
}

export const groupsService = {
  async getAll(): Promise<Group[]> {
    const db = await apiClient.fetchDatabase();
    return db.groups;
  },

  async getDetailById(groupId: string): Promise<GroupDetailResponse> {
    const db = await apiClient.fetchDatabase();
    const group = db.groups.find((g) => g.id === groupId);

    if (!group) {
      throw new Error(`Group with id ${groupId} not found`);
    }

    const expenses = db.expenses.filter((e) => e.groupId === groupId);
    const users = db.users.filter((u) => group.memberIds.includes(u.id));

    return { group, expenses, users };
  },
};