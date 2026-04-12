import { quizzesQueryOptions } from '@/features/builder/queries/quizzes.query';
import { QuizLibrary } from '@/features/builder/view/quiz-library';
import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/builder/')({
  loader: (opts) =>
    opts.context.queryClient.ensureQueryData(quizzesQueryOptions),
  component: QuizLibrary,
});
