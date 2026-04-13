import { useQuizSessionStore } from '@/features/play/store/quiz-session.store';
import { Box, Button, Group, Stack } from '@mantine/core';
import { Link } from '@tanstack/react-router';
import { RotateCcw } from 'lucide-react';
import { NoResultFound } from '../components/result/no-result-found';
import { QuestionBreakdown } from '../components/result/question-breakdown';
import { QuizEventSummary } from '../components/result/quiz-event-summary';
import { QuizScoreCard } from '../components/result/quiz-score-card';

export const QuizResult = ({ quizId }: { quizId: string }) => {
  const { attempt, result, events, answers, resetSession } =
    useQuizSessionStore();

  if (!result || !attempt) {
    return <NoResultFound quizId={quizId} />;
  }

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
          <QuizScoreCard result={result} attempt={attempt} />
          <QuizEventSummary events={events} />
          <QuestionBreakdown
            result={result}
            attempt={attempt}
            answers={answers}
          />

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
                Take Other Quizzes
              </Button>
            </Link>
          </Group>
        </Stack>
      </Box>
    </Box>
  );
};
