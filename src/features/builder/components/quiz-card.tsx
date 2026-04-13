import type { Quiz } from '@/types/quiz';
import { formatDate } from '@/utils/date-format';
import { toMinute } from '@/utils/time-convert';
import { Badge, Divider, Group, Paper, Text } from '@mantine/core';
import { Link } from '@tanstack/react-router';

type QuizCardProps = {
  quiz: Quiz;
};

export const QuizCard = ({ quiz }: QuizCardProps) => {
  return (
    <Link
      to="/builder/$quizId"
      params={{ quizId: String(quiz.id) }}
      style={{ textDecorationLine: 'none' }}
    >
      <Paper
        p="lg"
        radius="md"
        shadow="xs"
        withBorder
        className="quiz-card"
        style={{
          display: 'block',
          textDecoration: 'none',
          cursor: 'pointer',
          backgroundColor: 'var(--mantine-color-default)',
          borderWidth: 1,
        }}
      >
        <Group justify="space-between" align="flex-start">
          <div>
            <Text fw={700} c="var(--mantine-color-text)" size="sm">
              {quiz.title}
            </Text>
            <Text c="dimmed" size="xs" mt={4} lineClamp={1}>
              {quiz.description}
            </Text>
          </div>
          <Badge
            variant="light"
            color={quiz.isPublished ? 'green' : 'gray'}
            size="sm"
          >
            {quiz.isPublished ? 'Published' : 'Draft'}
          </Badge>
        </Group>

        <Divider my="md" />

        <Group justify="space-between" align="center">
          {quiz.timeLimitSeconds && (
            <Text c="dimmed" size="xs">
              {toMinute(quiz.timeLimitSeconds)} min limit
            </Text>
          )}
          <Text size="xs" c="dimmed">
            Created: {formatDate(quiz.createdAt)}
          </Text>
        </Group>
      </Paper>
    </Link>
  );
};
