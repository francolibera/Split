import type { Expense, Group, User } from '../types/domain';

const API_URL =
  'https://raw.githubusercontent.com/francolibera/Split/refs/heads/main/api/data.json';

export interface SplitApiResponse {
  users: User[];
  groups: Group[];
  expenses: Expense[];
}

async function fetchDatabase(): Promise<SplitApiResponse> {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error(`Error fetching data: ${response.status} ${response.statusText}`);
  }

  return (await response.json()) as SplitApiResponse;
}

export const apiClient = {
  fetchDatabase,
};