import { useCallback, useEffect, useRef, useState } from 'react';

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

function computeRemaining(
  startedAt: string,
  timeLimitSeconds: number,
): number {
  const elapsed = (Date.now() - new Date(startedAt).getTime()) / 1000;
  return Math.max(0, Math.floor(timeLimitSeconds - elapsed));
}

export function useQuizTimer({
  startedAt,
  timeLimitSeconds,
  onTimeUp,
}: UseQuizTimerInput): UseQuizTimerReturn {
  const hasNoTimer = !timeLimitSeconds;
  const [timeRemaining, setTimeRemaining] = useState<number | null>(() =>
    hasNoTimer ? null : computeRemaining(startedAt, timeLimitSeconds),
  );
  const hasFiredRef = useRef(false);

  const isTimedOut = timeRemaining !== null && timeRemaining <= 0;
  const isTimerWarning =
    timeRemaining !== null &&
    timeRemaining > 0 &&
    timeRemaining <= WARNING_THRESHOLD_SECONDS;

  const stableOnTimeUp = useCallback(onTimeUp, [onTimeUp]);

  useEffect(() => {
    if (hasNoTimer) return;
    const id = setInterval(() => {
      setTimeRemaining(computeRemaining(startedAt, timeLimitSeconds));
    }, 1000);
    return () => clearInterval(id);
  }, [startedAt, timeLimitSeconds, hasNoTimer]);

  useEffect(() => {
    if (isTimedOut && !hasFiredRef.current) {
      hasFiredRef.current = true;
      stableOnTimeUp();
    }
  }, [isTimedOut, stableOnTimeUp]);

  return { timeRemaining, isTimedOut, isTimerWarning };
}
