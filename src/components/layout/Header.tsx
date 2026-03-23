"use client";

import { useProfileQuery } from "@/app/admin/hooks/useProfileQuery";

export default function Header() {
  const { data: user } = useProfileQuery();

  // Find active tenant from profile's tenantUsers list
  const activeTenant = user?.tenantUsers?.find(
    (tu: any) => tu.tenant?.id === user?.tenantId,
  )?.tenant;

  return (
    <header className='min-h-16 bg-white border-b border-gray-200 px-8 flex items-center justify-between shadow-sm z-10'>
      <div className='flex items-center gap-4'>
        {activeTenant && (
          <div className='bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-md text-sm font-medium'>
            مكتب: {activeTenant.name}
          </div>
        )}
      </div>

      <div className='flex items-center gap-3'>
        <div className='text-sm font-medium text-gray-700'>
          {user ? `${user.name} ${user.surname || ""}` : "جاري التحميل..."}
        </div>
        {/* <div className="h-8 w-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold shadow-sm">
          {user?.name?.[0]?.toUpperCase() || 'U'}
        </div> */}
      </div>
    </header>
  );
}
