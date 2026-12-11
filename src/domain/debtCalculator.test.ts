import { describe, it, expect } from 'vitest';
import { calculateGroupBalances, simplifyDebts } from './debtCalculator';
import type { Expense } from '../types/domain';

describe('debtCalculator - Motor de división de gastos', () => {
  it('calcula balances y simplifica un gasto pagado por una sola persona', () => {
    const members = ['u1', 'u2', 'u3'];
    const expenses: Expense[] = [
      {
        id: 'e1',
        groupId: 'g1',
        description: 'Asado',
        amount: 30000,
        paidById: 'u1',
        splitBetweenIds: ['u1', 'u2', 'u3'],
      },
    ];

    const balances = calculateGroupBalances(members, expenses);
    expect(balances).toEqual([
      { userId: 'u1', paid: 30000, owed: 10000, netBalance: 20000 },
      { userId: 'u2', paid: 0, owed: 10000, netBalance: -10000 },
      { userId: 'u3', paid: 0, owed: 10000, netBalance: -10000 },
    ]);

    const transfers = simplifyDebts(balances);
    expect(transfers).toHaveLength(2);
    expect(transfers).toEqual([
      { fromUserId: 'u2', toUserId: 'u1', amount: 10000 },
      { fromUserId: 'u3', toUserId: 'u1', amount: 10000 },
    ]);
  });

  it('minimiza la cantidad de transferencias cuando múltiples personas pagan', () => {
    // u1 pone 30k, u2 pone 15k, u3 pone 0 -> total 45k (15k c/u)
    // u2 queda hecho (0), solo u3 le transfiere 15k a u1 (1 sola transferencia)
    const members = ['u1', 'u2', 'u3'];
    const expenses: Expense[] = [
      {
        id: 'e1',
        groupId: 'g1',
        description: 'Carne',
        amount: 30000,
        paidById: 'u1',
        splitBetweenIds: ['u1', 'u2', 'u3'],
      },
      {
        id: 'e2',
        groupId: 'g1',
        description: 'Bebidas',
        amount: 15000,
        paidById: 'u2',
        splitBetweenIds: ['u1', 'u2', 'u3'],
      },
    ];

    const balances = calculateGroupBalances(members, expenses);
    const transfers = simplifyDebts(balances);

    expect(transfers).toEqual([
      { fromUserId: 'u3', toUserId: 'u1', amount: 15000 },
    ]);
  });

  it('soporta gastos divididos solo entre un subconjunto del grupo', () => {
    const members = ['u1', 'u2', 'u3'];
    const expenses: Expense[] = [
      {
        id: 'e1',
        groupId: 'g1',
        description: 'Fernet (u3 no toma)',
        amount: 10000,
        paidById: 'u1',
        splitBetweenIds: ['u1', 'u2'],
      },
    ];

    const balances = calculateGroupBalances(members, expenses);
    const transfers = simplifyDebts(balances);

    expect(transfers).toEqual([
      { fromUserId: 'u2', toUserId: 'u1', amount: 5000 },
    ]);
  });

  it('maneja divisiones periódicas con decimales sin bucles ni deudas fantasma', () => {
    const members = ['u1', 'u2', 'u3'];
    const expenses: Expense[] = [
      {
        id: 'e1',
        groupId: 'g1',
        description: 'Hielo',
        amount: 100,
        paidById: 'u1',
        splitBetweenIds: ['u1', 'u2', 'u3'],
      },
    ];

    const balances = calculateGroupBalances(members, expenses);
    const transfers = simplifyDebts(balances);

    expect(transfers).toEqual([
      { fromUserId: 'u2', toUserId: 'u1', amount: 33.33 },
      { fromUserId: 'u3', toUserId: 'u1', amount: 33.33 },
    ]);
  });
});