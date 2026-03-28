"use client";

import { useState } from "react";
import { Modal } from "@/components/common/Modal";
import axiosInstance from "@/lib/axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useProfileQuery } from "@/app/admin/hooks/useProfileQuery";

interface AddMemberModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const emptyForm = {
  name: "",
  surname: "",
  email: "",
  phone: "",
  identityNo: "",
  password: "",
  passwordConfirm: "",
};

export function AddMemberModal({ isOpen, onClose }: AddMemberModalProps) {
  const { data: profile } = useProfileQuery();
  const queryClient = useQueryClient();
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  const addMemberMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await axiosInstance.post("/tenants/member/invite", data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["members", profile?.tenantId],
      });
    },
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (form.password !== form.passwordConfirm) {
      setError("كلمات المرور غير متطابقة");
      return;
    }

    if (form.password.length < 6) {
      setError("كلمة المرور يجب أن تكون 6 أحرف على الأقل");
      return;
    }

    try {
      await addMemberMutation.mutateAsync({
        user: {
          name: form.name,
          surname: form.surname,
          email: form.email,
          phone: form.phone,
          identityNo: form.identityNo,
          password: form.password,
        },
      });
      setForm(emptyForm);
      onClose();
    } catch (err: any) {
      setError(
        err?.userMessage ||
          err?.response?.data?.message ||
          "حدث خطأ أثناء إضافة العضو",
      );
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title='إضافة عضو جديد للمكتب'>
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

        <h3 className='font-semibold text-gray-900'>بيانات العضو الجديد</h3>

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
              className='block w-full rounded-md border border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm px-3 py-2'
              placeholder='أحمد'
            />
          </div>
          <div className='flex flex-col gap-1.5'>
            <label className='block text-sm font-medium text-gray-700'>
              اسم العائلة
            </label>
            <input
              required
              name='surname'
              type='text'
              value={form.surname}
              onChange={handleChange}
              className='block w-full rounded-md border border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm px-3 py-2'
              placeholder='الأحمد'
            />
          </div>

          <div className='flex flex-col gap-1.5 md:col-span-2'>
            <label className='block text-sm font-medium text-gray-700'>
              البريد الإلكتروني
            </label>
            <input
              required
              name='email'
              type='email'
              value={form.email}
              onChange={handleChange}
              className='block w-full rounded-md border border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm px-3 py-2'
              placeholder='example@email.com'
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
              className='block w-full rounded-md border border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm px-3 py-2 ltr'
              placeholder='+966501234567'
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
              className='block w-full rounded-md border border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm px-3 py-2 ltr'
              placeholder='1234567890'
            />
          </div>

          <div className='flex flex-col gap-1.5'>
            <label className='block text-sm font-medium text-gray-700'>
              كلمة المرور
            </label>
            <input
              required
              name='password'
              type='password'
              value={form.password}
              onChange={handleChange}
              className='block w-full rounded-md border border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm px-3 py-2'
              placeholder='••••••••'
            />
          </div>
          <div className='flex flex-col gap-1.5'>
            <label className='block text-sm font-medium text-gray-700'>
              تأكيد كلمة المرور
            </label>
            <input
              required
              name='passwordConfirm'
              type='password'
              value={form.passwordConfirm}
              onChange={handleChange}
              className='block w-full rounded-md border border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm px-3 py-2'
              placeholder='••••••••'
            />
          </div>
        </div>

        <div className='flex justify-end gap-3 pt-4'>
          <button
            type='button'
            onClick={onClose}
            className='px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors'
          >
            إلغاء
          </button>
          <button
            type='submit'
            disabled={addMemberMutation.isPending}
            className='px-4 py-2 text-sm font-medium text-white bg-primary rounded-lg hover:bg-primary-dark transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center gap-2'
          >
            {addMemberMutation.isPending && (
              <svg
                className='animate-spin h-4 w-4'
                fill='none'
                viewBox='0 0 24 24'
              >
                <circle
                  className='opacity-25'
                  cx='12'
                  cy='12'
                  r='10'
                  stroke='currentColor'
                  strokeWidth='4'
                />
                <path
                  className='opacity-75'
                  fill='currentColor'
                  d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'
                />
              </svg>
            )}
            إضافة العضو
          </button>
        </div>
      </form>
    </Modal>
  );
}
