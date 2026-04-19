import axiosInstance from "@/lib/axios";
import { useQuery } from "@tanstack/react-query";
import { Template } from "./useTemplatesQuery";

export const useTemplateDetailQuery = (id: string | undefined) =>
  useQuery<Template>({
    queryKey: ["template", id],
    queryFn: async () => {
      const res = await axiosInstance.get(`/templates/${id}`);
      return res.data;
    },
    enabled: !!id,
  });
