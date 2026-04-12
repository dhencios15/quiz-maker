import { ErrorComponent, createRouter } from '@tanstack/react-router'
import type { QueryClient } from '@tanstack/react-query'
import { queryClient } from './lib/query-client'
import { routeTree } from './routeTree.gen'

// Shared context type injected into every route via createRootRouteWithContext.
// Extend this interface as the app grows (e.g. add auth session, feature flags).
export type RouterContext = {
  queryClient: QueryClient
}

export const router = createRouter({
  routeTree,

  // Provide the initial context value. The queryClient singleton is passed so
  // route loaders can prefetch or invalidate queries without prop-drilling.
  context: {
    queryClient,
  },

  // Preload route data on link hover/focus for a snappier navigation experience.
  defaultPreload: 'intent',

  // Restore the scroll position when navigating back to a previously visited route.
  scrollRestoration: true,

  // Wait 200ms before showing the pending component to avoid flicker on fast loads.
  defaultPendingMs: 200,

  // Delegate error rendering to TanStack Router's built-in component.
  // Replace with a custom branded error boundary when the design system is ready.
  defaultErrorComponent: ({ error }) => <ErrorComponent error={error} />,
})

// Register the router instance globally so all TanStack Router hooks and
// utilities (useNavigate, useParams, Link, etc.) are fully type-safe.
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
