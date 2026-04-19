import axiosInstance from "@/lib/axios";
import { useQuery } from "@tanstack/react-query";

export interface Template {
  id: string;
  name: string;
  subject: string;
  body: string;
  tenantId?: string;
  createdAt?: string;
  updatedAt?: string;
}

export const useTemplatesQuery = () =>
  useQuery<Template[]>({
    queryKey: ["templates"],
    queryFn: async () => {
      const res = await axiosInstance.get("/templates");
      return res.data;
    },
  });
