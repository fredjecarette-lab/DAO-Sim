import { useSyncExternalStore } from "react";

/** Who sits at the game table with you now (components/table/TableHost.tsx): opened from anywhere by their id. */
let at: string | null = null;
const subs = new Set<() => void>();
const set = (id: string | null) => {
  at = id;
  subs.forEach((f) => f());
};
export const openGameTable = (companionId: string): void => set(companionId);
export const closeGameTable = (): void => set(null);
export const useGameTable = (): string | null =>
  useSyncExternalStore(
    (f) => {
      subs.add(f);
      return () => subs.delete(f);
    },
    () => at,
    () => null
  );
