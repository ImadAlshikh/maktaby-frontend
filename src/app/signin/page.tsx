"use client";
import { useSigninMutation } from "@/app/(protected)/hooks/useSigninMutation";
import React, { useState } from "react";
import Link from "next/link";
import { PrimaryButton } from "@/components/buttons/PrimaryButton";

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
    <div
      className='w-full min-h-screen flex items-center justify-center p-4'
      style={{ background: "var(--surface)" }}
    >
      <div className='w-full max-w-md'>
        {/* Brand header */}
        <div className='text-center mb-10'>
          <div
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "3rem",
              color: "var(--primary)",
              lineHeight: 1,
              marginBottom: "0.75rem",
            }}
          >
            مكتبي
          </div>
          <p
            style={{
              color: "var(--)",
              fontSize: "0.875rem",
              letterSpacing: "0.04em",
            }}
          >
            نظام إدارة مكاتب المحاماة
          </p>
        </div>

        {/* Form Card */}
        <div className='bg-white border border-gray-100 rounded-xl shadow-sm p-8'>
          <h2
            style={{
              fontSize: "1.5rem",
              color: "var(--primary)",
              fontWeight: 700,
              margin: "0 0 0.375rem",
            }}
          >
            مرحباً بعودتك
          </h2>
          <p
            style={{
              color: "var(--primary)",
              fontSize: "0.875rem",
              marginBottom: "2rem",
            }}
          >
            سجّل الدخول للمتابعة إلى حسابك
          </p>

          <form onSubmit={handleSubmit} className='flex flex-col gap-4'>
            {/* Error Alert */}
            {error && (
              <div
                className='flex items-start gap-3 px-4 py-3'
                style={{
                  background: "var(--error-container)",
                  color: "var(--on-error-container)",
                  borderRadius: "var(--radius-md)",
                  fontSize: "0.875rem",
                }}
              >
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

            <div className='flex flex-col gap-1.5'>
              <label className='label'>البريد الإلكتروني</label>
              <input
                name='email'
                type='email'
                placeholder='your@email.com'
                required
                dir='ltr'
              />
            </div>

            <div className='flex flex-col gap-1.5'>
              <label className='label'>كلمة المرور</label>
              <input
                name='password'
                type='password'
                placeholder='••••••••'
                required
                dir='ltr'
              />
            </div>

            <PrimaryButton
              type='submit'
              isPending={signinMutation.isPending}
              text='تسجيل الدخول'
              pendingText='جاري التحميل...'
              className='w-full mt-2 px-6 py-2.5'
            />

            <p
              className='text-center pt-1'
              style={{
                fontSize: "0.875rem",
                color: "var(--primary-variant)",
              }}
            >
              ليس لديك حساب؟{" "}
              <Link
                href='/signup'
                style={{
                  color: "var(--secondary)",
                  fontWeight: 500,
                  textDecoration: "none",
                }}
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
