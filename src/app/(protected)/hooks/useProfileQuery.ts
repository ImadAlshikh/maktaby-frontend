import axiosInstance from "@/lib/axios";
import { useQuery } from "@tanstack/react-query";

export const useProfileQuery = () =>
  useQuery({
    queryKey: ["profile"],
    queryFn: async () => {
      try {
        const response = await axiosInstance.get("/auth/profile");
        const profile = response.data;

        // Only store IDs in localStorage if tenantId is set
        if (profile?.id) {
          localStorage.setItem("userId", profile.id);
          if (profile.tenantId) {
            const tenant = profile.tenantUsers.find(
              (tu: any) => tu.tenantId == profile.tenantId,
            );
            console.log("ten:", tenant, profile);
            localStorage.setItem("tenantId", tenant.tenantId);
            localStorage.setItem("isAdmin", tenant.isOwner);
          }
        }
        return profile;
      } catch (error) {
        console.error("Profile fetch error:", error);
        throw error;
      }
    },
    retry: false,
  });
