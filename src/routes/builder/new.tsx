import { CreateQuiz } from '@/features/builder/view/create-quiz';
import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/builder/new')({
  component: CreateQuiz,
});
