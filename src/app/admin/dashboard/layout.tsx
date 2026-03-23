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
      <div className='w-full h-full flex'>
        <Sidebar />
        <div className='flex flex-col w-full h-full'>
          <Header />
          <main className='h-full p-4'>{children}</main>
        </div>
      </div>
    </ProtectedLayout>
  );
}
