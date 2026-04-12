import { apiPathBuilder } from '@/constant/api-path';
import { apiPost } from '@/lib/api-client';
import z from 'zod';

const answerInputSchema = z.object({
  questionId: z.number(),
  value: z.string(),
});

export type AnswerInput = z.infer<typeof answerInputSchema>;
export type AnswerWithAttemptIdInput = {
  attemptId: number;
  input: AnswerInput;
};

export async function answerQuestion({
  attemptId,
  input,
}: AnswerWithAttemptIdInput): Promise<void> {
  const validated = answerInputSchema.parse(input);
  await apiPost<unknown>(apiPathBuilder.attemptAnswer(attemptId), validated);
}
