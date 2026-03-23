import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  type Section = {
    name: string;
    route: string;
  };
  const sections: Section[] = [
    {
      name: "الرئيسية",
      route: "/admin/dashboard",
    },

    {
      name: "المحامين",
      route: "/admin/dashboard/lawyers",
    },
    {
      name: "المساعدين",
      route: "/admin/dashboard/assistants",
    },
    {
      name: "القضايا",
      route: "/admin/dashboard/cases",
    },
    {
      name: "العملاء",
      route: "/admin/dashboard/clients",
    },
  ];

  return (
    <div className='h-screen bg-white border-l border-gray-200 w-64 flex flex-col'>
      <div className='p-6'>
        <h2 className='text-indigo-600 font-bold text-3xl tracking-tight'>
          مكتبي
        </h2>
      </div>
      <div className='flex flex-col px-3 gap-1'>
        {sections.map((section) => {
          const isActive =
            pathname === section.route ||
            (pathname?.startsWith(section.route) &&
              section.route !== "/admin/dashboard");

          return (
            <Link
              key={section.name}
              href={section.route}
              className={`px-4 py-3 rounded-xl transition-all font-medium text-sm flex items-center ${
                isActive
                  ? "bg-indigo-50 text-indigo-700 font-semibold shadow-sm"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              {section.name}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
