"use client";
import { useSigninMutation } from "@/app/admin/hooks/useSigninMutation";
import React, { useState } from "react";
import Link from "next/link";

export default function Signin() {
  const signinMutation = useSigninMutation();
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    const formData = new FormData(e.currentTarget);

    const email = formData.get("email")?.toString();
    const password = formData.get("password")?.toString();

    if (!email || !password) return;

    signinMutation.mutate(
      { email, password },
      {
        onError: (err: any) => {
          setError(
            err?.userMessage ||
              err?.response?.data?.message ||
              "خطأ في تسجيل الدخول",
          );
        },
      },
    );
  };

  return (
    <div className='w-full min-h-screen bg-gradient-to-br from-indigo-50 to-blue-50 flex items-center justify-center p-4'>
      <div className='w-full max-w-md'>
        {/* Header */}
        <div className='text-center mb-8'>
          <h1 className='text-3xl font-bold text-gray-900 mb-2'>
            مرحباً بعودتك
          </h1>
          <p className='text-gray-600'>تسجيل الدخول إلى حسابك</p>
        </div>

        {/* Form Card */}
        <div className='bg-white rounded-2xl shadow-lg p-8'>
          <form onSubmit={handleSubmit} className='space-y-5'>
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

            <div>
              <label className='block text-sm font-medium text-gray-700 mb-2'>
                البريد الإلكتروني
              </label>
              <input
                name='email'
                type='email'
                placeholder='your@email.com'
                required
                className='block w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500'
              />
            </div>

            <div>
              <label className='block text-sm font-medium text-gray-700 mb-2'>
                كلمة المرور
              </label>
              <input
                name='password'
                type='password'
                placeholder='••••••••'
                required
                className='block w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500'
              />
            </div>

            <button
              type='submit'
              disabled={signinMutation.isPending}
              className='w-full bg-indigo-600 text-white font-semibold py-2 rounded-lg hover:bg-indigo-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed mt-6'
            >
              {signinMutation.isPending ? "جاري التحميل..." : "تسجيل الدخول"}
            </button>

            {/* Signup Link */}
            <p className='text-center text-sm text-gray-600 pt-4'>
              ليس لديك حساب؟{" "}
              <Link
                href='/signup'
                className='font-medium text-indigo-600 hover:text-indigo-700'
              >
                إنشاء مكتب جديد
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
