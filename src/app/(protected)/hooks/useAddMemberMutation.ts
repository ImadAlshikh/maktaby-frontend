import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/lib/axios";

export interface AddMemberPayload {
  tenant: {
    name: string;
  };
  user: {
    name: string;
    surname: string;
    email: string;
    phone: string;
    identityNo: string;
    password: string;
  };
}

export const useAddMemberMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: AddMemberPayload) => {
      const response = await axiosInstance.post("/tenants/member", data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["profile"] });
      queryClient.invalidateQueries({ queryKey: ["tenants"] });
    },
  });
};
