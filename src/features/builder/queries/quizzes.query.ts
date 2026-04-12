import { queryOptions } from '@tanstack/react-query';
import { getQuizzes } from '../data/get-quizzes';
import { quizKeys } from './quiz-keys';

export const quizzesQueryOptions = queryOptions({
  queryKey: quizKeys.lists(),
  queryFn: getQuizzes,
});
