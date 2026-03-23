"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCreateClientMutation } from "@/app/admin/hooks/usePeopleMutations";

export default function CreateClientPage() {
  const router = useRouter();
  const createMutation = useCreateClientMutation();

  const [formData, setFormData] = useState({
    name: "",
    surname: "",
    email: "",
    phone: "",
    identityNo: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      // The mutation expects { user: { ...form } }

      const created = await createMutation.mutateAsync(formData);

      // Redirect to the clients list or specific client page
      router.push(`/admin/dashboard/clients`);
    } catch (err: any) {
      setError(
        err?.userMessage ||
          err?.response?.data?.message ||
          "حدث خطأ أثناء الإضافة",
      );
    }
  };

  return (
    <div className='w-full px-6 py-6 space-y-8'>
      {/* 🔹 Header */}
      <div className='border-b border-gray-200 pb-4'>
        <h1 className='text-3xl font-bold text-gray-900'>إضافة عميل جديد</h1>
        <p className='text-sm text-gray-500 mt-1'>
          أدخل البيانات الشخصية للعميل
        </p>
      </div>

      <form onSubmit={handleSubmit} className='space-y-10'>
        {/* 🔹 Section */}
        <div className='border border-gray-200 rounded-xl p-6 space-y-6'>
          <h2 className='text-lg font-semibold text-gray-800'>
            المعلومات الأساسية
          </h2>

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
            <div>
              <label className='block text-sm font-medium text-gray-700 mb-1'>
                الاسم الأول
              </label>
              <input
                required
                placeholder='الاسم الأول (مثال: أحمد)'
                className='w-full rounded-md border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none'
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />
            </div>

            <div>
              <label className='block text-sm font-medium text-gray-700 mb-1'>
                اسم العائلة
              </label>
              <input
                required
                placeholder='اسم العائلة (مثال: الأحمد)'
                className='w-full rounded-md border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none'
                value={formData.surname}
                onChange={(e) =>
                  setFormData({ ...formData, surname: e.target.value })
                }
              />
            </div>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            <div>
              <label className='block text-sm font-medium text-gray-700 mb-1'>
                رقم الهاتف
              </label>
              <input
                required
                type='tel'
                placeholder='رقم الهاتف (+966...)'
                dir='ltr'
                className='w-full rounded-md border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none text-left'
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
              />
            </div>

            <div>
              <label className='block text-sm font-medium text-gray-700 mb-1'>
                رقم الهوية
              </label>
              <input
                required
                placeholder='رقم الهوية'
                dir='ltr'
                className='w-full rounded-md border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none text-left'
                value={formData.identityNo}
                onChange={(e) =>
                  setFormData({ ...formData, identityNo: e.target.value })
                }
              />
            </div>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            <div>
              <label className='block text-sm font-medium text-gray-700 mb-1'>
                البريد الإلكتروني
              </label>
              <input
                required
                type='email'
                placeholder='البريد الإلكتروني'
                dir='ltr'
                className='w-full rounded-md border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none text-left'
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
              />
            </div>

            <div>
              <label className='block text-sm font-medium text-gray-700 mb-1'>
                كلمة المرور
              </label>
              <input
                type='password'
                placeholder='اختياري — ستُرسل تلقائياً'
                className='w-full rounded-md border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none'
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
              />
            </div>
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
            className='px-6 py-2.5 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:opacity-50'
          >
            {createMutation.isPending ? "جاري الإضافة..." : "حفظ العميل"}
          </button>
        </div>
      </form>
    </div>
  );
}
