import { QuizResult } from '@/features/play/view/quiz-result';
import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/play/$quizId_/results/$attemptId')({
  component: ResultsPage,
});

function ResultsPage() {
  const { quizId } = Route.useParams();
  return <QuizResult quizId={quizId} />;
}
