import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/play/$quizId_/session/$attemptId')({
  component: RouteComponent,
});

function RouteComponent() {
  const { quizId, attemptId } = Route.useParams();
  return (
    <div>
      Hello ${quizId} ${attemptId}!
    </div>
  );
}
