import { Center, Loader, Stack, Text } from '@mantine/core';

import { useQuery } from '@tanstack/react-query';
import { QuizDetailHeader } from '../components/quiz-detail-header';
import { QuizDetailTabs } from '../components/quiz-detail-tabs';
import { quizQueryOptions } from '../queries/quiz.query';

type QuizDetailProps = {
  quizId: string;
};

export const QuizDetail = ({ quizId }: QuizDetailProps) => {
  const { data: quiz, isLoading } = useQuery(quizQueryOptions(Number(quizId)));

  if (isLoading) {
    return (
      <Center h={400}>
        <Loader />
      </Center>
    );
  }
  if (!quiz) {
    return (
      <Center h={400}>
        <Text c="dimmed">Quiz not found.</Text>
      </Center>
    );
  }

  return (
    <Stack gap={0}>
      <QuizDetailHeader quiz={quiz} />
      <QuizDetailTabs quiz={quiz} />
    </Stack>
  );
};
