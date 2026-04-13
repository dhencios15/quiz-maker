import { Box, Group, Text } from '@mantine/core';
import { ClipboardPaste, MonitorX } from 'lucide-react';
import type { EventCounts } from '../../store/quiz-session.store';

type QuizEventSummaryProps = {
  events: EventCounts;
};

export const QuizEventSummary = ({ events }: QuizEventSummaryProps) => {
  const hasEvents = events.tabSwitches > 0 || events.pastes > 0;

  if (!hasEvents) {
    return null;
  }

  return (
    <Box
      style={{
        background: 'var(--surface-container-lowest)',
        borderRadius: 16,
        padding: '24px',
        boxShadow: '0 4px 12px -2px rgba(11, 25, 45, 0.04)',
      }}
    >
      <Text
        size="sm"
        fw={700}
        tt="uppercase"
        mb="md"
        style={{ letterSpacing: '0.08em' }}
        c="dimmed"
      >
        Session Activity
      </Text>
      <Group gap="xl">
        {events.tabSwitches > 0 && (
          <Group gap="xs">
            <MonitorX size={18} color="var(--mantine-color-orange-6)" />
            <Text size="sm">
              <Text span fw={700}>
                {events.tabSwitches}
              </Text>{' '}
              tab switch{events.tabSwitches !== 1 ? 'es' : ''}
            </Text>
          </Group>
        )}
        {events.pastes > 0 && (
          <Group gap="xs">
            <ClipboardPaste size={18} color="var(--mantine-color-orange-6)" />
            <Text size="sm">
              <Text span fw={700}>
                {events.pastes}
              </Text>{' '}
              paste event{events.pastes !== 1 ? 's' : ''}
            </Text>
          </Group>
        )}
      </Group>
    </Box>
  );
};
