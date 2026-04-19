import { Lawyer } from "@/types";
import axiosInstance from "@/lib/axios";
import { useQuery } from "@tanstack/react-query";

export const useLawyersQuery = () =>
  useQuery<Lawyer[]>({
    queryKey: ["lawyers"],
    queryFn: () => {
      return axiosInstance.get("/lawyers").then((res) => res.data);
    },
  });
