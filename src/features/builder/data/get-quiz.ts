import { apiPathBuilder } from '@/constant/api-path';
import { apiGet } from '@/lib/api-client';
import type { QuizWithQuestions } from '@/types/quiz';

export async function getQuiz(id: number): Promise<QuizWithQuestions> {
  const response = await apiGet<QuizWithQuestions>(
    apiPathBuilder.quizById(String(id)),
  );
  return response;
}
