"use client";
import { useState } from "react";
import Link from "next/link";
import { useCreateTenantMutation } from "@/app/admin/hooks/useCreateTenantMutation";

export default function Signup() {
  const createTenant = useCreateTenantMutation();

  const [formData, setFormData] = useState({
    tenantName: "",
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
    <div
      className='w-full min-h-screen flex items-center justify-center p-4'
      style={{
        background:
          "linear-gradient(150deg, var(--primary-dark) 0%, var(--primary) 60%, #243d6e 100%)",
        fontFamily: "var(--font-body)",
      }}
    >
      <div className='w-full max-w-2xl'>
        {/* Header */}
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
            إنشاء مكتب محاماة جديد
          </p>
        </div>

        {/* Card */}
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
            إنشاء حساب جديد
          </h2>

          <p
            style={{
              color: "var(--on-surface-variant)",
              fontSize: "0.875rem",
              marginBottom: "2rem",
            }}
          >
            ابدأ باستخدام النظام خلال دقائق
          </p>

          <form onSubmit={handleSubmit} className='flex flex-col gap-4'>
            {/* Error */}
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
                <span>{error}</span>
              </div>
            )}

            {/* Tenant */}
            <div className='flex flex-col gap-1.5'>
              <label className='label'>اسم المكتب</label>
              <input
                name='tenantName'
                value={formData.tenantName}
                onChange={handleChange}
                required
                placeholder='مثال: مكتبك'
              />
            </div>

            {/* Name */}
            <div className='grid grid-cols-2 gap-4'>
              <div className='flex flex-col gap-1.5'>
                <label className='label'>الاسم</label>
                <input
                  name='name'
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className='flex flex-col gap-1.5'>
                <label className='label'>الكنية</label>
                <input
                  name='surname'
                  value={formData.surname}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div className='flex flex-col gap-1.5'>
              <label className='label'>البريد الإلكتروني</label>
              <input
                name='email'
                type='email'
                value={formData.email}
                onChange={handleChange}
                required
                dir='ltr'
              />
            </div>

            {/* Phone + ID */}
            <div className='grid grid-cols-2 gap-4'>
              <div className='flex flex-col gap-1.5'>
                <label className='label'>رقم الهاتف</label>
                <input
                  name='phone'
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  dir='ltr'
                />
              </div>

              <div className='flex flex-col gap-1.5'>
                <label className='label'>رقم الهوية</label>
                <input
                  name='identityNo'
                  value={formData.identityNo}
                  onChange={handleChange}
                  required
                  dir='ltr'
                />
              </div>
            </div>

            {/* Password */}
            <div className='grid grid-cols-2 gap-4'>
              <div className='flex flex-col gap-1.5'>
                <label className='label'>كلمة المرور</label>
                <input
                  name='password'
                  type='password'
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className='flex flex-col gap-1.5'>
                <label className='label'>تأكيد كلمة المرور</label>
                <input
                  name='passwordConfirm'
                  type='password'
                  value={formData.passwordConfirm}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Submit */}
            <button
              type='submit'
              disabled={createTenant.isPending}
              className='btn-seal w-full mt-2'
            >
              {createTenant.isPending ? "جاري الإنشاء..." : "إنشاء المكتب"}
            </button>

            <p
              className='text-center pt-1'
              style={{
                fontSize: "0.875rem",
                color: "var(--on-surface-variant)",
              }}
            >
              لديك حساب بالفعل؟{" "}
              <Link href='/signin' style={{ color: "var(--secondary)" }}>
                تسجيل الدخول
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
