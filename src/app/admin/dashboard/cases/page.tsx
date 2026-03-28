"use client";

import Table from "@/components/common/Table";
import { useCasesQuery } from "@/app/admin/hooks/useCasesQuery";
import { CaseStatusBadge } from "@/components/cases/CaseStatusBadge";
import { Badge } from "@/components/common/Badge";
import { CreateCaseModal } from "@/components/cases/CreateCaseModal";
import { Case, CaseStatus } from "@/types";

import { ColumnDef } from "@tanstack/react-table";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

export default function CasesPage() {
  const [rowSelection, setRowSelection] = useState({});
  const router = useRouter();
  const { data: cases, isLoading } = useCasesQuery();
  console.log(cases);

  const columns = useMemo<ColumnDef<Case>[]>(
    () => [
      {
        accessorKey: "caseNumber",
        header: "رقم القضية",

        cell: ({ row }) => (
          <div className='truncate max-w-[150px]'>
            <span className='text-gray-500 font-medium'>
              {row.original.caseNumber || "—"}
            </span>
          </div>
        ),
      },
      {
        accessorKey: "title",
        header: "العنوان",
        cell: ({ row }) => (
          <div className='min-w-[150px] max-w-[300px]'>
            <Link
              href={`/admin/dashboard/cases/${row.original.id}`}
              className='hover:text-primary font-medium transition-colors wrap-break-word line-clamp-2'
            >
              {row.original.title}
            </Link>
          </div>
        ),
      },
      {
        accessorKey: "client",
        header: "العميل",
        cell: ({ row }) => (
          <div className='truncate max-w-[200px] hover:text-primary-dark'>
            <Link href={`/admin/dashboard/clients/${row.original.client?.id}`}>
              {row.original.client
                ? `${row.original.client.name} ${row.original.client.surname || ""}`
                : "—"}
            </Link>
          </div>
        ),
      },
      {
        accessorKey: "category",
        header: "التصنيف",
        cell: ({ row }) => (
          <Badge variant='default'>
            {row.original.category === "LITIGATION"
              ? "تقاضي"
              : row.original.category === "CORPORATE"
                ? "شركات"
                : row.original.category === "FAMILY"
                  ? "أحوال شخصية"
                  : row.original.category === "CRIMINAL"
                    ? "جنائي"
                    : row.original.category === "REAL_ESTATE"
                      ? "عقاري"
                      : row.original.category === "INTELLECTUAL_PROPERTY"
                        ? "ملكية فكرية"
                        : "غير محدد"}
          </Badge>
        ),
      },
      {
        accessorKey: "status",
        header: "الحالة",
        cell: ({ row }) => (
          <CaseStatusBadge status={row.original.status as CaseStatus} />
        ),
      },
      {
        accessorKey: "lawyers",
        header: "المحامين",
        cell: ({ row }) => (
          <div className='flex flex-wrap gap-1 max-w-[250px]'>
            {row.original.lawyers?.map((lawyer: any) => (
              <Link
                href={`/admin/dashboard/lawyers/${lawyer.id}`}
                key={lawyer.id}
                className='text-xs bg-gray-100 text-gray-700 hover:text-primary-dark px-2 py-1 rounded-md max-w-full truncate'
              >
                {lawyer.name} {lawyer.surname}
              </Link>
            ))}
            {(!row.original.lawyers || row.original.lawyers.length === 0) && (
              <span className='text-gray-400 text-sm'>—</span>
            )}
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
          <h1 className='text-3xl font-bold text-gray-900'>إدارة القضايا</h1>
          <p className='text-gray-500 mt-1 text-sm'>
            عرض وإدارة جميع قضايا المكتب
          </p>
        </div>

        <button
          onClick={() => router.push("/admin/dashboard/cases/new")}
          className='bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-lg text-sm font-medium shadow-sm transition-all focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 flex items-center gap-2'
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
          إضافة قضية
        </button>
      </div>

      <div className='bg-white border border-gray-100 rounded-xl shadow-sm'>
        {isLoading ? (
          <div className='p-8 text-center text-gray-500'>جاري التحميل...</div>
        ) : (
          <Table
            columns={columns}
            data={cases || []}
            rowSelection={rowSelection}
            setRowSelection={setRowSelection}
          />
        )}
      </div>
    </div>
  );
}
