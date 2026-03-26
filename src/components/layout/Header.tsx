"use client";

import { useProfileQuery } from "@/app/admin/hooks/useProfileQuery";
import { queryClient } from "@/app/layout";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Header() {
  const { data: user } = useProfileQuery();
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);

  const activeTenant = user?.tenantUsers?.find(
    (tu: any) => tu.tenant?.id === user?.tenantId,
  )?.tenant;

  const handleLogout = async () => {
    setLoggingOut(true);
    localStorage.removeItem("token");
    queryClient.clear();
    router.push("/signin");
  };

  return (
    <header
      className='min-h-16 px-8 flex items-center justify-between z-10'
      style={{
        background: "var(--surface-container-lowest)",
        boxShadow: "var(--shadow-sm)",
        fontFamily: "var(--font-body)",
      }}
    >
      {/* Tenant badge */}
      <div className='flex items-center gap-4'>
        {activeTenant && (
          <div
            className='flex items-center gap-2 px-4 py-1.5'
            style={{
              background: "var(--secondary-container)",
              color: "var(--on-secondary-container)",
              borderRadius: "var(--radius-md)",
              fontSize: "0.8125rem",
              fontWeight: 500,
            }}
          >
            <span style={{ opacity: 0.7 }}>⚖</span>
            <span>{activeTenant.name}</span>
          </div>
        )}
      </div>

      {/* User info + Logout */}
      <div className='flex items-center gap-4'>
        {/* Avatar + Name */}
        <div className='flex items-center gap-3'>
          <div
            className='flex items-center justify-center w-8 h-8 text-sm font-semibold'
            style={{
              background:
                "linear-gradient(135deg, var(--primary-dark) 0%, var(--primary) 100%)",
              color: "var(--on-primary)",
              borderRadius: "50%",
            }}
          >
            {user?.name?.[0]?.toUpperCase() || "م"}
          </div>
          <div
            style={{
              fontSize: "0.875rem",
              fontWeight: 500,
              color: "var(--primary)",
            }}
          >
            {user ? `${user.name} ${user.surname || ""}` : "جاري التحميل..."}
          </div>
        </div>

        {/* Divider */}
        <div
          style={{
            width: "1px",
            height: "20px",
            background: "rgba(0,0,0,0.1)",
          }}
        />

        {/* Logout button */}
        <button
          onClick={handleLogout}
          disabled={loggingOut}
          title='تسجيل الخروج'
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.4rem",
            padding: "0.4rem 0.75rem",
            borderRadius: "var(--radius-md, 8px)",
            border: "1px solid rgba(200, 50, 50, 0.25)",
            background: loggingOut
              ? "rgba(200, 50, 50, 0.08)"
              : "rgba(200, 50, 50, 0.05)",
            color: "#c23333",
            fontSize: "0.8125rem",
            fontWeight: 500,
            cursor: loggingOut ? "not-allowed" : "pointer",
            transition: "all 0.18s ease",
            fontFamily: "var(--font-body)",
            opacity: loggingOut ? 0.65 : 1,
          }}
          onMouseEnter={(e) => {
            if (!loggingOut) {
              (e.currentTarget as HTMLElement).style.background =
                "rgba(200, 50, 50, 0.12)";
              (e.currentTarget as HTMLElement).style.borderColor =
                "rgba(200, 50, 50, 0.45)";
            }
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.background =
              "rgba(200, 50, 50, 0.05)";
            (e.currentTarget as HTMLElement).style.borderColor =
              "rgba(200, 50, 50, 0.25)";
          }}
        >
          {/* Logout icon */}
          <svg
            width='14'
            height='14'
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            strokeWidth='2.2'
            strokeLinecap='round'
            strokeLinejoin='round'
          >
            <path d='M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4' />
            <polyline points='16 17 21 12 16 7' />
            <line x1='21' y1='12' x2='9' y2='12' />
          </svg>
          {loggingOut ? "جاري الخروج..." : "تسجيل الخروج"}
        </button>
      </div>
    </header>
  );
}
