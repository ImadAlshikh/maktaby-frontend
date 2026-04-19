import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/lib/axios";

export const useUploadCaseFileMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      caseId,
      tenantId,
      title,
      file,
    }: {
      caseId: string;
      tenantId: string;
      title: string;
      file: File;
    }) => {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("caseId", caseId);
      formData.append("tenantId", tenantId);
      formData.append("title", title);

      const response = await axiosInstance.post("/files/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      return response.data;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["case", variables.caseId] });
      // If there's a specific "files" query, invalidate it too.
      // Based on the current page.tsx, files are part of caseData.
    },
  });
};
