import { useMutation } from '@tanstack/react-query';
import {
  recordEvent,
  type RecordEventWithAttemptIdInput,
} from '../data/record-event';

export const useRecordEvent = () =>
  useMutation({
    mutationFn: (input: RecordEventWithAttemptIdInput) => recordEvent(input),
  });
