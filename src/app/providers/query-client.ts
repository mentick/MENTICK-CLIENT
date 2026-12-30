import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
      gcTime: 5 * 60 * 1000,
      retry: import.meta.env.PROD ? 1 : false,
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: false,
    },
  },
});
