"use client";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import ProtectedLayout from "@/components/layout/ProtectedLayout";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ProtectedLayout>
      <div className='w-full h-screen flex overflow-hidden'>
        <Sidebar />
        <div className='flex flex-col flex-1 min-w-0'>
          <Header />
          <main className='flex-1 overflow-y-auto p-8'>
            {children}
          </main>
        </div>
      </div>
    </ProtectedLayout>
  );
}
