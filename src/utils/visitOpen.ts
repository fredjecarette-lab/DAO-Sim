import { useSyncExternalStore } from "react";

/** The companion you have gone to (components/visit/VisitHost.tsx). */
let at: string | null = null;
const subs = new Set<() => void>();
const set = (x: string | null) => {
  at = x;
  subs.forEach((f) => f());
};
export const openVisit = (id: string): void => set(id);
export const closeVisit = (): void => set(null);
export const useVisit = (): string | null =>
  useSyncExternalStore(
    (f) => {
      subs.add(f);
      return () => subs.delete(f);
    },
    () => at,
    () => null
  );
