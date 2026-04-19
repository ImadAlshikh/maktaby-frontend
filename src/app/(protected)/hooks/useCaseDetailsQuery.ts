import axiosInstance from "@/lib/axios";
import { useQuery } from "@tanstack/react-query";
import { Case } from "@/types";

export const useCaseDetailsQuery = (id: string) =>
  useQuery<Case>({
    queryKey: ["case", id],
    queryFn: async () => {
      const res = await axiosInstance.get(`/cases/${id}`);
      return res.data;
    },
    enabled: !!id,
  });
