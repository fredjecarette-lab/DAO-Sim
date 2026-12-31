import { useSyncExternalStore } from "react";

/** The story between two of your people on screen (components/ties/TieHost.tsx): the step in hand, or the whole of it read again. */
export interface OpenTie {
  id: string;
  again: boolean;
}
let at: OpenTie | null = null;
const subs = new Set<() => void>();
const set = (x: OpenTie | null) => {
  at = x;
  subs.forEach((f) => f());
};
export const openTie = (id: string, again = false): void => set({ id, again });
export const closeTie = (): void => set(null);
export const useTie = (): OpenTie | null =>
  useSyncExternalStore(
    (f) => {
      subs.add(f);
      return () => subs.delete(f);
    },
    () => at,
    () => null
  );
