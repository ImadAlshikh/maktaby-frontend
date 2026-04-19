import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';
import { Court } from '@/types';

export const useCourtsQuery = () => {
  return useQuery({
    queryKey: ['courts'],
    queryFn: async (): Promise<Court[]> => {
      const response = await axios.get('/courts');
      return response.data;
    },
  });
};
