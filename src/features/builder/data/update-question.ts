import { apiPathBuilder } from '@/constant/api-path';
import { apiPatch } from '@/lib/api-client';
import type { Question } from '@/types/quiz';
import z from 'zod';

const updateQuestionInputSchema = z.object({
  prompt: z.string().min(1).optional(),
  position: z.number().int().min(0).optional(),
  options: z.array(z.string()).min(2).optional(),
  correctAnswer: z.union([z.number().int().min(0), z.string()]).optional(),
});

export type UpdateQuestionInput = z.infer<typeof updateQuestionInputSchema>;
export type UpdateQuestionWithQuestionIdInput = {
  questionId: number;
  input: UpdateQuestionInput;
};

export async function updateQuestion({
  questionId,
  input,
}: UpdateQuestionWithQuestionIdInput): Promise<Question> {
  const validatedInput = updateQuestionInputSchema.parse(input);
  const response = await apiPatch<Question>(
    apiPathBuilder.questionById(questionId),
    validatedInput,
  );
  return response;
}
