import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { holdSceneCover, registerWindowLayer } from "../../utils/windowNav";

/** How long a scene takes to leave (`.anim-scene-out`, index.css). */
const SCENE_OUT_MS = 280;

/**
 * One entrance and one exit for every full-screen scene (a talk, Free talk, a realm's hall, a campaign, the Concord,
 * an oath, the lightbox): it rises 26 px into place (420 ms, EASE_GLIDE; `.anim-window-rise`) and leaves with a short
 * fade and drop (`.anim-scene-out`); ParchmentDialog's full-screen scenes move the same way. While it is open it counts
 * as a window layer and covers the page beneath (utils/windowNav.ts › holdSceneCover); the cover lifts as it starts
 * to leave, so its exit shows the page.
 *
 * Put `sceneClass` on the scene's root and close through `leave` (it plays the exit, then calls onClose once).
 * `active`: for a scene that stays mounted and shows only sometimes. `kind: "still"` for a card that leaves the page
 * in view behind its veil (its loops pause, the page stays drawn).
 */
export function useSceneLayer(
  onClose: () => void,
  opts: { active?: boolean; kind?: "cover" | "still" } = {}
): { sceneClass: string; leaving: boolean; leave: () => void } {
  const { active = true, kind = "cover" } = opts;
  const [leaving, setLeaving] = useState(false);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useLayoutEffect(() => (active ? registerWindowLayer() : undefined), [active]);
  useLayoutEffect(() => (active && !leaving ? holdSceneCover(kind) : undefined), [active, leaving, kind]);
  // Opened again (a scene that stays mounted): it rises in afresh.
  useEffect(() => {
    if (!active) setLeaving(false);
  }, [active]);
  useEffect(() => () => clearTimeout(timer.current), []);
  const leave = useCallback(() => {
    if (timer.current !== undefined) return;
    const still = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (still) {
      closeRef.current();
      return;
    }
    setLeaving(true);
    timer.current = setTimeout(() => {
      timer.current = undefined;
      closeRef.current();
      // A scene that stays mounted after its close (the next moment takes its place) must not stay faded out.
      setLeaving(false);
    }, SCENE_OUT_MS);
  }, []);
  return { sceneClass: leaving ? "anim-scene-out" : "anim-window-rise", leaving, leave };
}
