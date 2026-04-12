import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createQuiz, type CreateQuizInput } from '../data/create-quiz';
import { quizKeys } from '../queries/quiz-keys';

export const useCreateQuiz = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateQuizInput) => createQuiz(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: quizKeys.lists() });
    },
  });
};
