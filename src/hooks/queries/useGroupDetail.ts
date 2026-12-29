import { useQuery } from '@tanstack/react-query';
import { groupsService } from '../../services/groupsService';
import { queryKeys } from './queryKeys';

export function useGroupDetail(groupId: string) {
  return useQuery({
    queryKey: queryKeys.groups.detail(groupId),
    queryFn: () => groupsService.getDetailById(groupId),
    enabled: Boolean(groupId),
  });
}