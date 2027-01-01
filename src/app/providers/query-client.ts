import { QueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
      gcTime: 5 * 60 * 1000,
      retry: (failureCount, error) => {
        if (
          !import.meta.env.PROD ||
          failureCount >= 1 ||
          !isAxiosError(error)
        ) {
          return false;
        }

        const status = error.response?.status;

        if (status !== undefined) {
          return status >= 500 && status < 600;
        }

        return (
          error.code === "ERR_NETWORK" ||
          error.code === "ECONNABORTED" ||
          error.code === "ETIMEDOUT"
        );
      },
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: false,
    },
  },
});
