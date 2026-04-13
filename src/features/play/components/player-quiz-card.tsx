import type { Quiz } from '@/types/quiz';
import { formatDate } from '@/utils/date-format';
import { toMinute } from '@/utils/time-convert';
import {
  Badge,
  Button,
  Card,
  Group,
  Text,
  type CSSProperties,
} from '@mantine/core';
import { Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';

type PlayerQuizCardProps = {
  quiz: Quiz;
};

export const PlayerQuizCard = ({ quiz }: PlayerQuizCardProps) => {
  return (
    <Card 
      shadow="sm" 
      padding="lg" 
      withBorder 
      h="100%" 
      style={{ display: 'flex', flexDirection: 'column' }}
    >
      <Card.Section p="lg">
        <Group justify="space-between" mt="md">
          <Text fw={500}>{quiz.title}</Text>
          <Badge color="green">Published</Badge>
        </Group>

        {quiz.timeLimitSeconds != null && quiz.timeLimitSeconds > 0 && (
          <Text size="sm" c="dimmed">
            {toMinute(quiz.timeLimitSeconds)} min limit
          </Text>
        )}
      </Card.Section>

      <Card.Section px="lg" py="sm">
        <Text size="sm" c="dimmed" lineClamp={2}>
          {quiz.description}
        </Text>
      </Card.Section>

      <Card.Section px="lg" mt="auto">
        <Link
          to="/play/$quizId"
          params={{ quizId: String(quiz.id) }}
          style={{ textDecoration: 'none' } as CSSProperties}
        >
          <Button
            variant="filled"
            rightSection={<ArrowRight size={16} />}
            size="sm"
            mt="md"
            fullWidth
            styles={{
              root: {
                background: 'var(--mantine-color-blue-8)',
                borderRadius: 12,
              },
            }}
          >
            Start Quiz
          </Button>
        </Link>
      </Card.Section>

      <Card.Section px="lg" py="md">
        <Text size="sm" c="dimmed">
          CREATED {formatDate(quiz.createdAt).toUpperCase()}
        </Text>
      </Card.Section>
    </Card>
  );
};
