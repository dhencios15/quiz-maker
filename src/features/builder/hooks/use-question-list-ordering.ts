import type { Question } from '@/types/quiz';
import { useCallback, useMemo } from 'react';
import { useUpdateQuestion } from './use-update-question';

type UseQuestionListOrderingInput = {
  questions: Question[];
};

export const useQuestionListOrdering = ({
  questions,
}: UseQuestionListOrderingInput) => {
  const { mutateAsync: updateQuestion, isPending: isReordering } =
    useUpdateQuestion();
  // Always operate on a stable visual order so move up/down matches UI order.
  const sortedQuestions = useMemo(
    () => [...questions].sort((left, right) => left.position - right.position),
    [questions],
  );
  const executeSwapByIndex = useCallback(
    async (sourceIndex: number, targetIndex: number) => {
      const sourceQuestion = sortedQuestions[sourceIndex];
      const targetQuestion = sortedQuestions[targetIndex];
      if (!sourceQuestion || !targetQuestion) return;
      // Swap only the two positions to keep backend order updates minimal.
      await Promise.all([
        updateQuestion({
          questionId: sourceQuestion.id,
          input: { position: targetQuestion.position },
        }),
        updateQuestion({
          questionId: targetQuestion.id,
          input: { position: sourceQuestion.position },
        }),
      ]);
    },
    [sortedQuestions, updateQuestion],
  );
  const moveQuestionUp = useCallback(
    async (questionId: number) => {
      const sourceIndex = sortedQuestions.findIndex(
        (question) => question.id === questionId,
      );
      // First item has no previous neighbor to swap with.
      if (sourceIndex <= 0) return;
      await executeSwapByIndex(sourceIndex, sourceIndex - 1);
    },
    [executeSwapByIndex, sortedQuestions],
  );
  const moveQuestionDown = useCallback(
    async (questionId: number) => {
      const sourceIndex = sortedQuestions.findIndex(
        (question) => question.id === questionId,
      );
      // Last item has no next neighbor to swap with.
      if (sourceIndex === -1 || sourceIndex >= sortedQuestions.length - 1)
        return;
      await executeSwapByIndex(sourceIndex, sourceIndex + 1);
    },
    [executeSwapByIndex, sortedQuestions],
  );
  return { sortedQuestions, moveQuestionUp, moveQuestionDown, isReordering };
};
