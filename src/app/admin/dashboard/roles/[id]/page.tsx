"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import {
  useRoleDetailQuery,
  usePermissionsQuery,
  useAssignPermissionMutation,
  useRemovePermissionMutation,
} from "@/app/admin/hooks/useRBAC";

export default function RoleDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { data: role, isLoading: isLoadingRole } = useRoleDetailQuery(id);
  const { data: allPermissions, isLoading: isLoadingPerms } =
    usePermissionsQuery();

  const assignPermission = useAssignPermissionMutation(id);
  const removePermission = useRemovePermissionMutation(id);

  const [assignedPermissionIds, setAssignedPermissionIds] = useState<
    string[] | undefined
  >([]);

  useEffect(() => {
    setAssignedPermissionIds(role?.permissions.map((p) => p.permissionId));
  }, [role?.permissions]);

  if (isLoadingRole || isLoadingPerms) {
    return <div className='p-8 text-center text-gray-500'>جاري التحميل...</div>;
  }

  if (!role) {
    return (
      <div className='p-8 text-center text-red-500'>
        لم يتم العثور على الدور
      </div>
    );
  }

  console.log(assignedPermissionIds);
  const togglePermission = async (permissionId: string) => {
    if (assignedPermissionIds?.includes(permissionId)) {
      setAssignedPermissionIds((prev) =>
        prev?.filter((id) => id !== permissionId),
      );
      await removePermission.mutateAsync(permissionId);
    } else {
      setAssignedPermissionIds((prev) => [...prev!, permissionId]);
      await assignPermission.mutateAsync(permissionId);
    }
  };

  return (
    <div className='min-h-screen bg-gray-50 p-8'>
      <div className='mb-8'>
        <Link
          href='/admin/dashboard/roles'
          className='text-indigo-600 hover:text-indigo-800 font-medium mb-4 inline-flex items-center gap-2 transition-colors'
        >
          <svg
            className='w-4 h-4 rotate-180'
            fill='none'
            viewBox='0 0 24 24'
            stroke='currentColor'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth={2}
              d='M9 5l7 7-7 7'
            />
          </svg>
          العودة إلى الأدوار
        </Link>
        <div className='flex items-center justify-between mt-2'>
          <div>
            <h1 className='text-3xl font-bold text-gray-900'>{role.name}</h1>
            <p className='text-gray-500 mt-1'>
              إدارة الصلاحيات المخصصة لهذا الدور
            </p>
          </div>
          <div className='bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm font-bold'>
            {assignedPermissionIds?.length} صلاحية مفعلة
          </div>
        </div>
      </div>

      <div className='bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden'>
        <div className='p-6 border-b border-gray-100 bg-gray-50/50'>
          <h2 className='text-lg font-bold text-gray-900'>
            قائمة الصلاحيات المتاحة
          </h2>
          <p className='text-sm text-gray-500'>
            قم بتحديد الصلاحيات التي ترغب في منحها لهذا الدور
          </p>
        </div>

        <div className='p-6'>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
            {allPermissions?.map((permission) => {
              const isActive = assignedPermissionIds?.includes(permission.id);
              const isPending =
                (assignPermission.isPending &&
                  assignPermission.variables === permission.id) ||
                (removePermission.isPending &&
                  removePermission.variables === permission.id);

              return (
                <div
                  key={permission.id}
                  className={`flex items-center justify-between p-4 rounded-lg border transition-all ${
                    isActive
                      ? "border-indigo-200 bg-indigo-50/50 ring-1 ring-indigo-100"
                      : "border-gray-200 hover:border-indigo-200"
                  }`}
                >
                  <div className='flex flex-col'>
                    <span className='font-medium text-gray-900'>
                      {permission.key}
                    </span>
                    <span className='text-xs text-gray-400 mt-0.5'>
                      صلاحية النظام
                    </span>
                  </div>
                  <button
                    onClick={() => togglePermission(permission.id)}
                    disabled={isPending}
                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2 ${
                      isActive ? "bg-indigo-600" : "bg-gray-200"
                    }`}
                  >
                    <span
                      className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                        isActive ? "-translate-x-full" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
