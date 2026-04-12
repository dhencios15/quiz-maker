import { apiPathBuilder } from '@/constant/api-path';
import { apiPatch } from '@/lib/api-client';
import type { Quiz } from '@/types/quiz';
import z from 'zod';
import { createQuizInputSchema } from './create-quiz';

export const updateQuizInputSchema = createQuizInputSchema.partial().extend({
  quizId: z.number().int().positive(),
});

export type UpdateQuizInput = z.infer<typeof updateQuizInputSchema>;

export async function updateQuiz(input: UpdateQuizInput): Promise<Quiz> {
  const { quizId, ...rest } = updateQuizInputSchema.parse(input);
  const response = await apiPatch<Quiz>(apiPathBuilder.quizById(quizId), rest);
  return response;
}
