import {
  createQuestion,
  type CreateQuestionInputWithQuizId,
} from '@/features/builder/data/create-question';
import { quizKeys } from '@/features/builder/queries/quiz-keys';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const useCreateQuestion = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateQuestionInputWithQuizId) => createQuestion(input),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: quizKeys.detail(variables.quizId),
      });
    },
  });
};
