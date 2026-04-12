import { useWindowEvent } from '@mantine/hooks';

export function useBeforeUnload(isActive: boolean) {
  useWindowEvent('beforeunload', (event) => {
    if (isActive) {
      event.preventDefault();
    }
  });
}
