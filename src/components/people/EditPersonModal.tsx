"use client";

import { useState, useEffect } from "react";
import { Modal } from "@/components/common/Modal";
import {
  useUpdateClientMutation,
  useUpdateLawyerMutation,
  useUpdateAssistantMutation,
} from "@/app/admin/hooks/usePeopleMutations";

interface EditPersonModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: "client" | "lawyer" | "assistant";
  initialData: any;
  id: string;
}

const typeConfig = {
  client: { label: "عميل", titleAr: "تعديل بيانات العميل" },
  lawyer: { label: "محامٍ", titleAr: "تعديل بيانات المحامي" },
  assistant: { label: "مساعد", titleAr: "تعديل بيانات المساعد" },
};

export function EditPersonModal({
  isOpen,
  onClose,
  type,
  initialData,
  id,
}: EditPersonModalProps) {
  const updateClient = useUpdateClientMutation(id);
  const updateLawyer = useUpdateLawyerMutation(id);
  const updateAssistant = useUpdateAssistantMutation(id);

  const mutation =
    type === "client"
      ? updateClient
      : type === "lawyer"
        ? updateLawyer
        : updateAssistant;

  const [form, setForm] = useState({
    name: initialData?.name || "",
    surname: initialData?.surname || "",
    email: initialData?.email || "",
    phone: initialData?.phone || "",
    identityNo: initialData?.identityNo || "",
  });
  const [error, setError] = useState("");

  useEffect(() => {
    if (initialData) {
      setForm({
        name: initialData.name || "",
        surname: initialData.surname || "",
        email: initialData.email || "",
        phone: initialData.phone || "",
        identityNo: initialData.identityNo || "",
      });
    }
  }, [initialData, isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      await mutation.mutateAsync(form);
      onClose();
    } catch (err: any) {
      setError(
        err?.userMessage ||
          err?.response?.data?.message ||
          "حدث خطأ أثناء التعديل",
      );
    }
  };

  const config = typeConfig[type];

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={config.titleAr}>
      <form onSubmit={handleSubmit} className='flex flex-col gap-6'>
        {error && (
          <div className='bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm flex items-start gap-3'>
            <svg
              className='w-5 h-5 shrink-0 mt-0.5'
              fill='currentColor'
              viewBox='0 0 20 20'
            >
              <path
                fillRule='evenodd'
                d='M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z'
                clipRule='evenodd'
              />
            </svg>
            <span>{error}</span>
          </div>
        )}

        <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
          <div className='flex flex-col gap-1.5'>
            <label className='block text-sm font-medium text-gray-700'>
              الاسم الأول
            </label>
            <input
              required
              name='name'
              type='text'
              value={form.name}
              onChange={handleChange}
              className='block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm'
            />
          </div>
          <div className='flex flex-col gap-1.5'>
            <label className='block text-sm font-medium text-gray-700'>
              اسم العائلة
            </label>
            <input
              required={type !== "client"}
              name='surname'
              type='text'
              value={form.surname}
              onChange={handleChange}
              className='block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm'
            />
          </div>

          <div className='flex flex-col gap-1.5'>
            <label className='block text-sm font-medium text-gray-700'>
              البريد الإلكتروني
            </label>
            <input
              required
              name='email'
              type='email'
              value={form.email}
              onChange={handleChange}
              className='block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm'
            />
          </div>
          <div className='flex flex-col gap-1.5'>
            <label className='block text-sm font-medium text-gray-700'>
              رقم الهاتف
            </label>
            <input
              required
              name='phone'
              type='tel'
              value={form.phone}
              onChange={handleChange}
              className='block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm ltr'
            />
          </div>

          <div className='flex flex-col gap-1.5'>
            <label className='block text-sm font-medium text-gray-700'>
              رقم الهوية
            </label>
            <input
              required
              name='identityNo'
              type='text'
              value={form.identityNo}
              onChange={handleChange}
              className='block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm ltr'
            />
          </div>
        </div>

        <div className='pt-4 flex justify-end gap-3 border-t'>
          <button
            type='button'
            onClick={onClose}
            className='px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition-colors'
          >
            إلغاء
          </button>
          <button
            type='submit'
            disabled={mutation.isPending}
            className='px-4 py-2 text-sm font-medium text-white bg-primary rounded-md hover:bg-primary-dark shadow-sm transition-all hover:-translate-y-0.5 disabled:opacity-50'
          >
            {mutation.isPending ? "جاري الحفظ..." : "حفظ التغييرات"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
