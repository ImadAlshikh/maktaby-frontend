"use client";

import Table from "@/components/common/Table";
import { useClientsQuery } from "@/app/admin/hooks/useClientsQuery";
import { CreatePersonModal } from "@/components/people/CreatePersonModal";
import { Client } from "@/types";
import { useProfileQuery } from "@/app/admin/hooks/useProfileQuery";
import { ColumnDef } from "@tanstack/react-table";
import Link from "next/link";
import { useMemo, useState } from "react";

export default function ClientsPage() {
  const [rowSelection, setRowSelection] = useState({});
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const { data: profile } = useProfileQuery();
  const { data: clients, isLoading } = useClientsQuery(profile?.tenantId);

  const isAdmin = profile?.tenantUsers[0].tenantRoles[0].role.name === "ADMIN";

  const columns = useMemo<ColumnDef<Client>[]>(
    () => [
      {
        id: "name",
        header: "العميل",
        cell: ({ row }) => (
          <Link
            href={`/admin/dashboard/clients/${row.original.id}`}
            className='flex items-center gap-3 hover:text-indigo-600 transition-colors group'
          >
            {/* <div className='h-9 w-9 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center font-bold text-sm shrink-0'>
              {row.original?.name?.[0]?.toUpperCase() || "C"}
            </div> */}
            <div className='min-w-[150px] max-w-[250px]'>
              <div className='font-medium group-hover:text-indigo-600 truncate'>
                {row.original?.name} {row.original?.surname}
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
              href={`mailto:${row.original?.email}`}
              className='text-gray-600 hover:text-indigo-600 ltr text-sm inline-block w-full truncate'
            >
              {row.original?.email}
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
              {row.original?.phone || "—"}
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
              {row.original?.identityNo || "—"}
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
          <h1 className='text-3xl font-bold text-gray-900'>العملاء</h1>
          <p className='text-gray-500 mt-1 text-sm'>
            قائمة عملاء المكتب وقضاياهم
          </p>
        </div>
        {isAdmin && (
          <button
            onClick={() => setIsCreateOpen(true)}
            className='bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-sm transition-all focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 flex items-center gap-2'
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
            إضافة عميل
          </button>
        )}
      </div>

      <div className='bg-white border border-gray-100 rounded-xl shadow-sm'>
        {isLoading ? (
          <div className='p-8 text-center text-gray-500'>جاري التحميل...</div>
        ) : (
          <Table
            columns={columns}
            data={clients || []}
            rowSelection={rowSelection}
            setRowSelection={setRowSelection}
          />
        )}
      </div>

      {isAdmin && (
        <CreatePersonModal
          isOpen={isCreateOpen}
          onClose={() => setIsCreateOpen(false)}
          type='client'
        />
      )}
    </div>
  );
}
