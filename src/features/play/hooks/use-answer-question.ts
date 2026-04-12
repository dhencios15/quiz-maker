import { useMutation } from '@tanstack/react-query';
import {
  answerQuestion,
  type AnswerWithAttemptIdInput,
} from '../data/answer-question';

export const useAnswerQuestion = () =>
  useMutation({
    mutationFn: (input: AnswerWithAttemptIdInput) => answerQuestion(input),
  });
