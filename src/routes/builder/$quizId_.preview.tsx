import { quizQueryOptions } from '@/features/builder/queries/quiz.query';
import { QuizPreview } from '@/features/builder/view/quiz-preview';
import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/builder/$quizId_/preview')({
  loader: (opts) =>
    opts.context.queryClient.ensureQueryData(
      quizQueryOptions(Number(opts.params.quizId)),
    ),
  component: RouteComponent,
});

function RouteComponent() {
  const { quizId } = Route.useParams();
  return <QuizPreview quizId={quizId} />;
}
