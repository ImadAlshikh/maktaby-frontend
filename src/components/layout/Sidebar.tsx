import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  type Section = {
    name: string;
    route: string;
    icon: string;
  };

  const sections: Section[] = [
    { name: "الرئيسية", route: "/dashboard", icon: "⊞" },
    { name: "المحامين", route: "/dashboard/lawyers", icon: "⚖" },
    { name: "المساعدين", route: "/dashboard/assistants", icon: "👤" },
    { name: "القضايا", route: "/dashboard/cases", icon: "📁" },
    { name: "العملاء", route: "/dashboard/clients", icon: "🤝" },
    { name: "القوالب", route: "/dashboard/templates", icon: "📧" },
    { name: "الأدوار والصلاحيات", route: "/dashboard/roles", icon: "🛡️" },
  ];

  return (
    <div
      className='h-screen w-64 flex flex-col shrink-0'
      style={{ background: "var(--primary)" }}
    >
      {/* Logo */}
      <div className='px-7 py-7'>
        <span
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "2rem",
            color: "var(--secondary)",
            letterSpacing: "-0.01em",
            lineHeight: 1,
          }}
        >
          مكتبي
        </span>
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "0.6875rem",
            color: "var(--on-primary-container)",
            marginTop: "0.25rem",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
          }}
        >
          Legal Management
        </p>
      </div>

      {/* Divider line */}
      <div
        style={{
          height: "1px",
          background: "rgba(200,214,245,0.12)",
          margin: "0 1.5rem",
        }}
      />

      {/* Navigation */}
      <nav className='flex flex-col px-4 gap-1 mt-6 flex-1'>
        {sections.map((section) => {
          const isActive =
            pathname === section.route ||
            (pathname?.startsWith(section.route) &&
              section.route !== "/dashboard");

          return (
            <Link
              key={section.name}
              href={section.route}
              className='relative flex items-center gap-3 px-4 py-3 transition-all duration-200'
              style={{
                borderRadius: "var(--radius-lg)",
                color: isActive
                  ? "var(--secondary)"
                  : "var(--on-primary-container)",
                fontWeight: isActive ? 600 : 400,
                fontSize: "0.9375rem",
                background: isActive ? "rgba(197,160,89,0.1)" : "transparent",
                fontFamily: "var(--font-body)",
              }}
            >
              {/* Gold accent bar (RTL: right edge) */}
              {isActive && (
                <span
                  className='absolute right-0 top-2 bottom-2'
                  style={{
                    width: "3px",
                    background: "var(--secondary)",
                    borderRadius: "999px 0 0 999px",
                  }}
                />
              )}
              <span style={{ opacity: 0.7, fontSize: "1rem" }}>
                {section.icon}
              </span>
              {section.name}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div
        className='px-6 py-5'
        style={{
          borderTop: "1px solid rgba(200,214,245,0.1)",
          fontSize: "0.6875rem",
          color: "var(--on-primary-container)",
          opacity: 0.5,
          fontFamily: "var(--font-body)",
        }}
      >
        Maktaby © 2026
      </div>
    </div>
  );
}
