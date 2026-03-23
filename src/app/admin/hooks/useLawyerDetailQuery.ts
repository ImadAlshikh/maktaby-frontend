import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';

export const useLawyerDetailQuery = (id: string) =>
  useQuery({
    queryKey: ['lawyers', id],
    queryFn: () => axios.get(`/lawyers/${id}`).then(r => r.data),
    enabled: !!id,
  });
