import { apiPath } from '@/constant/api-path';
import { apiPost } from '@/lib/api-client';
import type { Quiz } from '@/types/quiz';
import z from 'zod';

export const createQuizInputSchema = z.object({
  title: z.string().min(1, 'Title is required').max(120),
  description: z.string().max(500).optional().default(''),
  timeLimitSeconds: z.number().int().positive().optional(),
  isPublished: z.boolean(),
});

export type CreateQuizInput = z.infer<typeof createQuizInputSchema>;

export async function createQuiz(input: CreateQuizInput): Promise<Quiz> {
  const validatedInput = createQuizInputSchema.parse(input);
  const response = await apiPost<Quiz>(apiPath.quizzes, validatedInput);
  return response;
}
