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
    <div
      className='w-full min-h-screen flex items-center justify-center p-4'
      style={{
        background: "linear-gradient(150deg, var(--primary-dark) 0%, var(--primary) 60%, #243d6e 100%)",
        fontFamily: "var(--font-body)",
      }}
    >
      <div className='w-full max-w-md'>
        {/* Brand header */}
        <div className='text-center mb-10'>
          <div
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "3.5rem",
              color: "var(--secondary)",
              lineHeight: 1,
              marginBottom: "0.75rem",
            }}
          >
            مكتبي
          </div>
          <p
            style={{
              color: "var(--on-primary-container)",
              opacity: 0.65,
              fontSize: "0.9375rem",
              letterSpacing: "0.04em",
            }}
          >
            نظام إدارة مكاتب المحاماة
          </p>
        </div>

        {/* Glassmorphism Form Card */}
        <div className='glass-panel' style={{ padding: "2.5rem" }}>
          <h2
            style={{
              fontFamily: "var(--font-display)",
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
              color: "var(--on-surface-variant)",
              fontSize: "0.875rem",
              marginBottom: "2rem",
            }}
          >
            سجّل الدخول للمتابعة إلى حسابك
          </p>

          <form onSubmit={handleSubmit} className='flex flex-col gap-5'>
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
                <svg className='w-5 h-5 shrink-0 mt-0.5' fill='currentColor' viewBox='0 0 20 20'>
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
              <label
                style={{
                  fontSize: "0.8125rem",
                  fontWeight: 500,
                  color: "var(--primary)",
                }}
              >
                البريد الإلكتروني
              </label>
              <input
                name='email'
                type='email'
                placeholder='your@email.com'
                required
                dir='ltr'
              />
            </div>

            <div className='flex flex-col gap-1.5'>
              <label
                style={{
                  fontSize: "0.8125rem",
                  fontWeight: 500,
                  color: "var(--primary)",
                }}
              >
                كلمة المرور
              </label>
              <input
                name='password'
                type='password'
                placeholder='••••••••'
                required
                dir='ltr'
              />
            </div>

            <button
              type='submit'
              disabled={signinMutation.isPending}
              className='btn-seal w-full mt-2'
              style={{ padding: "0.875rem 1.25rem", fontSize: "1rem" }}
            >
              {signinMutation.isPending ? "جاري التحميل..." : "تسجيل الدخول"}
            </button>

            <p
              className='text-center pt-1'
              style={{ fontSize: "0.875rem", color: "var(--on-surface-variant)" }}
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
