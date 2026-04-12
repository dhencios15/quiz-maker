import { QuizDetail } from '@/features/builder/view/quiz-detail';
import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/builder/$quizId')({
  component: RouteComponent,
});

function RouteComponent() {
  const { quizId } = Route.useParams();
  return <QuizDetail quizId={quizId} />;
}
