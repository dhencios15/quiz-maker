import { Container } from '@mantine/core';
import {
  Outlet,
  createRootRouteWithContext,
  useRouterState,
} from '@tanstack/react-router';
import { Navbar } from '../components/navbar';
import type { RouterContext } from '../router';

const NAVBAR_HIDDEN_SEGMENTS = ['/session/', '/results/'];

export const Route = createRootRouteWithContext<RouterContext>()({
  component: RootComponent,
});

function RootComponent() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const hideNav = NAVBAR_HIDDEN_SEGMENTS.some((seg) => pathname.includes(seg));

  return (
    <>
      {!hideNav && <Navbar />}
      <Container size={1600} py={48} px={32}>
        <Outlet />
      </Container>
    </>
  );
}
