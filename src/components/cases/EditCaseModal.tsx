"use client";

import { useState, useEffect } from "react";
import { Modal } from "@/components/common/Modal";
import { useUpdateCaseMutation } from "@/app/admin/hooks/useUpdateCaseMutation";
import { useCourtsQuery } from "@/app/admin/hooks/useCourtsQuery";
import { CaseCategory, caseCategoryLabels, CaseStatus } from "@/types";

interface EditCaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialData: any;
  id: string;
}

export function EditCaseModal({
  isOpen,
  onClose,
  initialData,
  id,
}: EditCaseModalProps) {
  const updateCase = useUpdateCaseMutation();
  const { data: courts } = useCourtsQuery();

  const [form, setForm] = useState({
    title: initialData?.title || "",
    description: initialData?.description || "",
    caseNumber: initialData?.caseNumber || "",
    category: initialData?.category || CaseCategory.LITIGATION,
    status: initialData?.status || "OPEN",
    defendant: initialData?.defendant || "",
    courtId: initialData?.courtId || "",
  });
  const [error, setError] = useState("");

  useEffect(() => {
    if (initialData) {
      setForm({
        title: initialData.title || "",
        description: initialData.description || "",
        caseNumber: initialData.caseNumber || "",
        category: initialData.category || CaseCategory.LITIGATION,
        status: initialData.status || "OPEN",
        defendant: initialData.defendant || "",
        courtId: initialData.courtId || "",
      });
    }
  }, [initialData, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      await updateCase.mutateAsync({ id, data: form });
      onClose();
    } catch (err: any) {
      setError(
        err?.userMessage ||
          err?.response?.data?.message ||
          "حدث خطأ أثناء تعديل القضية",
      );
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title='تعديل بيانات القضية'>
      <form onSubmit={handleSubmit} className='flex flex-col gap-6'>
        {error && (
          <div className='bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm'>
            {error}
          </div>
        )}

        <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
          <div className='flex flex-col gap-1.5'>
            <label className='block text-sm font-medium text-gray-700'>
              عنوان القضية
            </label>
            <input
              required
              type='text'
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className='block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm'
            />
          </div>
          <div className='flex flex-col gap-1.5'>
            <label className='block text-sm font-medium text-gray-700'>
              رقم القضية
            </label>
            <input
              type='text'
              value={form.caseNumber}
              onChange={(e) => setForm({ ...form, caseNumber: e.target.value })}
              className='block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm'
            />
          </div>

          <div className='flex flex-col gap-1.5'>
            <label className='block text-sm font-medium text-gray-700'>
              التصنيف
            </label>
            <select
              value={form.category}
              onChange={(e) =>
                setForm({ ...form, category: e.target.value as CaseCategory })
              }
              className='block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm'
            >
              {Object.values(CaseCategory).map((cat) => (
                <option key={cat} value={cat}>
                  {caseCategoryLabels[cat]}
                </option>
              ))}
            </select>
          </div>
          <div className='flex flex-col gap-1.5'>
            <label className='block text-sm font-medium text-gray-700'>
              الحالة
            </label>
            <select
              value={form.status}
              onChange={(e) =>
                setForm({ ...form, status: e.target.value as CaseStatus })
              }
              className='block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm'
            >
              <option value='OPEN'>مفتوحة</option>
              <option value='CLOSED'>مغلقة</option>
              <option value='ARCHIVED'>مؤرشفة</option>
              <option value='PLEADING'>مرافعة</option>
              <option value='JUDGMENT'>حكم</option>
            </select>
          </div>

          <div className='flex flex-col gap-1.5'>
            <label className='block text-sm font-medium text-gray-700'>
              الخصم
            </label>
            <input
              type='text'
              value={form.defendant}
              onChange={(e) => setForm({ ...form, defendant: e.target.value })}
              className='block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm'
            />
          </div>
          <div className='flex flex-col gap-1.5'>
            <label className='block text-sm font-medium text-gray-700'>
              المحكمة
            </label>
            <select
              value={form.courtId}
              onChange={(e) => setForm({ ...form, courtId: e.target.value })}
              className='block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm'
            >
              <option value=''>اختر محكمة...</option>
              {courts?.map((court) => (
                <option key={court.id} value={court.id}>
                  {court.name} - {court.city}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className='flex flex-col gap-1.5'>
          <label className='block text-sm font-medium text-gray-700'>
            وصف القضية
          </label>
          <textarea
            rows={4}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className='block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm'
          />
        </div>

        <div className='pt-4 flex justify-end gap-3 border-t'>
          <button
            type='button'
            onClick={onClose}
            className='px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50'
          >
            إلغاء
          </button>
          <button
            type='submit'
            disabled={updateCase.isPending}
            className='px-4 py-2 text-sm font-medium text-white bg-primary rounded-md hover:bg-primary-dark disabled:opacity-50'
          >
            {updateCase.isPending ? "جاري الحفظ..." : "حفظ التغييرات"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
