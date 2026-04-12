import { quizQueryOptions } from '@/features/builder/queries/quiz.query';
import type { Attempt } from '@/types/attempt';
import { toMinute } from '@/utils/time-convert';
import {
  Alert,
  Badge,
  Box,
  Button,
  Center,
  Group,
  Loader,
  Stack,
  Text,
  Title,
} from '@mantine/core';
import { useQuery } from '@tanstack/react-query';
import { Link, useNavigate } from '@tanstack/react-router';
import { AlertTriangle, BookOpen, Clock } from 'lucide-react';
import { useStartAttempt } from '../hooks/use-start-attempt';
import { useQuizSessionStore } from '../store/quiz-session.store';

type QuizLobbyProps = {
  quizId: string;
};

export const QuizLobby = ({ quizId }: QuizLobbyProps) => {
  const navigate = useNavigate();
  const { data: quiz, isLoading } = useQuery(quizQueryOptions(Number(quizId)));
  const { mutate: startAttempt, isPending } = useStartAttempt();
  const startSession = useQuizSessionStore((s) => s.startSession);

  if (isLoading) {
    return (
      <Center h={400}>
        <Loader />
      </Center>
    );
  }

  if (!quiz || !quiz.isPublished) {
    return (
      <Center h={400}>
        <Stack align="center" gap="md">
          <Title order={3} style={{ fontFamily: 'Manrope, sans-serif' }}>
            Quiz not available
          </Title>
          <Text c="dimmed">
            This quiz doesn&apos;t exist or isn&apos;t published yet.
          </Text>
          <Button component={Link} to="/play" variant="default">
            Browse Quizzes
          </Button>
        </Stack>
      </Center>
    );
  }

  const questionCount = quiz.questions.length;

  const handleStart = () => {
    startAttempt(
      { quizId: Number(quizId) },
      {
        onSuccess: (attempt: Attempt) => {
          startSession(attempt);
          navigate({
            to: '/play/$quizId/session/$attemptId',
            params: { quizId: quizId, attemptId: String(attempt.id) },
          });
        },
      },
    );
  };

  return (
    <Stack gap="xl" align="center">
      <Box
        style={{
          width: '100%',
          background: 'var(--surface-container-lowest)',
          borderRadius: 20,
          padding: '40px',
          boxShadow: '0 12px 32px -4px rgba(11, 25, 45, 0.06)',
        }}
      >
        <Stack gap="lg">
          <Title
            order={2}
            style={{ fontFamily: 'Manrope, sans-serif' }}
            ta="center"
          >
            {quiz.title}
          </Title>

          {quiz.description && (
            <Text c="dimmed" ta="center">
              {quiz.description}
            </Text>
          )}

          <Group justify="center" gap="sm">
            <Badge
              variant="light"
              color="blue"
              leftSection={<BookOpen size={12} />}
              radius="xl"
            >
              {questionCount} question{questionCount !== 1 ? 's' : ''}
            </Badge>

            {quiz.timeLimitSeconds && (
              <Badge
                variant="light"
                color="orange"
                leftSection={<Clock size={12} />}
                radius="xl"
              >
                {toMinute(quiz.timeLimitSeconds)} min limit
              </Badge>
            )}
          </Group>
        </Stack>
      </Box>

      <Center>
        <Alert
          icon={<AlertTriangle size={16} />}
          color="orange"
          variant="light"
          w="100%"
          radius="md"
        >
          Tab switches and paste events will be recorded during this session.
        </Alert>
      </Center>

      <Button
        size="lg"
        onClick={handleStart}
        loading={isPending}
        styles={{
          root: {
            background: 'var(--mantine-color-blue-8)',
            borderRadius: 12,
            height: 48,
            paddingInline: 32,
            fontSize: 16,
          },
        }}
      >
        Start Quiz →
      </Button>
    </Stack>
  );
};
