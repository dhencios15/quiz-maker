import { QueryClient } from '@tanstack/react-query'

// How long (ms) fetched data is considered fresh before becoming stale.
// Stale queries are refetched in the background on the next mount/focus.
const STALE_TIME_MS = 60_000 // 1 minute

// How long (ms) unused/inactive cache entries are kept before being garbage
// collected. Keeping a reasonable window avoids thrashing the cache on quick
// back-navigations while still releasing memory over time.
const GC_TIME_MS = 5 * 60_000 // 5 minutes

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: STALE_TIME_MS,
      gcTime: GC_TIME_MS,
      // Avoid unexpected background refetches when the user switches tabs.
      // Enable per-query when real-time accuracy matters more than network cost.
      refetchOnWindowFocus: false,
      // Retry once on transient network failures before surfacing the error
      // to the UI. Set to false for queries where a fast failure is preferable.
      retry: 1,
    },
    mutations: {
      // Log mutation errors centrally during development.
      // Replace with a proper error-reporting service in production.
      onError: console.error,
    },
  },
})
