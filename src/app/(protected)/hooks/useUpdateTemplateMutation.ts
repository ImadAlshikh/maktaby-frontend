import axiosInstance from "@/lib/axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Template } from "./useTemplatesQuery";

interface UpdateTemplatePayload {
  name?: string;
  subject?: string;
  body?: string;
}

export const useUpdateTemplateMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: string;
      data: UpdateTemplatePayload;
    }) => {
      const res = await axiosInstance.put<Template>(`/templates/${id}`, data);
      return res.data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["templates"] });
      queryClient.invalidateQueries({ queryKey: ["template", data.id] });
    },
  });
};
