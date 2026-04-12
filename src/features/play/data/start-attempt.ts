import { apiPost } from '@/lib/api-client';
import type { Attempt } from '@/types/attempt';
import z from 'zod';

const startAttemptInputSchema = z.object({
  quizId: z.number(),
});

export type StartAttemptInput = z.infer<typeof startAttemptInputSchema>;

export async function startAttempt(input: StartAttemptInput): Promise<Attempt> {
  const validated = startAttemptInputSchema.parse(input);
  const response = await apiPost<Attempt>('/attempts', validated);
  return response;
}
