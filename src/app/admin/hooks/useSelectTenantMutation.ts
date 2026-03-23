import axiosInstance from "@/lib/axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

export const useSelectTenantMutation = () => {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["select-tenant"],
    mutationFn: async (tenantId: string) => {
      return axiosInstance
        .post("/auth/select-tenant", { tenantId: tenantId })
        .then((res) => res.data);
    },
    onSuccess: (data) => {
      localStorage.setItem("token", data.access_token);
      // Invalidate profile query to fetch updated data
      queryClient.invalidateQueries({ queryKey: ["profile"] });
      // Redirect to dashboard
      router.push("/admin/dashboard");
    },
  });
};
