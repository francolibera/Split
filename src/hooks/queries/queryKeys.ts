export const queryKeys = {
  groups: {
    all: ['groups'] as const,
    detail: (groupId: string) => ['groupDetail', groupId] as const,
  },
  users: {
    detail: (userId: string) => ['user', userId] as const,
  },
};