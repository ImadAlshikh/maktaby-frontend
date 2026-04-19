import { useMutation } from "@tanstack/react-query";
import axiosInstance from "@/lib/axios";
import { useRouter } from "next/navigation";

export interface TenantRegistrationData {
  tenant: {
    name: string;
  };
  user: {
    name: string;
    surname: string;
    email: string;
    phone: string;
    identityNo: string;
    password: string;
  };
}

export const useCreateTenantMutation = () => {
  const router = useRouter();

  return useMutation({
    mutationFn: async (data: TenantRegistrationData) => {
      const response = await axiosInstance.post("/tenants/member", data);
      return response.data;
    },
    onSuccess: (data) => {
      // After successful registration, redirect to signin
      router.push("/signin");
    },
  });
};
