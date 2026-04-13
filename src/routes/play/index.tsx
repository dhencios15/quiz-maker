import { HomeView } from '@/features/home';
import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/play/')({
  component: HomeView,
});
