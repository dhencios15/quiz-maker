import { useMutation } from '@tanstack/react-query';
import { startAttempt, type StartAttemptInput } from '../data/start-attempt';

export const useStartAttempt = () => {
  return useMutation({
    mutationFn: (input: StartAttemptInput) => startAttempt(input),
  });
};
