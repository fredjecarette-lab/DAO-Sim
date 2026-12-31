import { useSyncExternalStore } from "react";

/** The Tale of the Reign on screen (components/reign/ReignTaleHost.tsx): the part being told, or one already told, read again. */
export interface OpenTale {
  id: string;
  again: boolean;
}
let at: OpenTale | null = null;
const subs = new Set<() => void>();
const set = (x: OpenTale | null) => {
  at = x;
  subs.forEach((f) => f());
};
export const openReignTale = (id: string, again = false): void => set({ id, again });
export const closeReignTale = (): void => set(null);
export const useReignTale = (): OpenTale | null =>
  useSyncExternalStore(
    (f) => {
      subs.add(f);
      return () => subs.delete(f);
    },
    () => at,
    () => null
  );
