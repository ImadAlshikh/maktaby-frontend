import { useMutation, useQueryClient } from '@tanstack/react-query';
import axios from '@/lib/axios';

export const useCreateClientMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => axios.post('/clients', data).then(r => r.data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['clients'] }),
  });
};

export const useCreateLawyerMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => axios.post('/lawyers', data).then(r => r.data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['lawyers'] }),
  });
};

export const useCreateAssistantMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => axios.post('/assistants', data).then(r => r.data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['assistants'] }),
  });
};
