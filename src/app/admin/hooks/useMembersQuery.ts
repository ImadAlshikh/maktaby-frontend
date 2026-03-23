import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/lib/axios";

export interface Member {
  tenantId: string;
  userId: string;
  role: string;
  user: {
    id: string;
    name: string;
    surname: string;
    email: string;
    phone: string;
    identityNo: string;
  };
}

export const useMembersQuery = (tenantId: string | undefined) => {
  return useQuery<Member[]>({
    queryKey: ["members", tenantId],
    queryFn: () => axiosInstance.get("/tenants/member").then((res) => res.data),
    enabled: !!tenantId,
  });
};
