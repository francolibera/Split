import { useQuery } from '@tanstack/react-query';
import { usersService } from '../../services/usersService';
import { queryKeys } from './queryKeys';

export function useUserProfile(userId: string) {
  return useQuery({
    queryKey: queryKeys.users.detail(userId),
    queryFn: () => usersService.getProfileById(userId),
    enabled: Boolean(userId),
  });
}