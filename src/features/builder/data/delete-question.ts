import { apiPathBuilder } from '@/constant/api-path';
import { apiDelete } from '@/lib/api-client';

export async function deleteQuestion(questionId: number): Promise<void> {
  await apiDelete(apiPathBuilder.questionById(questionId));
}
