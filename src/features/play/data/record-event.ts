import { apiPathBuilder } from '@/constant/api-path';
import { apiPost } from '@/lib/api-client';
import z from 'zod';

const recordEventInputSchema = z.object({
  event: z.string().min(1),
});

export type RecordEventInput = z.infer<typeof recordEventInputSchema>;
export type RecordEventWithAttemptIdInput = {
  attemptId: number;
  input: RecordEventInput;
};

export async function recordEvent({
  attemptId,
  input,
}: RecordEventWithAttemptIdInput): Promise<void> {
  const validated = recordEventInputSchema.parse(input);
  await apiPost<unknown>(apiPathBuilder.attemptEvents(attemptId), validated);
}
