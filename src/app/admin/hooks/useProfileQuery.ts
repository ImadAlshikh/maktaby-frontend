import axiosInstance from "@/lib/axios";
import { useQuery } from "@tanstack/react-query";

export const useProfileQuery = () =>
  useQuery({
    queryKey: ["profile"],
    queryFn: () => {
      return axiosInstance.get("/auth/profile").then((res) => res.data);
    },
  });
