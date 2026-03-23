import axiosInstance from "@/lib/axios";
import { useQuery } from "@tanstack/react-query";

export interface TenantRole {
  id: string;
  name: string;
  tenantId: string;
}

export const useTenantRolesQuery = () => {
  return useQuery<TenantRole[]>({
    queryKey: ["tenant-roles"],
    queryFn: async () => {
      const { data } = await axiosInstance.get("/tenant-roles");
      return data;
    },
  });
};
