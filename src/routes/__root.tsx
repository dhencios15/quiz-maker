import { Container } from '@mantine/core'
import { Outlet, createRootRouteWithContext } from '@tanstack/react-router'
import { Navbar } from '../components/navbar'
import type { RouterContext } from '../router'


export const Route = createRootRouteWithContext<RouterContext>()({
  component: RootComponent,
})

function RootComponent() {
  return (
    <>
    <Navbar/>
  <Container size={1600} py={48} px={32}>
  <Outlet/>
  </Container>
  </>
  )
}
