import { QuizLobby } from '@/features/play/view/quiz-lobby';
import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/play/$quizId')({
  component: RouteComponent,
});

function RouteComponent() {
  const { quizId } = Route.useParams();
  return <QuizLobby quizId={quizId} />;
}
