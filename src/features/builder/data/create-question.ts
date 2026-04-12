import { apiPathBuilder } from '@/constant/api-path';
import { apiPost } from '@/lib/api-client';
import type { Question } from '@/types/quiz';
import z from 'zod';

const mcqSchema = z.object({
  type: z.literal('mcq'),
  prompt: z.string().min(1, 'Prompt is required'),
  options: z.array(z.string()).min(2, 'At least 2 options are required'),
  correctAnswer: z.number('Correct answer is required').int().min(0),
  position: z.number().int().min(0).optional(),
});

const shortAnswerSchema = z.object({
  type: z.literal('short'),
  prompt: z.string().min(1, 'Prompt is required'),
  correctAnswer: z.string('Correct answer is required'),
  position: z.number().int().min(0).optional(),
});

const codeSchema = z.object({
  type: z.literal('code'),
  prompt: z.string().min(1, 'Prompt is required'),
  position: z.number().int().min(0).optional(),
});

export const createQuestionInputSchema = z.discriminatedUnion('type', [
  mcqSchema,
  shortAnswerSchema,
  codeSchema,
]);

export type CreateQuestionInput = z.infer<typeof createQuestionInputSchema>;
export type CreateQuestionInputWithQuizId = CreateQuestionInput & {
  quizId: number;
};

export async function createQuestion({
  quizId,
  ...input
}: CreateQuestionInputWithQuizId): Promise<Question> {
  const validatedInput = createQuestionInputSchema.parse({ ...input, quizId });
  const response = await apiPost<Question>(
    apiPathBuilder.quizQuestions(quizId),
    validatedInput,
  );
  return response;
}
