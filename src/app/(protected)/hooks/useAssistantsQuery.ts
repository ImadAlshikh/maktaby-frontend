import { Assistant } from "@/types";
import axiosInstance from "@/lib/axios";
import { useQuery } from "@tanstack/react-query";

export const useAssistantsQuery = () =>
  useQuery<Assistant[]>({
    queryKey: ["assistants"],
    queryFn: () => {
      return axiosInstance.get("/assistants").then((res) => res.data);
    },
  });
