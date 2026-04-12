import { useCallback, useEffect, useRef, useState } from 'react';
import { useInterval } from '@mantine/hooks';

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
  let dateStr = startedAt;
  if (!dateStr.endsWith('Z') && !dateStr.includes('+')) {
    dateStr += 'Z';
  }
  const elapsed = (Date.now() - new Date(dateStr).getTime()) / 1000;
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
  const isTimedOut = timeRemaining !== null && timeRemaining <= 0;
  const isTimerWarning =
    timeRemaining !== null &&
    timeRemaining > 0 &&
    timeRemaining <= WARNING_THRESHOLD_SECONDS;

  // Keep onTimeUp ref current every render so the stable callback below
  // always calls the latest version without needing it as a dep.
  const onTimeUpRef = useRef(onTimeUp);
  useEffect(() => {
    onTimeUpRef.current = onTimeUp;
  });

  // Truly stable — never changes identity, so the isTimedOut effect below
  // only re-runs when isTimedOut changes, not on every handleSubmit recreation.
  const stableOnTimeUp = useCallback(() => {
    onTimeUpRef.current();
  }, []);

  const timer = useInterval(() => {
    setTimeRemaining(computeRemaining(startedAt, timeLimitSeconds as number));
  }, 1000);

  useEffect(() => {
    if (!hasNoTimer) {
      timer.start();
    }
    return timer.stop;
  }, [hasNoTimer, timer]);

  // Track the previous timeRemaining so we can distinguish between:
  //   - already expired on mount  (prevTimeRemainingRef = null) → show modal but no auto-submit
  //   - naturally counted down to 0 during the session → auto-submit
  const prevTimeRemainingRef = useRef<number | null>(null);
  const hasFiredRef = useRef(false);

  useEffect(() => {
    const prevWasPositive =
      prevTimeRemainingRef.current !== null && prevTimeRemainingRef.current > 0;
    if (isTimedOut && !hasFiredRef.current && prevWasPositive) {
      hasFiredRef.current = true;
      stableOnTimeUp();
    }
  }, [isTimedOut, stableOnTimeUp]);

  // Must run AFTER the isTimedOut effect so the check above sees the old value.
  useEffect(() => {
    prevTimeRemainingRef.current = timeRemaining;
  });

  return { timeRemaining, isTimedOut, isTimerWarning };
}
