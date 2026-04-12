import { useMutation, useQueryClient } from '@tanstack/react-query';
import { startAttempt, type StartAttemptInput } from '../data/start-attempt';

export const useStartAttempt = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: StartAttemptInput) => startAttempt(input),
    onSuccess: (attempt) => {
      //   queryClient.setQueryData(playKeys.attempt(attempt.id), attempt);
    },
  });
};
