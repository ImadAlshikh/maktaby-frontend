import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/lib/axios";
import { AssignmentRole } from "@/types";

export const useAssignLawyerMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ caseId, lawyerId }: { caseId: string; lawyerId: string }) => {
      const response = await axiosInstance.post(`/cases/${caseId}/lawyers`, { lawyerId });
      return response.data;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["case", variables.caseId] });
      queryClient.invalidateQueries({ queryKey: ["cases"] });
    },
  });
};

export const useRemoveLawyerMutation = () => {
    const queryClient = useQueryClient();
  
    return useMutation({
      mutationFn: async ({ caseId, lawyerId }: { caseId: string; lawyerId: string }) => {
        const response = await axiosInstance.delete(`/cases/${caseId}/lawyers/${lawyerId}`);
        return response.data;
      },
      onSuccess: (_, variables) => {
        queryClient.invalidateQueries({ queryKey: ["case", variables.caseId] });
        queryClient.invalidateQueries({ queryKey: ["cases"] });
      },
    });
  };
  

export const useAssignAssistantMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ caseId, assistantId, role }: { caseId: string; assistantId: string; role: AssignmentRole }) => {
      const response = await axiosInstance.post(`/cases/${caseId}/assistants`, { assistantId, role });
      return response.data;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["case", variables.caseId] });
      queryClient.invalidateQueries({ queryKey: ["cases"] });
    },
  });
};

export const useRemoveAssistantMutation = () => {
    const queryClient = useQueryClient();
  
    return useMutation({
      mutationFn: async ({ caseId, assistantId }: { caseId: string; assistantId: string }) => {
        const response = await axiosInstance.delete(`/cases/${caseId}/assistants/${assistantId}`);
        return response.data;
      },
      onSuccess: (_, variables) => {
        queryClient.invalidateQueries({ queryKey: ["case", variables.caseId] });
        queryClient.invalidateQueries({ queryKey: ["cases"] });
      },
    });
  };
