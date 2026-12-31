import { holdHeavyWork } from "../../utils/motionBusy";
import { useLayoutEffect, useState, type RefObject } from "react";

/**
 * Holds a window back until what it opens with is ready: the pictures in its first screenful loaded and
 * decoded, and the fonts its text needs. Then it slides or rises in complete, instead of opening blank
 * and having its pictures and lettering pop in a moment later (playtest, Nov 2026: "some pop in, some
 * windows flickering on opening").
 *
 * Returns false until then, at most `maxMs` (a picture that takes longer simply fades in as before,
 * see DaoImg). A window whose pictures are already decoded is ready on the next frame. While waiting,
 * the window root carries `data-window-wait`: DaoImg then shows a picture that arrives meanwhile
 * without its own fade (the window's entrance is the fade).
 *
 * Use it in the component that mounts with the window (inside AnimatePresence), with a ref on the
 * window's root element; or pass `active` for a component that stays mounted and shows its window
 * only sometimes (it waits again on every opening).
 */
export function useWindowReady(ref: RefObject<HTMLElement | null>, opts: { active?: boolean; maxMs?: number } = {}): boolean {
  const { active = true, maxMs = 260 } = opts;
  const [ready, setReady] = useState(false);
  useLayoutEffect(() => {
    if (!active) {
      setReady(false);
      return;
    }
    const root = ref.current;
    if (!root) {
      setReady(true);
      return;
    }
    let done = false;
    let timer = 0;
    const finish = () => {
      if (done) return;
      done = true;
      window.clearTimeout(timer);
      root.removeAttribute("data-window-wait");
      // The slide in is not to share the phone with the game's own tick (utils/motionBusy.ts).
      holdHeavyWork(560);
      setReady(true);
    };
    root.setAttribute("data-window-wait", "");
    // The first screenful only: a long list further down may keep loading as it scrolls into view.
    // (Measured relative to the root, so a window parked below the screen still counts.)
    const box = root.getBoundingClientRect();
    const reach = Math.max(box.height, window.innerHeight);
    const imgs = Array.from(root.querySelectorAll("img")).filter((img) => {
      const r = img.getBoundingClientRect();
      return r.width > 1 && r.height > 1 && r.top - box.top < reach && r.bottom > box.top;
    });
    const waits = imgs.map((img) => {
      // A lazy picture in a window that's still off-screen wouldn't start loading on its own.
      if (img.loading === "lazy") img.loading = "eager";
      const loaded =
        img.complete && img.naturalWidth > 0
          ? Promise.resolve()
          : new Promise<void>((res) => {
              img.addEventListener("load", () => res(), { once: true });
              img.addEventListener("error", () => res(), { once: true });
            });
      return loaded.then(() => (img.decode ? img.decode().catch(() => undefined) : undefined));
    });
    // Laying the text out (the measuring above) has asked for any font subsets it needs.
    const fonts = document.fonts && document.fonts.status === "loading" ? document.fonts.ready : null;
    if (!waits.length && !fonts) {
      finish();
      return;
    }
    timer = window.setTimeout(finish, maxMs);
    void Promise.all([...waits, fonts]).then(finish);
    return () => {
      done = true;
      window.clearTimeout(timer);
    };
    // Runs once per opening.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);
  return ready;
}
