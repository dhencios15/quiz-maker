import { useMutation } from '@tanstack/react-query';
import { submitAttempt } from '../data/submit-attempt';

export const useSubmitAttempt = () => {
  return useMutation({
    mutationFn: (attemptId: number) => submitAttempt(attemptId),
  });
};
