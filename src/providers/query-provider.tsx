
'use client'; // این کامپوننت حتماً باید Client Component باشه

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { useState } from 'react';

export function QueryProvider({ children }: { children: React.ReactNode }) {
  /**
   * QueryClient رو داخل useState میسازیم تا
   * در هر بار رندر مجدد یه instance جدید نسازه
   */
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000,      // داده بعد از ۱ دقیقه "کهنه" میشه
            gcTime: 5 * 60 * 1000,     // بعد از ۵ دقیقه از cache حذف میشه
            retry: 1,                   // در صورت خطا یه‌بار دوباره امتحان میکنه
            refetchOnWindowFocus: false, // با برگشت به تب، داده refresh نمیشه
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      {/* DevTools فقط در Development نشون داده میشه */}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}