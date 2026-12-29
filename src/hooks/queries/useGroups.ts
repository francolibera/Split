import { useQuery } from '@tanstack/react-query';
import { groupsService } from '../../services/groupsService';
import { queryKeys } from './queryKeys';

export function useGroups() {
  return useQuery({
    queryKey: queryKeys.groups.all,
    queryFn: groupsService.getAll,
  });
}