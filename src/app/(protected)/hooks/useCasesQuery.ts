import axiosInstance from "@/lib/axios";
import { useQuery } from "@tanstack/react-query";
import { Case } from "@/types";

export const useCasesQuery = () =>
  useQuery<Case[]>({
    queryKey: ["cases"],
    queryFn: async () => {
      const res = await axiosInstance.get("/cases");
      return res.data;
    },
  });
