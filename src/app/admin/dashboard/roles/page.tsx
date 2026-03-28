"use client";

import {
  useTenantRolesQuery,
  useCreateRoleMutation,
  useDeleteRoleMutation,
} from "@/app/admin/hooks/useRBAC";
import Table from "@/components/common/Table";
import { ColumnDef } from "@tanstack/react-table";
import Link from "next/link";
import { useMemo, useState } from "react";
import { TenantRole } from "@/app/admin/hooks/useRBAC";

export default function RolesPage() {
  const { data: roles, isLoading } = useTenantRolesQuery();
  const createRole = useCreateRoleMutation();
  const deleteRole = useDeleteRoleMutation();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newRoleName, setNewRoleName] = useState("");

  const columns = useMemo<ColumnDef<TenantRole>[]>(
    () => [
      {
        accessorKey: "name",
        header: "اسم الدور",
        cell: ({ row }) => (
          <Link
            href={`/admin/dashboard/roles/${row.original.id}`}
            className='font-semibold text-primary hover:text-indigo-800 transition-colors'
          >
            {row.original.name}
          </Link>
        ),
      },
      {
        id: "permissions",
        header: "عدد الصلاحيات",
        cell: ({ row }) => row.original.permissions?.length || 0,
      },
      {
        id: "users",
        header: "عدد المستخدمين",
        cell: ({ row }) => row.original._count?.users || 0,
      },
      {
        id: "actions",
        header: "إجراءات",
        cell: ({ row }) => (
          <button
            onClick={() => {
              if (confirm("هل أنت متأكد من حذف هذا الدور؟")) {
                deleteRole.mutate(row.original.id);
              }
            }}
            className='text-red-500 hover:text-red-700 text-sm font-medium transition-colors'
          >
            حذف
          </button>
        ),
      },
    ],
    [deleteRole],
  );

  const handleCreateRole = async () => {
    if (!newRoleName.trim()) return;
    try {
      await createRole.mutateAsync(newRoleName);
      setNewRoleName("");
      setIsModalOpen(false);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className='w-full flex flex-col gap-6 p-6'>
      <div className='flex justify-between items-center'>
        <div>
          <h1 className='text-3xl font-bold text-gray-900'>
            الأدوار والصلاحيات
          </h1>
          <p className='text-gray-500 mt-1 text-sm'>
            إدارة أدوار المستخدمين وتخصيص الصلاحيات لكل دور
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className='bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-lg text-sm font-medium shadow-sm transition-all flex items-center gap-2'
        >
          <svg
            className='w-5 h-5'
            fill='none'
            viewBox='0 0 24 24'
            stroke='currentColor'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth={2}
              d='M12 4v16m8-8H4'
            />
          </svg>
          إنشاء دور جديد
        </button>
      </div>

      <div className='bg-white border border-gray-100 rounded-xl shadow-sm'>
        {isLoading ? (
          <div className='p-8 text-center text-gray-500'>جاري التحميل...</div>
        ) : (
          <Table columns={columns} data={roles || []} />
        )}
      </div>

      {/* Create Role Modal */}
      {isModalOpen && (
        <div className='fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4'>
          <div className='bg-white rounded-xl shadow-xl w-full max-w-md p-6 animate-in fade-in zoom-in duration-200'>
            <h3 className='text-xl font-bold text-gray-900 mb-4'>
              إنشاء دور جديد
            </h3>
            <div className='space-y-4'>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>
                  اسم الدور
                </label>
                <input
                  type='text'
                  value={newRoleName}
                  onChange={(e) => setNewRoleName(e.target.value)}
                  placeholder='مثلاً: مدير مكتب، سكرتير، متدرب...'
                  className='w-full rounded-lg border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none transition-all'
                />
              </div>
              <div className='flex gap-3 mt-6'>
                <button
                  onClick={handleCreateRole}
                  disabled={createRole.isPending || !newRoleName.trim()}
                  className='flex-1 bg-primary text-white py-2 rounded-lg font-medium hover:bg-primary-dark transition-all disabled:opacity-50'
                >
                  {createRole.isPending ? "جاري الإنشاء..." : "إنشاء الدور"}
                </button>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className='flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg font-medium hover:bg-gray-200 transition-all'
                >
                  إلغاء
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
