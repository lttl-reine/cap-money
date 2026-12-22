import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: 5 * 60_000,
            gcTime: 30 * 60_000,
            refetchOnWindowFocus: false,
            retry: (count, error) => count < 1 && 'code' in error &&
                ['unavailable', 'deadline-exceeded', 'aborted'].includes(String(error.code)),
        },
        mutations: { retry: false },
    },
});
