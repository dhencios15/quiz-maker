import { apiPath } from '@/constant/api-path';
import { apiGet } from '@/lib/api-client';
import type { Quiz } from '@/types/quiz';

export async function getQuizzes(): Promise<Quiz[]> {
  const response = await apiGet<Quiz[]>(apiPath.quizzes);
  return response;
}
