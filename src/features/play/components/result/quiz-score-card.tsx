import type { Attempt } from '@/types/attempt';
import type { Result } from '@/types/result';
import { Box, Progress, Text, ThemeIcon, Title } from '@mantine/core';
import { Clock, Trophy } from 'lucide-react';

type QuizScoreCardProps = {
  result: Result;
  attempt: Attempt;
};

export const QuizScoreCard = ({ result, attempt }: QuizScoreCardProps) => {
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

  return (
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

      <Title order={2} style={{ fontFamily: 'Manrope, sans-serif' }} mb="xs">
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
          * Preliminary score. Your final score will be updated once your code
          submissions are reviewed by an instructor.
        </Text>
      )}
    </Box>
  );
};
