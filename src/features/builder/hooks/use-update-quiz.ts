import type { Quiz } from '@/types/quiz';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { UpdateQuizInput } from '../data/update-quiz';
import { updateQuiz } from '../data/update-quiz';
import { quizKeys } from '../queries/quiz-keys';

export const useUpdateQuiz = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: UpdateQuizInput) => updateQuiz(input),
    onSuccess: (data: Quiz) => {
      queryClient.invalidateQueries({
        queryKey: quizKeys.detail(data.id),
      });
    },
  });
};
