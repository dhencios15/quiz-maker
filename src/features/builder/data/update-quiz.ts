import { apiPathBuilder } from '@/constant/api-path';
import { apiPatch } from '@/lib/api-client';
import type { Quiz } from '@/types/quiz';
import z from 'zod';

export const updateQuizInputSchema = z.object({
  quizId: z.number().int().positive(),
  title: z.string().min(1, 'Title is required').max(120).optional(),
  description: z.string().max(500).optional(),
  timeLimitSeconds: z.number().int().positive().optional(),
  isPublished: z.boolean().optional(),
});

export type UpdateQuizInput = z.infer<typeof updateQuizInputSchema>;

export async function updateQuiz(input: UpdateQuizInput): Promise<Quiz> {
  const { quizId, ...rest } = updateQuizInputSchema.parse(input);
  const response = await apiPatch<Quiz>(apiPathBuilder.quizById(quizId), rest);
  return response;
}
