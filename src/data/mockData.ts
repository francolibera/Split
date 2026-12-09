export interface Expense {
  id: string;
  groupId: string;
  description: string;
  amount: number;
  paidBy: string;
}

export interface Group {
  id: string;
  name: string;
  members: string[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  groups: string[];
}

export const MOCK_GROUPS: Group[] = [
  { id: 'g1', name: 'Asado finde', members: ['Franco', 'Lucas', 'Mati'] },
  { id: 'g2', name: 'Viaje Córdoba', members: ['Franco', 'Sofi', 'Juan', 'Camila'] },
  { id: 'g3', name: 'Depto / Servicios', members: ['Franco', 'Lucas'] },
];

export const MOCK_EXPENSES: Expense[] = [
  { id: 'e1', groupId: 'g1', description: 'Carne y achuras', amount: 36000, paidBy: 'Franco' },
  { id: 'e2', groupId: 'g1', description: 'Carbón, pan y bebidas', amount: 15000, paidBy: 'Lucas' },
  { id: 'e3', groupId: 'g2', description: 'Nafta ida y vuelta', amount: 64000, paidBy: 'Juan' },
  { id: 'e4', groupId: 'g2', description: 'Alquiler cabaña', amount: 180000, paidBy: 'Sofi' },
  { id: 'e5', groupId: 'g3', description: 'Luz', amount: 12000, paidBy: 'Franco' },
  { id: 'e6', groupId: 'g3', description: 'Gas', amount: 8000, paidBy: 'Lucas' },
];

export const MOCK_USERS: User[] = [
  { id: 'u1', name: 'Franco', email: 'franco@example.com', groups: ['g1', 'g2', 'g3'] },
  { id: 'u2', name: 'Lucas', email: 'lucas@example.com', groups: ['g1', 'g3'] },
  { id: 'u3', name: 'Sofi', email: 'sofi@example.com', groups: ['g2'] },
  { id: 'u4', name: 'Juan', email: 'juan@example.com', groups: ['g2'] },
  { id: 'u5', name: 'Camila', email: 'camila@example.com', groups: ['g2'] },
];