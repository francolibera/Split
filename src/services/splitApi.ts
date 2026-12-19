import { User, Group, Expense } from "../types/domain";
import AsyncStorage from "@react-native-async-storage/async-storage";

const API_URL =
  "https://raw.githubusercontent.com/francolibera/Split/refs/heads/main/api/data.json";

// apiClient
// services
// llaman a los endpoints
// apiClient.users.getById

export interface SplitApiResponse {
  users: User[];
  groups: Group[];
  expenses: Expense[];
}

export interface GroupDetailResponse {
  group: Group;
  expenses: Expense[];
  users: User[];
}

export interface UserProfileResponse {
  user: User;
  userGroups: Group[];
  allUsers: User[];
}

async function fetchDatabase(): Promise<SplitApiResponse> {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error(`Error fetching data: ${response.statusText}`);
  }
  const data: SplitApiResponse = await response.json();
  return data;
}

export async function getGroups(): Promise<Group[]> {
  const db = await fetchDatabase();
  return db.groups;
}

export async function getGroupsById(
  groupId: string,
): Promise<GroupDetailResponse> {
  const db = await fetchDatabase();
  const group = db.groups.find((g) => g.id === groupId);
  if (!group) {
    throw new Error(`Group with id ${groupId} not found`);
  }
  const expenses = db.expenses.filter((e) => e.groupId === groupId);
  return { group, expenses, users: db.users };
}

export async function getGroupsDetailById(
  groupId: string,
): Promise<GroupDetailResponse> {
  const db = await fetchDatabase();
  const group = db.groups.find((g) => g.id === groupId);
  if (!group) {
    throw new Error(`Group with id ${groupId} not found`);
  }
  const expenses = db.expenses.filter((e) => e.groupId === groupId);
  const users = db.users.filter((u) => group.memberIds.includes(u.id));
  return { group, expenses, users };
}

export async function getUserProfileById(
  userId: string,
): Promise<UserProfileResponse> {
  const db = await fetchDatabase();
  const user = db.users.find((u) => u.id === userId) ?? db.users[0];

  if (!user) {
    throw new Error("No se encontró el usuario");
  }

  const userGroups = db.groups.filter((g) => g.memberIds.includes(user.id));

  return {
    user,
    userGroups,
    allUsers: db.users,
  };
}
