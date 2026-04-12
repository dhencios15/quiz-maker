import { queryOptions } from '@tanstack/react-query';

import { getQuiz } from '../data/get-quiz';
import { quizKeys } from './quiz-keys';

export const quizQueryOptions = (id: number) =>
  queryOptions({
    queryKey: quizKeys.detail(id),
    queryFn: () => getQuiz(id),
  });
