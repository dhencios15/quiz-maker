import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/builder/$quizId_/preview')({
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello "/builder/$quizId_/preview"!</div>;
}
