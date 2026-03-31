"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CaseCategory, caseCategoryLabels } from "@/types";

import { useCreateCaseMutation } from "@/app/admin/hooks/useCreateCaseMutation";
import { useClientsQuery } from "@/app/admin/hooks/useClientsQuery";
import { useLawyersQuery } from "@/app/admin/hooks/useLawyersQuery";
import { useCourtsQuery } from "@/app/admin/hooks/useCourtsQuery";
import { useProfileQuery } from "@/app/admin/hooks/useProfileQuery";

export default function CreateCasePage() {
  const router = useRouter();

  const { data: profile } = useProfileQuery();
  const tenantId = profile?.tenantId;

  const { data: clients } = useClientsQuery(tenantId);
  const { data: lawyers } = useLawyersQuery();
  const { data: courts } = useCourtsQuery();
  const createMutation = useCreateCaseMutation();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    caseNumber: "",
    category: CaseCategory.LITIGATION,
    clientId: "",
    courtId: "",
    lawyerIds: [] as string[],
    defendant: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const created = await createMutation.mutateAsync(formData);
    router.push(`/admin/dashboard/cases/${created.id}`);
  };

  return (
    <div className='w-full px-6 py-6 space-y-8'>
      {/* 🔹 Header */}
      <div className='border-b border-gray-200 pb-4'>
        <h1 className='text-3xl font-bold text-gray-900'>إضافة قضية جديدة</h1>
        <p className='text-sm text-gray-500 mt-1'>
          أدخل بيانات القضية وربطها بالأطراف
        </p>
      </div>

      <form onSubmit={handleSubmit} className='flex flex-col gap-6'>
        {/* 🔹 Section */}
        <div className='border border-gray-200 rounded-xl p-6 flex flex-col gap-4'>
          <h2 className='text-lg font-semibold text-gray-800'>
            المعلومات الأساسية
          </h2>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            <div className='flex flex-col '>
              <label className='block text-sm font-medium text-gray-700'>
                عنوان القضية
              </label>
              <input
                required
                placeholder='عنوان القضية'
                className='w-full rounded-md border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-primary outline-none'
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
              />
            </div>

            <div className='flex flex-col '>
              <label className='block text-sm font-medium text-gray-700'>
                رقم القضية
              </label>
              <input
                placeholder='رقم القضية'
                className='w-full rounded-md border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-primary outline-none'
                value={formData.caseNumber}
                onChange={(e) =>
                  setFormData({ ...formData, caseNumber: e.target.value })
                }
              />
            </div>

            <div className='flex flex-col '>
              <label className='block text-sm font-medium text-gray-700'>
                تصنيف القضية
              </label>
              <select
                className='w-full rounded-md border border-gray-300 px-3 py-2'
                value={formData.category}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    category: e.target.value as CaseCategory,
                  })
                }
              >
                {Object.values(CaseCategory).map((cat) => (
                  <option key={cat} value={cat}>
                    {caseCategoryLabels[cat]}
                  </option>
                ))}
              </select>
            </div>

            <div className='flex flex-col '>
              <label className='block text-sm font-medium text-gray-700'>
                الخصم
              </label>
              <input
                placeholder='الخصم'
                className='w-full rounded-md border border-gray-300 px-3 py-2'
                value={formData.defendant}
                onChange={(e) =>
                  setFormData({ ...formData, defendant: e.target.value })
                }
              />
            </div>
          </div>
        </div>

        {/* 🔹 Section */}
        <div className='border border-gray-200 rounded-xl p-6 flex flex-col gap-4'>
          <h2 className='text-lg font-semibold text-gray-800'>
            الأطراف والعلاقات
          </h2>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            <div className='flex flex-col '>
              <label className='block text-sm font-medium text-gray-700'>
                موكل القضية
              </label>
              <select
                required
                className='w-full rounded-md border border-gray-300 px-3 py-2'
                value={formData.clientId}
                onChange={(e) =>
                  setFormData({ ...formData, clientId: e.target.value })
                }
              >
                <option value=''>اختر عميل</option>
                {clients?.map((client) => (
                  <option key={client.id} value={client.id}>
                    {client.name} {client.surname}
                  </option>
                ))}
              </select>
            </div>

            <div className='flex flex-col '>
              <label className='block text-sm font-medium text-gray-700'>
                المحكمة
              </label>
              <select
                className='w-full rounded-md border border-gray-300 px-3 py-2'
                value={formData.courtId}
                onChange={(e) =>
                  setFormData({ ...formData, courtId: e.target.value })
                }
              >
                <option value=''>محكمة (اختياري)</option>
                {courts?.map((court) => (
                  <option key={court.id} value={court.id}>
                    {court.name} - {court.city}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className='flex flex-col  md:col-span-2'>
            <label className='block text-sm font-medium text-gray-700'>
              المحامون المكلفون
            </label>
            <select
              multiple
              className='w-full rounded-md border border-gray-300 px-3 py-2 h-36'
              value={formData.lawyerIds}
              onChange={(e) => {
                const values = Array.from(
                  e.target.selectedOptions,
                  (o) => o.value,
                );
                setFormData({ ...formData, lawyerIds: values });
              }}
            >
              {lawyers?.map((lawyer) => (
                <option key={lawyer.id} value={lawyer.id}>
                  {lawyer.user.name} {lawyer.user.surname}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* 🔹 Section */}
        <div className='border border-gray-200 rounded-xl p-6 flex flex-col gap-4'>
          <h2 className='text-lg font-semibold text-gray-800'>تفاصيل إضافية</h2>

          <div className='flex flex-col '>
            <label className='block text-sm font-medium text-gray-700'>
              وصف القضية
            </label>
            <textarea
              rows={4}
              placeholder='وصف القضية...'
              className='w-full rounded-md border border-gray-300 px-3 py-2'
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
            />
          </div>
        </div>

        {/* 🔹 Actions */}
        <div className='flex justify-between items-center pt-6 border-t border-gray-200'>
          <button
            type='button'
            onClick={() => router.back()}
            className='px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50'
          >
            رجوع
          </button>

          <button
            type='submit'
            disabled={createMutation.isPending}
            className='px-6 py-2.5 bg-primary text-white rounded-md hover:bg-primary-dark'
          >
            {createMutation.isPending ? "جاري الحفظ..." : "حفظ القضية"}
          </button>
        </div>
      </form>
    </div>
  );
}
