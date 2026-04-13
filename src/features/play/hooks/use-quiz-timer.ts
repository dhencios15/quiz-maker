import { useInterval } from '@mantine/hooks';
import dayjs from 'dayjs';
import { useEffect, useRef, useState } from 'react';

type UseQuizTimerInput = {
  startedAt: string;
  timeLimitSeconds: number | null | undefined;
  onTimeUp: () => void;
};

type UseQuizTimerReturn = {
  timeRemaining: number | null;
  isTimedOut: boolean;
  isTimerWarning: boolean;
};

const WARNING_THRESHOLD_SECONDS = 60;

function computeRemaining(startedAt: string, timeLimitSeconds: number): number {
  const isUTC = startedAt.endsWith('Z') || startedAt.includes('+');
  const normalizedStart = isUTC ? startedAt : `${startedAt}Z`;
  const safeDateStr = normalizedStart.replace(' ', 'T');

  const elapsedSeconds = dayjs().diff(dayjs(safeDateStr), 'second');
  return Math.max(0, timeLimitSeconds - elapsedSeconds);
}

export function useQuizTimer({
  startedAt,
  timeLimitSeconds,
  onTimeUp,
}: UseQuizTimerInput): UseQuizTimerReturn {
  const hasTimer = typeof timeLimitSeconds === 'number' && timeLimitSeconds > 0;

  const wasExpiredOnMount = useRef<boolean>(
    hasTimer ? computeRemaining(startedAt, timeLimitSeconds) <= 0 : false,
  );
  const hasFiredTimeUp = useRef<boolean>(false);

  const onTimeUpRef = useRef(onTimeUp);
  useEffect(() => {
    onTimeUpRef.current = onTimeUp;
  }, [onTimeUp]);

  const [timeRemaining, setTimeRemaining] = useState<number | null>(() =>
    hasTimer ? computeRemaining(startedAt, timeLimitSeconds) : null,
  );

  const isTimedOut = timeRemaining !== null && timeRemaining <= 0;
  const isTimerWarning =
    timeRemaining !== null &&
    timeRemaining > 0 &&
    timeRemaining <= WARNING_THRESHOLD_SECONDS;

  // 1. Destructure start and stop. The callback is now purely for updating time.
  const { start, stop } = useInterval(() => {
    setTimeRemaining(computeRemaining(startedAt, timeLimitSeconds as number));
  }, 1000);

  // 2. Manage the Interval Lifecycle via Side Effects
  useEffect(() => {
    // If no timer or already expired before they even loaded the page, do nothing.
    if (!hasTimer || wasExpiredOnMount.current) return;

    if (!isTimedOut) {
      start(); // Run while time is remaining
    } else {
      stop(); // Halt the exact second it hits 0
    }

    // Cleanup when component unmounts
    return stop;
  }, [hasTimer, isTimedOut, start, stop]);

  // 3. Fire the Time Up Event
  useEffect(() => {
    if (isTimedOut && !wasExpiredOnMount.current && !hasFiredTimeUp.current) {
      hasFiredTimeUp.current = true;
      onTimeUpRef.current();
    }
  }, [isTimedOut]);

  return { timeRemaining, isTimedOut, isTimerWarning };
}
