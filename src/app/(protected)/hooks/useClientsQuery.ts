import { useQuery } from "@tanstack/react-query";
import axios from "@/lib/axios";
import { Client } from "@/types";

export const useClientsQuery = (tenantId: string | undefined) => {
  return useQuery({
    queryKey: ["clients", tenantId],
    queryFn: async (): Promise<any[]> => {
      const response = await axios.get(`/clients/by-tenant/${tenantId}`);
      return response.data;
    },
    enabled: !!tenantId,
  });
};
