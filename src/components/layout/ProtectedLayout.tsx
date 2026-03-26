"use client";
import { useProfileQuery } from "@/app/admin/hooks/useProfileQuery";
import { useSelectTenantMutation } from "@/app/admin/hooks/useSelectTenantMutation";
import { useAxiosInterceptors } from "@/app/admin/hooks/useAxiosInterceptors";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function ProtectedLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const router = useRouter();
  const { data: profile, isLoading, error } = useProfileQuery();
  const selectTenantMutation = useSelectTenantMutation();
  const userRole = profile?.tenantUsers[0].tenantRoles[0].role.name;
  const tenantId = profile?.tenantId;

  // Wire Axios error handling to React context (toast + router)
  useAxiosInterceptors();

  useEffect(() => {
    // If not loading and there's an error or no profile, redirect to signin
    if (!isLoading && (error || !profile)) {
      router.push("/signin");
    }
  }, [isLoading, error, profile, router]);

  // Show loading state while checking authentication
  if (isLoading) {
    return (
      <div className='w-full h-full flex items-center justify-center'>
        <p>جاري التحميل...</p>
      </div>
    );
  }

  // Tenant selection view (if user belongs to tenants but hasn't selected one)
  if (!tenantId && profile.tenantUsers?.length > 0) {
    return (
      <div
        className='flex flex-col items-center justify-center min-h-screen p-8'
        style={{
          background: "linear-gradient(150deg, var(--primary-dark) 0%, var(--primary) 60%, #243d6e 100%)",
          fontFamily: "var(--font-body)",
        }}
      >
        <div className='w-full max-w-2xl'>
          {/* Logo + Header */}
          <div className='text-center mb-12'>
            <div
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "3rem",
                color: "var(--secondary)",
                lineHeight: 1,
                marginBottom: "0.5rem",
              }}
            >
              مكتبي
            </div>
            <h1
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.5rem",
                color: "var(--on-primary-container)",
                fontWeight: 400,
                marginBottom: "0.5rem",
              }}
            >
              اختر مكتب المحاماة
            </h1>
            <p style={{ color: "var(--on-primary-container)", opacity: 0.6, fontSize: "0.9375rem" }}>
              اختر المكتب الذي تريد العمل فيه
            </p>
          </div>

          {/* Tenants Grid */}
          <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            {profile.tenantUsers.map((tenantUser: any) => (
              <button
                key={tenantUser.tenant.id}
                onClick={() => selectTenantMutation.mutate(tenantUser.tenant.id)}
                disabled={selectTenantMutation.isPending}
                className='group text-right overflow-hidden transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed'
                style={{
                  background: "rgba(255,255,255,0.07)",
                  backdropFilter: "blur(20px)",
                  WebkitBackdropFilter: "blur(20px)",
                  borderRadius: "var(--radius-xl)",
                  border: "1px solid rgba(197,160,89,0.2)",
                  padding: "1.5rem",
                  boxShadow: "var(--shadow-md)",
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(197,160,89,0.55)";
                  (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.11)";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(197,160,89,0.2)";
                  (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.07)";
                }}
              >
                <div className='flex items-start justify-between mb-4'>
                  <span style={{ fontSize: "1.75rem" }}>⚖</span>
                  <span
                    style={{
                      color: "var(--secondary)",
                      fontSize: "1.25rem",
                      transition: "transform 0.2s",
                    }}
                  >
                    ←
                  </span>
                </div>
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.25rem",
                    color: "var(--on-primary)",
                    fontWeight: 700,
                    marginBottom: "0.375rem",
                  }}
                >
                  {tenantUser.tenant.name}
                </h3>
                <p
                  style={{
                    fontSize: "0.8125rem",
                    color: "var(--secondary-container)",
                    opacity: 0.8,
                  }}
                >
                  {userRole === "ADMIN"
                    ? "مسؤول النظام"
                    : userRole === "LAWYER"
                      ? "محامٍ"
                      : userRole === "ASSISTANT"
                        ? "مساعد قانوني"
                        : "عميل"}
                </p>
              </button>
            ))}
          </div>

          {/* Loading state */}
          {selectTenantMutation.isPending && (
            <div className='mt-8 flex justify-center'>
              <div className='flex items-center gap-3' style={{ color: "var(--secondary)" }}>
                <svg className='animate-spin h-5 w-5' fill='none' viewBox='0 0 24 24'>
                  <circle className='opacity-25' cx='12' cy='12' r='10' stroke='currentColor' strokeWidth='4' />
                  <path className='opacity-75' fill='currentColor'
                    d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'
                  />
                </svg>
                <span style={{ fontSize: "0.875rem" }}>جاري اختيار المكتب...</span>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // If no profile or error, don't render the dashboard
  if (error || !profile) {
    return null;
  }

  return children;
}
