import { User, Group, Expense } from '../types/domain';

export const MOCK_GROUPS: Group[] = [
  { id: 'g1', name: 'Asado finde', memberIds: ['u1', 'u2', 'u3'] },
  { id: 'g2', name: 'Viaje Córdoba', memberIds: ['u1', 'u3', 'u4', 'u5'] },
  { id: 'g3', name: 'Depto / Servicios', memberIds: ['u1', 'u2'] },
];

export const MOCK_EXPENSES: Expense[] = [
  { id: 'e1', groupId: 'g1', description: 'Carne y achuras', amount: 36000, paidById: 'u1', splitBetweenIds: ['u1', 'u2', 'u3'] },
  { id: 'e2', groupId: 'g1', description: 'Carbón, pan y bebidas', amount: 15000, paidById: 'u2', splitBetweenIds: ['u1', 'u2', 'u3'] },
  { id: 'e3', groupId: 'g2', description: 'Nafta ida y vuelta', amount: 64000, paidById: 'u4', splitBetweenIds: ['u1', 'u3', 'u4', 'u5'] },
  { id: 'e4', groupId: 'g2', description: 'Alquiler cabaña', amount: 180000, paidById: 'u3', splitBetweenIds: ['u1', 'u3', 'u4', 'u5'] },
  { id: 'e5', groupId: 'g3', description: 'Luz', amount: 12000, paidById: 'u1', splitBetweenIds: ['u1', 'u2'] },
  { id: 'e6', groupId: 'g3', description: 'Gas', amount: 8000, paidById: 'u2', splitBetweenIds: ['u1', 'u2'] },
];

export const MOCK_USERS: User[] = [
  { id: 'u1', name: 'Franco', email: 'franco@example.com', password: 'password1' },
  { id: 'u2', name: 'Lucas', email: 'lucas@example.com', password: 'password2' },
  { id: 'u3', name: 'Sofi', email: 'sofi@example.com', password: 'password3' },
  { id: 'u4', name: 'Juan', email: 'juan@example.com', password: 'password4' },
  { id: 'u5', name: 'Camila', email: 'camila@example.com', password: 'password5' },
];