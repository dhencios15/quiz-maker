import { useMemo, useCallback } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useQuizSessionStore } from '../store/quiz-session.store';
import { useAnswerQuestion } from './use-answer-question';
import { useSubmitAttempt } from './use-submit-attempt';
import type { DisplayQuestion } from '../components/question-display';

export function useQuizSession() {
  const navigate = useNavigate();
  const {
    attempt,
    currentIndex,
    answers,
    isSubmitted,
    setAnswer,
    setCurrentIndex,
    setResult,
  } = useQuizSessionStore();

  const { mutateAsync: answerQuestionMutate } = useAnswerQuestion();
  const { mutate: submitAttemptMutate, isPending: isSubmitting } =
    useSubmitAttempt();

  const questions = useMemo<DisplayQuestion[]>(() => {
    if (!attempt) return [];
    return [...attempt.quiz.questions].sort(
      (a, b) => a.position - b.position,
    ) as DisplayQuestion[];
  }, [attempt]);

  const total = questions.length;
  const currentQuestion = questions[currentIndex] ?? null;
  const currentValue = currentQuestion
    ? answers[currentQuestion.id]
    : undefined;
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === total - 1;
  const progress = total > 0 ? ((currentIndex + 1) / total) * 100 : 0;

  const handleChangeAnswer = useCallback(
    (value: string) => {
      if (!attempt || !currentQuestion) return;
      setAnswer(currentQuestion.id, value);
    },
    [attempt, currentQuestion, setAnswer],
  );

  const saveCurrentAnswer = useCallback(async () => {
    if (!attempt || !currentQuestion) return;
    const value = answers[currentQuestion.id];
    if (value !== undefined) {
      try {
        await answerQuestionMutate({
          attemptId: attempt.id,
          input: { questionId: currentQuestion.id, value },
        });
      } catch (error) {
        console.error('Failed to save answer', error);
      }
    }
  }, [attempt, currentQuestion, answers, answerQuestionMutate]);

  const handleNext = useCallback(async () => {
    await saveCurrentAnswer();
    if (!isLast) setCurrentIndex(currentIndex + 1);
  }, [isLast, currentIndex, setCurrentIndex, saveCurrentAnswer]);

  const handlePrevious = useCallback(async () => {
    await saveCurrentAnswer();
    if (!isFirst) setCurrentIndex(currentIndex - 1);
  }, [isFirst, currentIndex, setCurrentIndex, saveCurrentAnswer]);

  const handleSubmit = useCallback(async () => {
    await saveCurrentAnswer();
    if (!attempt || isSubmitted || attempt.submittedAt !== null) return;
    submitAttemptMutate(attempt.id, {
      onSuccess: (result) => {
        setResult(result);
        navigate({
          to: '/play/$quizId/results/$attemptId',
          params: {
            quizId: String(attempt.quizId),
            attemptId: String(attempt.id),
          },
        });
      },
    });
  }, [attempt, isSubmitted, submitAttemptMutate, setResult, navigate, saveCurrentAnswer]);

  return {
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
  };
}
