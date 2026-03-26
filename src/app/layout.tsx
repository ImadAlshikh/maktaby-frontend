"use client";
import "./globals.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ToastProvider } from "@/components/common/Toast";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1 * 60 * 1000,
      gcTime: 5 * 60 * 1000,
      retry: false,
    },
  },
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='ar' dir='rtl'>
      <head>
        <meta charSet='utf-8' />
        <meta name='viewport' content='width=device-width, initial-scale=1' />
        <title>مكتبي — نظام إدارة مكاتب المحاماة</title>
        <meta name='description' content='نظام ذكي لإدارة قضايا ومكاتب المحاماة' />
      </head>
      <body className={`flex w-full h-full`}>
        <QueryClientProvider client={queryClient}>
          <ToastProvider>
            <main className='w-full h-full'>{children}</main>
          </ToastProvider>
        </QueryClientProvider>
      </body>
    </html>
  );
}
