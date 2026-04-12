import { formatSeconds } from '@/utils/time-convert';
import {
  Badge,
  Box,
  Button,
  Center,
  Group,
  Loader,
  Progress,
  Text,
  Title,
  type CSSProperties,
} from '@mantine/core';
import { Link } from '@tanstack/react-router';
import { ArrowLeft, ArrowRight, Clock } from 'lucide-react';
import { TimesUpModal } from '../components/modal/times-up-modal';
import { QuestionDisplay } from '../components/question-display';
import { useBeforeUnload } from '../hooks/use-before-unload';
import { useFocusTracking } from '../hooks/use-focus-tracking';
import { useQuizSession } from '../hooks/use-quiz-session';
import { useQuizTimer } from '../hooks/use-quiz-timer';

type QuizSessionProps = {
  quizId: string;
  attemptId: string;
};

export const QuizSession = ({ quizId, attemptId }: QuizSessionProps) => {
  const {
    attempt,
    questions,
    currentQuestion,
    currentValue,
    currentIndex,
    total,
    isFirst,
    isLast,
    progress,
    answers,
    isSubmitting,
    isSubmitted,
    handleChangeAnswer,
    handleNext,
    handlePrevious,
    handleSubmit,
  } = useQuizSession();

  const isCorrectAttempt = attempt !== null && attempt.id === Number(attemptId);

  const { timeRemaining, isTimedOut, isTimerWarning } = useQuizTimer({
    startedAt: isCorrectAttempt ? attempt.startedAt : new Date().toISOString(),
    timeLimitSeconds: isCorrectAttempt ? attempt.quiz.timeLimitSeconds : null,
    onTimeUp: handleSubmit,
  });

  useFocusTracking(Number(attemptId));
  useBeforeUnload(!isSubmitted);

  if (!attempt || !isCorrectAttempt) {
    return (
      <Center h={400}>
        <Box style={{ textAlign: 'center' }}>
          <Title
            order={3}
            style={{ fontFamily: 'Manrope, sans-serif' }}
            mb="md"
          >
            Session not found
          </Title>
          <Text c="dimmed" mb="xl">
            Your session may have expired. Please start a new quiz.
          </Text>
          <Link
            to="/play/$quizId"
            params={{ quizId }}
            style={{ textDecoration: 'none' } as CSSProperties}
          >
            <Button variant="default">Back to Quiz</Button>
          </Link>
        </Box>
      </Center>
    );
  }

  if (!currentQuestion) {
    return (
      <Center h={400}>
        <Loader />
      </Center>
    );
  }

  return (
    <Box
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        background: 'var(--surface)',
      }}
    >
      <TimesUpModal
        isTimedOut={isTimedOut}
        isSubmitting={isSubmitting}
        handleSubmit={handleSubmit}
      />

      {/* Sticky header */}
      <Box
        component="header"
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 100,
          background: 'var(--surface-container-lowest)',
          boxShadow: '0 1px 0 var(--surface-container-highest)',
        }}
      >
        <Group
          px="xl"
          py="md"
          justify="space-between"
          maw={1280}
          mx="auto"
          w="100%"
        >
          <Text size="sm" c="dimmed" fw={600}>
            Question {currentIndex + 1} of {total}
          </Text>

          <Title
            order={5}
            style={{ fontFamily: 'Manrope, sans-serif' }}
            lineClamp={1}
          >
            {attempt.quiz.title}
          </Title>

          {timeRemaining !== null && (
            <Badge
              color={isTimerWarning ? 'red' : 'blue'}
              variant="light"
              leftSection={<Clock size={12} />}
              radius="xl"
            >
              {formatSeconds(timeRemaining)}
            </Badge>
          )}
        </Group>
      </Box>

      <Progress
        value={progress}
        size={4}
        radius={0}
        styles={{ root: { background: 'var(--surface-container-high)' } }}
      />

      {/* Main content */}
      <Box component="main" style={{ flex: 1, padding: '48px 24px 120px' }}>
        <Box style={{ maxWidth: 720, margin: '0 auto' }}>
          <Box
            style={{
              background: 'var(--surface-container-lowest)',
              borderRadius: 20,
              padding: '48px',
              boxShadow: '0 12px 32px -4px rgba(11, 25, 45, 0.06)',
            }}
          >
            <QuestionDisplay
              question={currentQuestion}
              index={currentIndex}
              value={currentValue}
              onChange={handleChangeAnswer}
            />
          </Box>
        </Box>
      </Box>

      {/* Fixed footer nav */}
      <Box
        component="nav"
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          padding: '20px 32px',
          background: 'var(--surface-container-lowest)',
          boxShadow: '0 -12px 32px -4px rgba(11, 25, 45, 0.06)',
          borderTopLeftRadius: 16,
          borderTopRightRadius: 16,
          zIndex: 100,
        }}
      >
        <Group justify="space-between" maw={1280} mx="auto">
          <Button
            variant="default"
            leftSection={<ArrowLeft size={16} />}
            disabled={isFirst}
            onClick={handlePrevious}
            styles={{
              root: {
                background: 'var(--surface-container-high)',
                border: 'none',
                borderRadius: 12,
                height: 48,
                paddingInline: 32,
              },
            }}
          >
            Previous
          </Button>

          <Group gap={6} visibleFrom="md">
            {questions.map((q, i) => (
              <Box
                key={q.id}
                style={{
                  width: i === currentIndex ? 24 : 8,
                  height: 8,
                  borderRadius: 999,
                  background:
                    i === currentIndex
                      ? 'var(--primary)'
                      : answers[q.id] !== undefined
                        ? 'rgba(0, 68, 184, 0.35)'
                        : 'var(--surface-container-highest)',
                  transition: 'width 200ms ease, background 200ms ease',
                }}
              />
            ))}
          </Group>

          {isLast ? (
            <Button
              variant="filled"
              onClick={handleSubmit}
              loading={isSubmitting}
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
              Submit Quiz
            </Button>
          ) : (
            <Button
              variant="filled"
              rightSection={<ArrowRight size={16} />}
              onClick={handleNext}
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
              Next
            </Button>
          )}
        </Group>
      </Box>
    </Box>
  );
};
