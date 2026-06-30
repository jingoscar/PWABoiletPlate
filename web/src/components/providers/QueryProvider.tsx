'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState } from 'react';

/**
 * TanStack Query provider — wraps the app shell in app/layout.tsx.
 * Creates a new QueryClient per render to avoid shared state between requests
 * (important for SSR correctness).
 */
export function QueryProvider({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            // Keep data fresh for 60s before re-fetching in background
            staleTime: 60 * 1000,
            // Retry once on failure (avoids hammering API on hard errors)
            retry: 1,
          },
        },
      }),
  );

  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
}
