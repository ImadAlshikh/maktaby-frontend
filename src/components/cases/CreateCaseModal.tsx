"use client";

import { useState } from "react";
import { CaseCategory } from "@/types";
import { Modal } from "@/components/common/Modal";
import { useCreateCaseMutation } from "@/app/admin/hooks/useCreateCaseMutation";
import { useClientsQuery } from "@/app/admin/hooks/useClientsQuery";
import { useLawyersQuery } from "@/app/admin/hooks/useLawyersQuery";
import { useCourtsQuery } from "@/app/admin/hooks/useCourtsQuery";
import { useProfileQuery } from "@/app/admin/hooks/useProfileQuery";

interface CreateCaseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CreateCaseModal({ isOpen, onClose }: CreateCaseModalProps) {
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
    try {
      await createMutation.mutateAsync(formData);
      onClose();
    } catch (error) {
      console.error("Failed to create case", error);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title='إضافة قضية جديدة'>
      <form onSubmit={handleSubmit} className='flex flex-col gap-6'>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
          <div className='flex flex-col gap-1.5'>
            <label className='block text-sm font-medium text-gray-700'>
              عنوان القضية
            </label>
            <input
              required
              type='text'
              className='block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm'
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
            />
          </div>

          <div className='flex flex-col gap-1.5'>
            <label className='block text-sm font-medium text-gray-700'>
              رقم القضية
            </label>
            <input
              type='text'
              className='block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm'
              value={formData.caseNumber}
              onChange={(e) =>
                setFormData({ ...formData, caseNumber: e.target.value })
              }
            />
          </div>

          <div className='flex flex-col gap-1.5'>
            <label className='block text-sm font-medium text-gray-700'>
              تصنيف القضية
            </label>
            <select
              className='block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm'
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
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className='flex flex-col gap-1.5'>
            <label className='block text-sm font-medium text-gray-700'>
              العميل
            </label>
            <select
              required
              className='block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm'
              value={formData.clientId}
              onChange={(e) =>
                setFormData({ ...formData, clientId: e.target.value })
              }
            >
              <option value=''>اختر عميلاً</option>
              {clients?.map((client) => (
                <option key={client.id} value={client.id}>
                  {client.user.name} {client.user.surname}
                </option>
              ))}
            </select>
          </div>

          <div className='flex flex-col gap-1.5'>
            <label className='block text-sm font-medium text-gray-700'>
              المحكمة
            </label>
            <select
              className='block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm'
              value={formData.courtId}
              onChange={(e) =>
                setFormData({ ...formData, courtId: e.target.value })
              }
            >
              <option value=''>اختر محكمة (اختياري)</option>
              {courts?.map((court) => (
                <option key={court.id} value={court.id}>
                  {court.name} - {court.city}
                </option>
              ))}
            </select>
          </div>

          <div className='flex flex-col gap-1.5'>
            <label className='block text-sm font-medium text-gray-700'>
              الخصم
            </label>
            <input
              type='text'
              className='block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm'
              value={formData.defendant}
              onChange={(e) =>
                setFormData({ ...formData, defendant: e.target.value })
              }
            />
          </div>
        </div>

        <div className='flex flex-col gap-1.5'>
          <label className='block text-sm font-medium text-gray-700'>
            المحامون المكلفون
          </label>
          <select
            multiple
            className='block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm'
            value={formData.lawyerIds}
            onChange={(e) => {
              const options = Array.from(
                e.target.selectedOptions,
                (option) => option.value,
              );
              setFormData({ ...formData, lawyerIds: options });
            }}
          >
            {lawyers?.map((lawyer) => (
              <option key={lawyer.id} value={lawyer.id}>
                {lawyer.user.name} {lawyer.user.surname}
              </option>
            ))}
          </select>
          <p className='text-xs text-gray-500 mt-1'>
            اضغط باستمرار على Ctrl لاختيار أكثر من محامٍ
          </p>
        </div>

        <div className='flex flex-col gap-1.5'>
          <label className='block text-sm font-medium text-gray-700'>
            وصف القضية
          </label>
          <textarea
            rows={3}
            className='block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm'
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
          />
        </div>

        <div className='pt-4 flex justify-end gap-3 border-t'>
          <button
            type='button'
            onClick={onClose}
            className='px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 shadow-[0_4px_14px_0_rgb(0,0,0,5%)] transition-colors'
          >
            إلغاء
          </button>
          <button
            type='submit'
            disabled={createMutation.isPending}
            className='px-4 py-2 text-sm font-medium text-white bg-primary rounded-md hover:bg-primary-dark shadow-[0_4px_14px_0_rgb(0,118,255,39%)] transition-transform hover:-translate-y-0.5'
          >
            {createMutation.isPending ? "جاري الإضافة..." : "حفظ القضية"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
