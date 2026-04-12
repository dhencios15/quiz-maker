import { apiPathBuilder } from '@/constant/api-path';
import { apiPost } from '@/lib/api-client';
import type { Result } from '@/types/result';

export async function submitAttempt(attemptId: number): Promise<Result> {
  const response = await apiPost<Result>(
    apiPathBuilder.attemptSubmit(attemptId),
    undefined,
  );
  return response;
}
