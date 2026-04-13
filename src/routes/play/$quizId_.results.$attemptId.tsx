import { useQuizSessionStore } from '@/features/play/store/quiz-session.store';
import {
  Badge,
  Box,
  Button,
  Center,
  Divider,
  Group,
  Progress,
  Stack,
  Text,
  ThemeIcon,
  Title,
} from '@mantine/core';
import { createFileRoute, Link } from '@tanstack/react-router';
import {
  ArrowLeft,
  CheckCircle2,
  ClipboardPaste,
  Clock,
  MonitorX,
  RotateCcw,
  Trophy,
  XCircle,
} from 'lucide-react';

export const Route = createFileRoute('/play/$quizId_/results/$attemptId')({
  component: ResultsPage,
});

function ResultsPage() {
  const { quizId } = Route.useParams();
  const { attempt, result, events, resetSession } = useQuizSessionStore();

  if (!result || !attempt) {
    return (
      <Center h="100vh">
        <Stack align="center" gap="md">
          <Title order={3} style={{ fontFamily: 'Manrope, sans-serif' }}>
            Session expired
          </Title>
          <Text c="dimmed">
            No results found. Your session may have expired.
          </Text>
          <Link
            to="/play/$quizId"
            params={{ quizId }}
            style={{ textDecoration: 'none' }}
          >
            <Button variant="default" leftSection={<ArrowLeft size={16} />}>
              Back to Quiz
            </Button>
          </Link>
        </Stack>
      </Center>
    );
  }

  const totalQuestions = result.details.length;
  const correctCount = result.details.filter((d) => d.correct).length;
  const percentage = Math.round((result.score / totalQuestions) * 100);

  const pendingCount = result.details.filter((detail) => {
    const question = attempt.quiz.questions.find(
      (q) => q.id === detail.questionId,
    );

    return question?.type === 'code';
  }).length;
  const hasPending = pendingCount > 0;

  const hasEvents = events.tabSwitches > 0 || events.pastes > 0;

  const handleTakeAgain = () => {
    resetSession();
  };

  return (
    <Box
      style={{
        minHeight: '100vh',
        background: 'var(--surface)',
        padding: '48px 24px',
      }}
    >
      <Box style={{ maxWidth: 640, margin: '0 auto' }}>
        <Stack gap="xl">
          {/* Score card */}
          <Box
            style={{
              background: 'var(--surface-container-lowest)',
              borderRadius: 20,
              padding: '48px',
              boxShadow: '0 12px 32px -4px rgba(11, 25, 45, 0.06)',
              textAlign: 'center',
            }}
          >
            <ThemeIcon
              size={64}
              radius="xl"
              variant="light"
              color={
                hasPending
                  ? 'blue'
                  : percentage >= 70
                    ? 'green'
                    : percentage >= 50
                      ? 'yellow'
                      : 'red'
              }
              mx="auto"
              mb="lg"
            >
              {hasPending ? <Clock size={32} /> : <Trophy size={32} />}
            </ThemeIcon>

            <Title
              order={2}
              style={{ fontFamily: 'Manrope, sans-serif' }}
              mb="xs"
            >
              {attempt.quiz.title}
            </Title>

            <Text c="dimmed" mb="xl">
              {hasPending ? 'Pending manual review' : 'Quiz completed'}
            </Text>

            <Title
              order={1}
              style={{ fontFamily: 'Manrope, sans-serif', fontSize: 56 }}
              mb="xs"
            >
              {percentage}%{hasPending && '*'}
            </Title>

            <Text c="dimmed" size="lg" mb="lg">
              {correctCount} of {totalQuestions} correct
            </Text>

            <Progress
              value={percentage}
              size="lg"
              radius="xl"
              color={
                hasPending
                  ? 'blue'
                  : percentage >= 70
                    ? 'green'
                    : percentage >= 50
                      ? 'yellow'
                      : 'red'
              }
              styles={{ root: { maxWidth: 300, margin: '0 auto' } }}
            />

            {hasPending && (
              <Text c="dimmed" size="sm" mt="xl" maw={400} mx="auto">
                * Preliminary score. Your final score will be updated once your
                code submissions are reviewed by an instructor.
              </Text>
            )}
          </Box>

          {/* Event summary */}
          {hasEvents && (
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
                    <ClipboardPaste
                      size={18}
                      color="var(--mantine-color-orange-6)"
                    />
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
          )}

          {/* Question breakdown */}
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
              Question Breakdown
            </Text>
            <Stack gap={0}>
              {result.details.map((detail, i) => {
                const question = attempt.quiz.questions.find(
                  (q) => q.id === detail.questionId,
                );

                const isCodeQuestion = question?.type === 'code';

                return (
                  <Box key={detail.questionId}>
                    {i > 0 && <Divider />}
                    <Group py="sm" justify="space-between" wrap="nowrap">
                      <Group gap="sm" wrap="nowrap" style={{ minWidth: 0 }}>
                        {isCodeQuestion ? (
                          <Clock
                            size={20}
                            color="var(--mantine-color-yellow-6)"
                            style={{ flexShrink: 0 }}
                          />
                        ) : detail.correct ? (
                          <CheckCircle2
                            size={20}
                            color="var(--mantine-color-green-6)"
                            style={{ flexShrink: 0 }}
                          />
                        ) : (
                          <XCircle
                            size={20}
                            color="var(--mantine-color-red-6)"
                            style={{ flexShrink: 0 }}
                          />
                        )}
                        <Text size="sm" lineClamp={1}>
                          Q{i + 1}.{' '}
                          {question?.prompt ?? `Question ${detail.questionId}`}
                        </Text>
                      </Group>
                      <Badge
                        size="sm"
                        variant="light"
                        color={
                          isCodeQuestion
                            ? 'yellow'
                            : detail.correct
                              ? 'green'
                              : 'red'
                        }
                        style={{ flexShrink: 0 }}
                      >
                        {isCodeQuestion
                          ? 'Pending Review'
                          : detail.correct
                            ? 'Correct'
                            : 'Incorrect'}
                      </Badge>
                    </Group>
                  </Box>
                );
              })}
            </Stack>
          </Box>

          {/* Actions */}
          <Group justify="center" gap="md">
            <Link
              to="/play/$quizId"
              params={{ quizId }}
              onClick={handleTakeAgain}
              style={{ textDecoration: 'none' }}
            >
              <Button
                variant="default"
                leftSection={<RotateCcw size={16} />}
                styles={{
                  root: {
                    borderRadius: 12,
                    height: 48,
                    paddingInline: 32,
                  },
                }}
              >
                Take Again
              </Button>
            </Link>
            <Link to="/play" style={{ textDecoration: 'none' }}>
              <Button
                variant="filled"
                styles={{
                  root: {
                    borderRadius: 12,
                    height: 48,
                    paddingInline: 32,
                    background:
                      'linear-gradient(135deg, #0044b8 0%, #095ae9 100%)',
                  },
                }}
              >
                Browse Quizzes
              </Button>
            </Link>
          </Group>
        </Stack>
      </Box>
    </Box>
  );
}
