import { useSyncExternalStore } from "react";

/** What is on screen of an undertaking (components/undertakings/UndertakingHost.tsx): its page, the scene in hand, the making, the whole of it read again, or the choice of a craft to work at together. */
export interface OpenUndertaking {
  id: string;
  show: "page" | "scene" | "make" | "again" | "work";
}
let at: OpenUndertaking | null = null;
const subs = new Set<() => void>();
const set = (x: OpenUndertaking | null) => {
  at = x;
  subs.forEach((f) => f());
};
export const openUndertaking = (id: string, show: OpenUndertaking["show"] = "page"): void => set({ id, show });
export const closeUndertaking = (): void => set(null);
export const useUndertaking = (): OpenUndertaking | null =>
  useSyncExternalStore(
    (f) => {
      subs.add(f);
      return () => subs.delete(f);
    },
    () => at,
    () => null
  );
