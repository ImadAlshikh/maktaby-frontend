import axiosInstance from "@/lib/axios";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export interface Permission {
  id: string;
  key: string;
}

export interface TenantRolePermission {
  roleId: string;
  permissionId: string;
  permission: Permission;
}

export interface TenantRole {
  id: string;
  name: string;
  tenantId: string;
  permissions: TenantRolePermission[];
  _count?: {
    users: number;
  };
}

export const useTenantRolesQuery = () => {
  return useQuery<TenantRole[]>({
    queryKey: ["tenant-roles"],
    queryFn: async () => {
      const { data } = await axiosInstance.get("/tenant-roles");
      return data;
    },
  });
};

export const useRoleDetailQuery = (id: string) => {
  return useQuery<TenantRole>({
    queryKey: ["tenant-roles", id],
    queryFn: async () => {
      const { data } = await axiosInstance.get(`/tenant-roles/${id}`);
      return data;
    },
    enabled: !!id,
  });
};

export const useCreateRoleMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (name: string) =>
      axiosInstance.post("/tenant-roles", { name }).then((r) => r.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tenant-roles"] });
    },
  });
};

export const useDeleteRoleMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) =>
      axiosInstance.delete(`/tenant-roles/${id}`).then((r) => r.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tenant-roles"] });
    },
  });
};

export const useAssignPermissionMutation = (roleId: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (permissionId: string) =>
      axiosInstance
        .post(`/tenant-roles/${roleId}/permissions`, { permissionId })
        .then((r) => r.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tenant-roles", roleId] });
    },
  });
};

export const useRemovePermissionMutation = (roleId: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (permissionId: string) =>
      axiosInstance
        .delete(`/tenant-roles/${roleId}/permissions/${permissionId}`)
        .then((r) => r.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tenant-roles", roleId] });
    },
  });
};

export const usePermissionsQuery = () => {
  return useQuery<Permission[]>({
    queryKey: ["permissions"],
    queryFn: async () => {
      const { data } = await axiosInstance.get("/permissions/tenant",);
      return data;
    },
  });
};
