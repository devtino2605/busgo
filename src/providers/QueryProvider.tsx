"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { useState } from "react";

export default function QueryProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            // Với React Query 5, bạn có thể điều chỉnh các settings này
            staleTime: 60 * 1000, // Data được coi là fresh trong 1 phút
            gcTime: 5 * 60 * 1000, // Garbage collection sau 5 phút (gcTime thay cho cacheTime)
            retry: 1, // Retry 1 lần nếu request thất bại
            refetchOnWindowFocus: false, // Không refetch khi focus window
          },
          mutations: {
            retry: 1,
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      {/* React Query Devtools - chỉ hiển thị trong development */}
      {process.env.NODE_ENV === "development" && (
        <ReactQueryDevtools initialIsOpen={false} />
      )}
    </QueryClientProvider>
  );
}
