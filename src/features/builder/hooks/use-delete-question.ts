import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteQuestion } from '../data/delete-question';
import { quizKeys } from '../queries/quiz-keys';

export const useDeleteQuestion = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (questionId: number) => deleteQuestion(questionId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: quizKeys.all });
    },
  });
};
