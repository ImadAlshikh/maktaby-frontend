"use client";

import Table from "@/components/common/Table";
import { useAssistantsQuery } from "@/app/admin/hooks/useAssistantsQuery";
import { CreatePersonModal } from "@/components/people/CreatePersonModal";
import { Assistant } from "@/types";
import { useProfileQuery } from "@/app/admin/hooks/useProfileQuery";
import { ColumnDef } from "@tanstack/react-table";
import Link from "next/link";
import { useMemo, useState } from "react";

export default function AssistantsPage() {
  const [rowSelection, setRowSelection] = useState({});
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const { data: profile } = useProfileQuery();
  const { data: assistants, isLoading } = useAssistantsQuery();

  const isAdmin = profile?.tenantUsers[0].tenantRoles[0].role.name === "ADMIN";

  const columns = useMemo<ColumnDef<Assistant>[]>(
    () => [
      {
        id: "name",
        header: "المساعد",
        cell: ({ row }) => (
          <Link
            href={`/admin/dashboard/assistants/${row.original.id}`}
            className='flex items-center gap-3 hover:text-indigo-600 transition-colors group'
          >
            {/* <div className='h-9 w-9 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold text-sm shrink-0'>
              {row.original.user?.name?.[0]?.toUpperCase() || "A"}
            </div> */}
            <div className='min-w-[150px] max-w-[250px]'>
              <div className='font-medium group-hover:text-indigo-600 truncate'>
                {row.original.user?.name} {row.original.user?.surname}
              </div>
            </div>
          </Link>
        ),
      },
      {
        accessorKey: "user.email",
        header: "البريد الإلكتروني",
        cell: ({ row }) => (
          <div className='truncate max-w-[200px]'>
            <a
              href={`mailto:${row.original.user?.email}`}
              className='text-gray-600 hover:text-indigo-600 ltr text-sm inline-block w-full truncate'
            >
              {row.original.user?.email}
            </a>
          </div>
        ),
      },
      {
        accessorKey: "user.phone",
        header: "الهاتف",
        cell: ({ row }) => (
          <div className='truncate max-w-[150px]'>
            <span className='ltr text-sm text-gray-600'>
              {row.original.user?.phone || "—"}
            </span>
          </div>
        ),
      },
      {
        accessorKey: "user.identityNo",
        header: "رقم الهوية",
        cell: ({ row }) => (
          <div className='truncate max-w-[150px]'>
            <span className='ltr text-sm text-gray-500'>
              {row.original.user?.identityNo || "—"}
            </span>
          </div>
        ),
      },
    ],
    [],
  );

  return (
    <div className='w-full flex flex-col gap-6 p-6'>
      <div className='flex justify-between items-center'>
        <div>
          <h1 className='text-3xl font-bold text-gray-900'>المساعدون</h1>
          <p className='text-gray-500 mt-1 text-sm'>
            قائمة المساعدين القانونيين والإداريين
          </p>
        </div>
        {isAdmin && (
          <button
            onClick={() => setIsCreateOpen(true)}
            className='bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-sm transition-all focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 flex items-center gap-2'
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
            إضافة مساعد
          </button>
        )}
      </div>

      <div className='bg-white border border-gray-100 rounded-xl shadow-sm'>
        {isLoading ? (
          <div className='p-8 text-center text-gray-500'>جاري التحميل...</div>
        ) : (
          <Table
            columns={columns}
            data={assistants || []}
            rowSelection={rowSelection}
            setRowSelection={setRowSelection}
          />
        )}
      </div>

      <CreatePersonModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        type='assistant'
      />
    </div>
  );
}
