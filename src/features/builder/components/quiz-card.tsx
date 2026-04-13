import type { Quiz } from '@/types/quiz';
import { formatDate } from '@/utils/date-format';
import { toMinute } from '@/utils/time-convert';
import { Badge, Box, Divider, Group, Paper, Text } from '@mantine/core';
import { Link } from '@tanstack/react-router';

type QuizCardProps = {
  quiz: Quiz;
};

export const QuizCard = ({ quiz }: QuizCardProps) => {
  return (
    <Link
      to="/builder/$quizId"
      params={{ quizId: String(quiz.id) }}
      style={{ textDecoration: 'none', display: 'block', height: '100%' }}
    >
      <Paper
        p="lg"
        radius="md"
        shadow="xs"
        withBorder
        className="quiz-card"
        h="100%"
        style={{
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: 'var(--mantine-color-default)',
          borderWidth: 1,
        }}
      >
        <Group justify="space-between" align="flex-start" wrap="nowrap">
          <Box style={{ flex: 1, minWidth: 0 }}>
            <Text fw={700} c="var(--mantine-color-text)" size="sm" truncate>
              {quiz.title}
            </Text>
            <Text c="dimmed" size="xs" mt={4} lineClamp={2}>
              {quiz.description}
            </Text>
          </Box>
          <Badge
            variant="light"
            color={quiz.isPublished ? 'green' : 'gray'}
            size="sm"
            style={{ flexShrink: 0 }}
          >
            {quiz.isPublished ? 'Published' : 'Draft'}
          </Badge>
        </Group>

        <Box mt="auto">
          <Divider my="md" />

          <Group justify="space-between" align="center">
            {quiz.timeLimitSeconds && quiz.timeLimitSeconds > 0 ? (
              <Text c="dimmed" size="xs">
                {toMinute(quiz.timeLimitSeconds)} min limit
              </Text>
            ) : <div />}
            <Text size="xs" c="dimmed">
              Created: {formatDate(quiz.createdAt)}
            </Text>
          </Group>
        </Box>
      </Paper>
    </Link>
  );
};
