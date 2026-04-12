import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/builder/$quizId')({
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello "/builder/$quizId"!</div>;
}
