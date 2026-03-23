"use client";
import { useProfileQuery } from "@/app/admin/hooks/useProfileQuery";
import { useSelectTenantMutation } from "@/app/admin/hooks/useSelectTenantMutation";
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
      <div className='flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-indigo-50 to-blue-50 p-4'>
        <div className='w-full max-w-2xl'>
          {/* Header */}
          <div className='text-center mb-12'>
            <h1 className='text-4xl font-bold text-gray-900 mb-3'>
              اختر مكتب المحاماة
            </h1>
            <p className='text-gray-600 text-lg'>
              اختر المكتب الذي تريد العمل فيه
            </p>
          </div>

          {/* Tenants Grid */}
          <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            {profile.tenantUsers.map((tenantUser: any) => (
              <button
                key={tenantUser.tenant.id}
                onClick={() =>
                  selectTenantMutation.mutate(tenantUser.tenant.id)
                }
                disabled={selectTenantMutation.isPending}
                className='group relative bg-white p-6 rounded-xl border border-gray-200 hover:border-indigo-500 hover:shadow-lg hover:shadow-indigo-100 transition-all disabled:opacity-50 disabled:cursor-not-allowed text-right overflow-hidden'
              >
                {/* Background accent */}
                <div className='absolute top-0 right-0 w-24 h-24 bg-indigo-50 rounded-full -mr-12 -mt-12 group-hover:bg-indigo-100 transition-colors' />

                {/* Content */}
                <div className='relative z-10'>
                  <div className='flex items-center justify-between mb-2'>
                    <svg
                      className='w-8 h-8 text-indigo-600 group-hover:text-indigo-700'
                      fill='currentColor'
                      viewBox='0 0 20 20'
                    >
                      <path d='M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z' />
                    </svg>
                    <span className='text-indigo-500 text-2xl group-hover:translate-x-1 transition-transform'>
                      ←
                    </span>
                  </div>
                  <h3 className='text-xl font-semibold text-gray-900 group-hover:text-indigo-700 transition-colors'>
                    {tenantUser.tenant.name}
                  </h3>
                  <p className='text-sm text-gray-500 mt-2'>
                    {userRole === "ADMIN"
                      ? "مسؤول"
                      : userRole === "LAWYER"
                        ? "محامٍ"
                        : userRole === "ASSISTANT"
                          ? "مساعد"
                          : "عميل"}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {/* Loading indicator */}
          {selectTenantMutation.isPending && (
            <div className='mt-8 flex justify-center'>
              <div className='flex items-center gap-3'>
                <svg
                  className='animate-spin h-5 w-5 text-indigo-600'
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
                <span className='text-gray-600'>جاري التحديث...</span>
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
