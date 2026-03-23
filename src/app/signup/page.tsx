"use client";
import { useState } from "react";
import Link from "next/link";
import { useCreateTenantMutation } from "@/app/admin/hooks/useCreateTenantMutation";

export default function Signup() {
  const createTenant = useCreateTenantMutation();
  const [formData, setFormData] = useState({
    // Tenant info
    tenantName: "",
    // User info
    name: "",
    surname: "",
    email: "",
    phone: "",
    identityNo: "",
    password: "",
    passwordConfirm: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    // Validation
    if (formData.password !== formData.passwordConfirm) {
      setError("كلمات المرور غير متطابقة");
      return;
    }

    if (formData.password.length < 6) {
      setError("كلمة المرور يجب أن تكون 6 أحرف على الأقل");
      return;
    }

    try {
      await createTenant.mutateAsync({
        tenant: { name: formData.tenantName },
        user: {
          name: formData.name,
          surname: formData.surname,
          email: formData.email,
          phone: formData.phone,
          identityNo: formData.identityNo,
          password: formData.password,
        },
      });
    } catch (err: any) {
      setError(
        err?.userMessage ||
          err?.response?.data?.message ||
          "حدث خطأ أثناء إنشاء المكتب",
      );
    }
  };

  return (
    <div className='w-full min-h-screen bg-gradient-to-br from-indigo-50 to-blue-50 flex items-center justify-center p-4'>
      <div className='w-full max-w-2xl'>
        {/* Header */}
        <div className='text-center mb-8'>
          <h1 className='text-4xl font-bold text-gray-900 mb-2'>مرحباً بك</h1>
          <p className='text-gray-600'>إنشاء مكتب محاماة جديد والبدء الآن</p>
        </div>

        {/* Form Card */}
        <div className='bg-white rounded-2xl shadow-lg p-8'>
          <form onSubmit={handleSubmit} className='space-y-6'>
            {/* Error Alert */}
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

            {/* Tenant Section */}
            <div>
              <h2 className='text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2'>
                <svg
                  className='w-5 h-5 text-indigo-600'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5.581m0 0H9m5.581 0a2 2 0 100-4 2 2 0 000 4zM9 7h1.05A7.002 7.002 0 009 13'
                  />
                </svg>
                معلومات المكتب
              </h2>

              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>
                  اسم المكتب
                </label>
                <input
                  required
                  name='tenantName'
                  type='text'
                  value={formData.tenantName}
                  onChange={handleChange}
                  className='block w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500'
                  placeholder='مثال: مكتب المحاماة الخاص بك'
                />
              </div>
            </div>

            <hr className='my-6' />

            {/* User Section */}
            <div>
              <h2 className='text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2'>
                <svg
                  className='w-5 h-5 text-indigo-600'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z'
                  />
                </svg>
                بيانات المالك
              </h2>

              <div className='grid grid-cols-2 gap-4'>
                <div>
                  <label className='block text-sm font-medium text-gray-700 mb-2'>
                    الاسم الأول
                  </label>
                  <input
                    required
                    name='name'
                    type='text'
                    value={formData.name}
                    onChange={handleChange}
                    className='block w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500'
                    placeholder='أحمد'
                  />
                </div>
                <div>
                  <label className='block text-sm font-medium text-gray-700 mb-2'>
                    اسم العائلة
                  </label>
                  <input
                    required
                    name='surname'
                    type='text'
                    value={formData.surname}
                    onChange={handleChange}
                    className='block w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500'
                    placeholder='الأحمد'
                  />
                </div>
              </div>

              <div className='mt-4'>
                <label className='block text-sm font-medium text-gray-700 mb-2'>
                  البريد الإلكتروني
                </label>
                <input
                  required
                  name='email'
                  type='email'
                  value={formData.email}
                  onChange={handleChange}
                  className='block w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500'
                  placeholder='your@email.com'
                />
              </div>

              <div className='grid grid-cols-2 gap-4 mt-4'>
                <div>
                  <label className='block text-sm font-medium text-gray-700 mb-2'>
                    رقم الهاتف
                  </label>
                  <input
                    required
                    name='phone'
                    type='tel'
                    value={formData.phone}
                    onChange={handleChange}
                    className='block w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 ltr'
                    placeholder='+966501234567'
                  />
                </div>
                <div>
                  <label className='block text-sm font-medium text-gray-700 mb-2'>
                    رقم الهوية
                  </label>
                  <input
                    required
                    name='identityNo'
                    type='text'
                    value={formData.identityNo}
                    onChange={handleChange}
                    className='block w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 ltr'
                    placeholder='1234567890'
                  />
                </div>
              </div>

              <div className='grid grid-cols-2 gap-4 mt-4'>
                <div>
                  <label className='block text-sm font-medium text-gray-700 mb-2'>
                    كلمة المرور
                  </label>
                  <input
                    required
                    name='password'
                    type='password'
                    value={formData.password}
                    onChange={handleChange}
                    className='block w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500'
                    placeholder='••••••••'
                  />
                </div>
                <div>
                  <label className='block text-sm font-medium text-gray-700 mb-2'>
                    تأكيد كلمة المرور
                  </label>
                  <input
                    required
                    name='passwordConfirm'
                    type='password'
                    value={formData.passwordConfirm}
                    onChange={handleChange}
                    className='block w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500'
                    placeholder='••••••••'
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type='submit'
              disabled={createTenant.isPending}
              className='w-full bg-indigo-600 text-white font-semibold py-3 px-4 rounded-lg hover:bg-indigo-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed mt-8 flex items-center justify-center gap-2'
            >
              {createTenant.isPending && (
                <svg
                  className='animate-spin h-5 w-5'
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
              {createTenant.isPending ? "جاري الإنشاء..." : "إنشاء المكتب"}
            </button>

            {/* Login Link */}
            <p className='text-center text-sm text-gray-600 mt-6'>
              هل لديك حساب بالفعل؟{" "}
              <Link
                href='/signin'
                className='font-medium text-indigo-600 hover:text-indigo-700'
              >
                تسجيل الدخول
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
