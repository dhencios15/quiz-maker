import { AppShell, Group, Title } from '@mantine/core'
import { Outlet, createRootRouteWithContext } from '@tanstack/react-router'
import type { RouterContext } from '../router'

// Using createRootRouteWithContext ensures the RouterContext type flows through
// the entire route tree. Child routes can access queryClient via
// Route.useRouteContext() without any additional prop-drilling.
export const Route = createRootRouteWithContext<RouterContext>()({
  component: RootComponent,
})

function RootComponent() {
  return (
    <AppShell header={{ height: 60 }} padding="md">
      <AppShell.Header px="md">
        <Group h="100%">
          <Title order={4}>Quiz Maker</Title>
        </Group>
      </AppShell.Header>
      <AppShell.Main>
        <Outlet />
      </AppShell.Main>
    </AppShell>
  )
}
