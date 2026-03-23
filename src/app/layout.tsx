"use client";
import { Metadata } from "next";
import "./globals.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// export const metadata: Metadata = {
//   title: "Maktaby",
//   description: "Saas sytem for lawyer office",
// };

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
      <body className={`flex w-full h-full`}>
        <QueryClientProvider client={queryClient}>
          <main className='w-full h-full'>{children}</main>
        </QueryClientProvider>
      </body>
    </html>
  );
}
