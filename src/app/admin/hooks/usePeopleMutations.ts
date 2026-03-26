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
export const useUpdateClientMutation = (id: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) =>
      axios.patch(`/clients/${id}`, data).then((r) => r.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["clients"] });
      queryClient.invalidateQueries({ queryKey: ["clients", id] });
    },
  });
};

export const useUpdateLawyerMutation = (id: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) =>
      axios.patch(`/lawyers/${id}`, data).then((r) => r.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["lawyers"] });
      queryClient.invalidateQueries({ queryKey: ["lawyers", id] });
    },
  });
};

export const useUpdateAssistantMutation = (id: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) =>
      axios.patch(`/assistants/${id}`, data).then((r) => r.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["assistants"] });
      queryClient.invalidateQueries({ queryKey: ["assistants", id] });
    },
  });
};
