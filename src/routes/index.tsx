import { Button, Paper, Stack, Text, Title } from '@mantine/core'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: IndexComponent,
})

function IndexComponent() {
  return (
    <Paper withBorder radius="md" p="xl">
      <Stack gap="sm">
        <Title order={2}>Welcome to Quiz Maker</Title>
        <Text c="dimmed">
          Mantine UI, TanStack Router, and TanStack Query are configured and
          ready for development.
        </Text>
        <Button variant="light">Create your first quiz</Button>
      </Stack>
    </Paper>
  )
}
