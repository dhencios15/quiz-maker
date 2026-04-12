import {
  updateQuestion,
  type UpdateQuestionWithQuestionIdInput,
} from '@/features/builder/data/update-question';
import { quizKeys } from '@/features/builder/queries/quiz-keys';
import type { Question } from '@/types/quiz';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const useUpdateQuestion = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: UpdateQuestionWithQuestionIdInput) =>
      updateQuestion(input),
    onSuccess: (data: Question) => {
      queryClient.invalidateQueries({
        queryKey: quizKeys.detail(data.quizId),
      });
    },
  });
};
