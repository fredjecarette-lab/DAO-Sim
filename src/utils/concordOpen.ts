import { useSyncExternalStore } from "react";

/** The Concord of Thrones' hall over the Realms (ExpeditionsView): opened there, or from the Abode's suggestion. */
let open = false;
const subs = new Set<() => void>();
export const setConcordHall = (v: boolean): void => {
  open = v;
  subs.forEach((f) => f());
};
export const useConcordHall = (): boolean =>
  useSyncExternalStore(
    (f) => {
      subs.add(f);
      return () => subs.delete(f);
    },
    () => open,
    () => false
  );
