import { useDebouncedCallback } from '@mantine/hooks';
import { useWindowEvent } from '@mantine/hooks';
import { useQuizSessionStore } from '../store/quiz-session.store';
import { useRecordEvent } from './use-record-event';

const DEBOUNCE_MS = 1000;

export function useFocusTracking(attemptId: number) {
  const incrementEvent = useQuizSessionStore((s) => s.incrementEvent);
  const { mutate: recordEvent } = useRecordEvent();

  const handleTabSwitch = useDebouncedCallback(() => {
    incrementEvent('tabSwitches');
    recordEvent({ attemptId, input: { event: 'tab_switch' } });
  }, DEBOUNCE_MS);

  const handlePaste = useDebouncedCallback(() => {
    incrementEvent('pastes');
    recordEvent({ attemptId, input: { event: 'paste' } });
  }, DEBOUNCE_MS);

  useWindowEvent('visibilitychange', () => {
    if (document.hidden) {
      handleTabSwitch();
    }
  });

  useWindowEvent('paste', () => {
    handlePaste();
  });
}
