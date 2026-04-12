import { quizzesQueryOptions } from '@/features/builder/queries/quizzes.query';
import { QuizzesCatalog } from '@/features/play';
import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/play/')({
  loader: (opts) =>
    opts.context.queryClient.ensureQueryData(quizzesQueryOptions),
  component: QuizzesCatalog,
});
