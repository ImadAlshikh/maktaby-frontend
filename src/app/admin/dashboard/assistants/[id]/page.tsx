"use client";

import Link from "next/link";
import { use, useState } from "react";
import { useAssistantDetailQuery } from "@/app/admin/hooks/useAssistantDetailQuery";
import { CaseStatusBadge } from "@/components/cases/CaseStatusBadge";
import { CaseStatus } from "@/types";
import { EditPersonModal } from "@/components/people/EditPersonModal";

export default function AssistantDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { data: assistant, isLoading } = useAssistantDetailQuery(id);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  if (isLoading)
    return <div className='p-8 text-center text-gray-500'>جاري التحميل...</div>;
  if (!assistant)
    return (
      <div className='p-8 text-center text-red-500'>
        لم يتم العثور على المساعد
      </div>
    );

  const user = assistant.user;

  return (
    <div className='min-h-screen bg-gray-50 p-8'>
      {/* Header */}
      <div className='mb-8'>
        <div className='flex justify-between items-start'>
          <Link
            href='/admin/dashboard/assistants'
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
            العودة إلى المساعدين
          </Link>
          <button
            onClick={() => setIsEditModalOpen(true)}
            className='bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 shadow-sm transition-all flex items-center gap-2'
          >
            <svg
              className='w-4 h-4'
              fill='none'
              viewBox='0 0 24 24'
              stroke='currentColor'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z'
              />
            </svg>
            تعديل البيانات
          </button>
        </div>
        <div className='flex items-center gap-5 mt-2'>
          {/* <div className="h-16 w-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-2xl font-bold shadow-sm">
            {user?.name?.[0]?.toUpperCase() || "A"}
          </div> */}
          <div>
            <h1 className='text-3xl font-bold text-gray-900'>
              {user?.name} {user?.surname}
            </h1>
            <p className='text-gray-500 mt-1 ltr text-sm'>{user?.email}</p>
          </div>
        </div>
      </div>

      <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
        {/* Contact Info */}
        <div className='bg-white rounded-xl shadow-sm border border-gray-100 p-6'>
          <h2 className='text-lg font-bold text-gray-900 mb-4 pb-2 border-b border-gray-50 flex items-center gap-2'>
            <svg
              className='w-5 h-5 text-emerald-500'
              fill='none'
              viewBox='0 0 24 24'
              stroke='currentColor'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z'
              />
            </svg>
            بيانات التواصل
          </h2>
          <div className='space-y-4'>
            <div>
              <span className='text-xs font-semibold text-gray-500 uppercase tracking-wider block'>
                البريد الإلكتروني
              </span>
              <a
                href={`mailto:${user?.email}`}
                className='text-gray-900 hover:text-indigo-600 transition-colors mt-1 block ltr'
              >
                {user?.email}
              </a>
            </div>
            <div>
              <span className='text-xs font-semibold text-gray-500 uppercase tracking-wider block'>
                رقم الهاتف
              </span>
              <a
                href={`tel:${user?.phone}`}
                className='text-gray-900 hover:text-indigo-600 transition-colors mt-1 block ltr font-medium'
              >
                {user?.phone || "—"}
              </a>
            </div>
            <div>
              <span className='text-xs font-semibold text-gray-500 uppercase tracking-wider block'>
                رقم الهوية
              </span>
              <p className='text-gray-900 mt-1 ltr'>
                {user?.identityNo || "—"}
              </p>
            </div>
          </div>
        </div>

        {/* Cases */}
        <div className='lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden'>
          <div className='p-6 border-b border-gray-100 bg-gray-50/50'>
            <h2 className='text-lg font-bold text-gray-900 flex items-center gap-2'>
              <svg
                className='w-5 h-5 text-emerald-500'
                fill='none'
                viewBox='0 0 24 24'
                stroke='currentColor'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586'
                />
              </svg>
              القضايا المشارك فيها
              <span className='bg-emerald-100 text-emerald-700 text-xs px-2 py-0.5 rounded-full'>
                {assistant.user?.caseAssignments?.length || 0}
              </span>
            </h2>
          </div>

          {assistant.user?.caseAssignments &&
          assistant.user.caseAssignments.length > 0 ? (
            <ul className='divide-y divide-gray-50'>
              {assistant.user.caseAssignments.map((assignment: any) => (
                <li
                  key={assignment.caseId}
                  className='flex items-center justify-between p-4 hover:bg-gray-50 transition-colors'
                >
                  <div>
                    <Link
                      href={`/admin/dashboard/cases/${assignment.case?.id}`}
                      className='font-medium text-gray-900 hover:text-indigo-600 transition-colors'
                    >
                      {assignment.case?.title}
                    </Link>
                    <div className='flex items-center gap-2 mt-1'>
                      <span className='text-xs text-gray-500'>
                        {assignment.case?.caseNumber || "—"}
                      </span>
                      <span className='text-xs bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded'>
                        {assignment.role === "SUPPORT"
                          ? "دعم"
                          : assignment.role === "ASSISTANT"
                            ? "مساعد محامٍ"
                            : "الرئيسي"}
                      </span>
                    </div>
                  </div>
                  <CaseStatusBadge
                    status={assignment.case?.status as CaseStatus}
                  />
                </li>
              ))}
            </ul>
          ) : (
            <div className='text-center py-16 text-gray-500 bg-gray-50 m-4 rounded-lg border border-dashed border-gray-200'>
              <p className='text-sm'>لا توجد قضايا مشارك فيها حالياً</p>
            </div>
          )}
        </div>
      </div>
      <EditPersonModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        type='assistant'
        id={id}
        initialData={user}
      />
    </div>
  );
}
