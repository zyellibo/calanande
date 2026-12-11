import { useSyncExternalStore } from 'react';

const emptySubscribe = () => () => undefined;

/** Returns `true` after client hydration without calling `setState` inside `useEffect`. */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}
