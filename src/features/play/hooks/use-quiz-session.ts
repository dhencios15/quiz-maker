import { useNavigate } from '@tanstack/react-router';
import { useCallback, useMemo } from 'react';
import type { DisplayQuestion } from '../components/question-display';
import { useQuizSessionStore } from '../store/quiz-session.store';
import { useAnswerQuestion } from './use-answer-question';
import { useSubmitAttempt } from './use-submit-attempt';

/**
 * useQuizSession
 * * The central orchestrator hook for the quiz taking experience.
 * It bridges global UI state (Zustand), server mutations (React Query),
 * and routing (TanStack Router) to provide a clean API for the quiz components.
 */
export function useQuizSession() {
  const navigate = useNavigate();

  // --- 1. GLOBAL STATE (ZUSTAND) ---
  // We use a global store so the session survives component unmounts
  // and avoids deep prop-drilling across the quiz layout.
  const {
    attempt,
    currentIndex,
    answers,
    isSubmitted,
    setAnswer,
    setCurrentIndex,
    setResult,
  } = useQuizSessionStore();

  // --- 2. SERVER MUTATIONS (REACT QUERY) ---
  const { mutateAsync: answerQuestionMutate } = useAnswerQuestion();
  const { mutate: submitAttemptMutate, isPending: isSubmitting } =
    useSubmitAttempt();

  // --- 3. DERIVED STATE & MEMOIZATION ---

  // Sort questions by position only when the attempt data changes.
  // Memoizing this prevents expensive array sorting on every keystroke/render.
  const questions = useMemo<DisplayQuestion[]>(() => {
    if (!attempt) return [];
    return [...attempt.quiz.questions].sort(
      (a, b) => a.position - b.position,
    ) as DisplayQuestion[];
  }, [attempt]);

  // Useful derived variables computed instantly on each render.
  const total = questions.length;
  const currentQuestion = questions[currentIndex] ?? null;
  const currentValue = currentQuestion
    ? answers[currentQuestion.id]
    : undefined;

  const isFirst = currentIndex === 0;
  const isLast = currentIndex === total - 1;
  const progress = total > 0 ? ((currentIndex + 1) / total) * 100 : 0;

  // --- 4. CORE ACTIONS ---

  /**
   * Updates the answer in the local Zustand store immediately.
   * This provides a snappy, optimistic UI experience without waiting for network requests.
   */
  const handleChangeAnswer = useCallback(
    (value: string) => {
      if (!attempt || !currentQuestion) return;
      setAnswer(currentQuestion.id, value);
    },
    [attempt, currentQuestion, setAnswer],
  );

  /**
   * Persists the locally stored answer to the backend database.
   * This is a silent background sync to ensure data is never lost.
   */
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

  // --- 5. NAVIGATION & SUBMISSION FLOW ---
  // Notice the pattern: Always try to sync the current answer to the server
  // BEFORE moving away from the current question.

  const handleNext = useCallback(async () => {
    await saveCurrentAnswer(); // Save progress before leaving
    if (!isLast) setCurrentIndex(currentIndex + 1);
  }, [isLast, currentIndex, setCurrentIndex, saveCurrentAnswer]);

  const handlePrevious = useCallback(async () => {
    await saveCurrentAnswer(); // Save progress before leaving
    if (!isFirst) setCurrentIndex(currentIndex - 1);
  }, [isFirst, currentIndex, setCurrentIndex, saveCurrentAnswer]);

  /**
   * Finalizes the quiz attempt.
   * Saves the final answer, submits the attempt, updates the store with the grade/result,
   * and navigates the user to the results screen.
   */
  const handleSubmit = useCallback(async () => {
    // 1. Ensure the very last interaction is saved
    await saveCurrentAnswer();

    // 2. Guard against duplicate submissions
    if (!attempt || isSubmitted || attempt.submittedAt !== null) return;

    // 3. Trigger the final submission mutation
    submitAttemptMutate(attempt.id, {
      onSuccess: (result) => {
        setResult(result); // Store the final score/feedback

        navigate({
          to: '/play/$quizId/results/$attemptId',
          params: {
            quizId: String(attempt.quizId),
            attemptId: String(attempt.id),
          },
        });
      },
    });
  }, [
    attempt,
    isSubmitted,
    submitAttemptMutate,
    setResult,
    navigate,
    saveCurrentAnswer,
  ]);

  // Expose a clean, concise API to the UI components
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
