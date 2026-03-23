import axiosInstance from "@/lib/axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useSigninMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      email,
      password,
    }: {
      email: string;
      password: string;
    }) => {
      const res = await axiosInstance.post("/auth/login", { email, password });
      return res.data;
    },
    onSuccess(data) {
      localStorage.setItem("token", data.access_token);
      queryClient.invalidateQueries({ queryKey: ["user"] });
      window.location.pathname = "/admin/dashboard";
    },
  });
};
