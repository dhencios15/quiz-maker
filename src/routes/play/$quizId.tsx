import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/play/$quizId')({
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello "/play/$quizId"!</div>;
}
