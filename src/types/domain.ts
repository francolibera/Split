export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
}

export interface Group {
  id: string;
  name: string;
  memberIds: string[];
}

export interface Expense {
  id: string;
  groupId: string;
  description: string;
  amount: number;
  paidById: string;
  splitBetweenIds: string[];
}

export interface MemberBalance {
  userId: string;
  paid: number;
  owed: number;
  netBalance: number; // si esta positivo le deben platita
}

export interface SettlementTransfer {
  fromUserId: string;
  toUserId: string;
  amount: number;
}