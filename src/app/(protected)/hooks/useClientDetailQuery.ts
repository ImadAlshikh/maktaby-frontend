import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';

export const useClientDetailQuery = (id: string) =>
  useQuery({
    queryKey: ['clients', id],
    queryFn: () => axios.get(`/clients/${id}`).then(r => r.data),
    enabled: !!id,
  });
