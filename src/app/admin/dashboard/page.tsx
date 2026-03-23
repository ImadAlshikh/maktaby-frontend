"use client";

import { useProfileQuery } from "@/app/admin/hooks/useProfileQuery";
import { useSelectTenantMutation } from "@/app/admin/hooks/useSelectTenantMutation";
import { useCasesQuery } from "@/app/admin/hooks/useCasesQuery";
import { useLawyersQuery } from "@/app/admin/hooks/useLawyersQuery";
import { useClientsQuery } from "@/app/admin/hooks/useClientsQuery";
import { CaseStatusBadge } from "@/components/cases/CaseStatusBadge";
import Link from "next/link";
import { CaseStatus } from "@/types";

export default function Dashboard() {
  const { data: profile } = useProfileQuery();
  const tenantId = profile?.tenantId;
  // Fetch dashboard data
  const { data: cases, isLoading: casesLoading } = useCasesQuery();
  const { data: lawyers, isLoading: lawyersLoading } = useLawyersQuery();
  const { data: clients, isLoading: clientsLoading } =
    useClientsQuery(tenantId);

  // Dashboard View
  const activeCases =
    cases?.filter((c) => c.status !== CaseStatus.CLOSED)?.length || 0;
  const closedCases =
    cases?.filter((c) => c.status === CaseStatus.CLOSED)?.length || 0;
  const recentCases = cases?.slice(0, 5) || [];

  return (
    <div className='flex flex-col gap-6 p-6'>
      <div className='flex justify-between items-end'>
        <div>
          <h1 className='text-2xl font-bold text-gray-900'>نظرة عامة</h1>
          <p className='text-gray-500 mt-1'>
            ملخص نشاط المكتب والقضايا الحالية
          </p>
        </div>
        <Link
          href='/admin/dashboard/cases'
          className='bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 shadow-sm transition-colors'
        >
          عرض كل القضايا
        </Link>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-4 gap-4'>
        <div className='bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col gap-1'>
          <span className='text-sm font-medium text-gray-500'>
            القضايا النشطة
          </span>
          <span className='text-3xl font-bold text-gray-900'>
            {casesLoading ? "-" : activeCases}
          </span>
        </div>
        <div className='bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col gap-1'>
          <span className='text-sm font-medium text-gray-500'>
            القضايا المغلقة
          </span>
          <span className='text-3xl font-bold text-green-600'>
            {casesLoading ? "-" : closedCases}
          </span>
        </div>
        <div className='bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col gap-1'>
          <span className='text-sm font-medium text-gray-500'>
            إجمالي العملاء
          </span>
          <span className='text-3xl font-bold text-gray-900'>
            {clientsLoading ? "-" : clients?.length || 0}
          </span>
        </div>
        <div className='bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col gap-1'>
          <span className='text-sm font-medium text-gray-500'>
            إجمالي المحامين
          </span>
          <span className='text-3xl font-bold text-gray-900'>
            {lawyersLoading ? "-" : lawyers?.length || 0}
          </span>
        </div>
      </div>

      <div className='bg-white border border-gray-100 rounded-xl shadow-sm overflow-hidden mt-4'>
        <div className='px-6 py-4 border-b border-gray-100 bg-gray-50/50'>
          <h3 className='font-semibold text-gray-900'>أحدث القضايا المضافة</h3>
        </div>

        {casesLoading ? (
          <div className='p-8 text-center text-gray-500'>
            جاري تحميل القضايا...
          </div>
        ) : recentCases.length === 0 ? (
          <div className='p-8 text-center text-gray-500'>
            لا توجد قضايا حتى الآن
          </div>
        ) : (
          <div className='divide-y divide-gray-100'>
            {recentCases.map((c) => (
              <Link
                key={c.id}
                href={`/admin/dashboard/cases/${c.id}`}
                className='flex items-center justify-between p-4 hover:bg-gray-50 transition-colors'
              >
                <div className='flex flex-col gap-1'>
                  <span className='font-medium text-gray-900'>{c.title}</span>
                  <div className='flex items-center gap-3 text-sm text-gray-500'>
                    <span>رقم: {c.caseNumber || "لا يوجد"}</span>
                    <span>•</span>
                    <span>
                      العميل: {c.client?.name} {c.client?.surname}
                    </span>
                  </div>
                </div>
                <div className='flex items-center gap-4'>
                  <CaseStatusBadge status={c.status as CaseStatus} />
                  <span className='text-gray-400'>→</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
