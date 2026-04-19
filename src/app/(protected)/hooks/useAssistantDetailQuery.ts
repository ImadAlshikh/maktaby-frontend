import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';

export const useAssistantDetailQuery = (id: string) =>
  useQuery({
    queryKey: ['assistants', id],
    queryFn: () => axios.get(`/assistants/${id}`).then(r => r.data),
    enabled: !!id,
  });
