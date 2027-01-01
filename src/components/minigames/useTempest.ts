import { useLayoutEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { Tempest, type TempestKind, tempestFailed, tempestWorks } from "../../fx/tempest";

/** One over each scene, kept while it passes from the gathering to the trial itself. */
const over = new WeakMap<Element, { storm: Tempest; going: number }>();

/** The live heaven of a tribulation (fx/tempest.ts) about `stage`. `live` false: draw the still pieces instead. */
export function useTempest(kind: TempestKind, stage: React.RefObject<Element | null>): { live: boolean; storm: React.RefObject<Tempest | null> } {
  const reduce = useReducedMotion();
  const [live, setLive] = useState(() => !reduce && tempestWorks());
  const storm = useRef<Tempest | null>(null);
  useLayoutEffect(() => {
    const el = stage.current;
    const root = el?.closest<HTMLElement>('[role="dialog"]');
    if (!live || !el || !root) return;
    let held = over.get(root);
    if (held && held.storm.kind === kind) {
      window.clearTimeout(held.going);
      held.storm.around(el);
    } else {
      const made = Tempest.raise(kind, root, el);
      if (!made) {
        tempestFailed();
        setLive(false);
        return;
      }
      over.set(root, (held = { storm: made, going: 0 }));
    }
    const mine = held;
    storm.current = mine.storm;
    return () => {
      storm.current = null;
      mine.going = window.setTimeout(() => {
        over.delete(root);
        mine.storm.clear();
      }, 120);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kind, live]);
  return { live, storm };
}
