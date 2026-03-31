"use client";
import { useProfileQuery } from "@/app/admin/hooks/useProfileQuery";
import { useSelectTenantMutation } from "@/app/admin/hooks/useSelectTenantMutation";
import { useAxiosInterceptors } from "@/app/admin/hooks/useAxiosInterceptors";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function ProtectedLayout({
  children,
  requiredRole,
}: Readonly<{
  children: React.ReactNode;
  requiredRole?: string;
}>) {
  const router = useRouter();
  const { data: profile, isLoading, error } = useProfileQuery();
  const selectTenantMutation = useSelectTenantMutation();
  const userRole = profile?.tenantUsers[0].tenantRoles[0].role.name;
  const tenantId = profile?.tenantId;
  console.log(userRole);
  // Wire Axios error handling to React context (toast + router)
  useAxiosInterceptors();

  useEffect(() => {
    // If not loading and there's an error or no profile, redirect to signin
    if (!isLoading && (error || !profile)) {
      router.push("/signin");
    }

    if (
      requiredRole &&
      requiredRole.toLocaleLowerCase() !== userRole.toLocaleLowerCase()
    ) {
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
        className='w-full min-h-screen flex items-center justify-center p-4'
        style={{ background: "var(--surface)" }}
      >
        <div className='w-full max-w-2xl'>
          {/* Header */}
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
            <h1
              style={{
                fontSize: "1.25rem",
                color: "var(--primary)",
                fontWeight: 600,
                marginBottom: "0.375rem",
              }}
            >
              اختر مكتب المحاماة
            </h1>
            <p
              style={{
                color: "var(--primary-variant)",
                fontSize: "0.875rem",
              }}
            >
              اختر المكتب الذي تريد العمل فيه
            </p>
          </div>

          {/* Tenants Grid */}
          <div className='bg-white border border-gray-100 rounded-xl shadow-sm overflow-hidden'>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-0 divide-y md:divide-y-0 md:divide-x divide-gray-100'>
              {profile.tenantUsers.map((tenantUser: any) => (
                <button
                  key={tenantUser.tenant.id}
                  onClick={() =>
                    selectTenantMutation.mutate(tenantUser.tenant.id)
                  }
                  disabled={selectTenantMutation.isPending}
                  className='text-right p-6 hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex flex-col gap-2'
                >
                  <div className='flex items-start justify-between mb-2'>
                    <span style={{ fontSize: "1.5rem" }}>⚖</span>
                    <span
                      style={{
                        color: "var(--secondary)",
                        fontSize: "1rem",
                        transition: "transform 0.2s",
                      }}
                    >
                      ←
                    </span>
                  </div>
                  <h3
                    style={{
                      fontSize: "1.125rem",
                      color: "var(--primary)",
                      fontWeight: 600,
                    }}
                  >
                    {tenantUser.tenant.name}
                  </h3>
                  <p
                    style={{
                      fontSize: "0.75rem",
                      color: "var(--primary-variant)",
                    }}
                  >
                    {userRole === "ADMIN"
                      ? "مسؤول النظام"
                      : userRole === "LAWYER"
                        ? "محامٍ"
                        : userRole === "ASSISTANT"
                          ? "محام مساعد"
                          : "غير معروف"}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Loading state */}
          {selectTenantMutation.isPending && (
            <div className='mt-8 flex justify-center'>
              <div
                className='flex items-center gap-3'
                style={{ color: "var(--primary)" }}
              >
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
                <span style={{ fontSize: "0.875rem" }}>
                  جاري اختيار المكتب...
                </span>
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
