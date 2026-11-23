import { startTransition } from "react";

/**
 * Instant tap feedback for taps that open something heavy (a hall screen, a world-map place):
 * mark the element pressed, let that paint, then run the heavy update as a low-priority transition.
 * Without this the browser renders the new screen before it paints anything, and the tap feels ignored.
 * `[data-tapped]` marks the element meanwhile (the maps leave it unstyled: the panel that opens is the feedback).
 */
export function tapThen(el: HTMLElement | null, run: () => void, opts: { urgent?: boolean } = {}): void {
  if (!el || typeof requestAnimationFrame === "undefined") {
    run();
    return;
  }
  el.dataset.tapped = "";
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      // Opening a sheet should happen at once (urgent); a heavy screen change can wait (transition).
      if (opts.urgent) run();
      else startTransition(run);
      window.setTimeout(() => delete el.dataset.tapped, 280);
    })
  );
}
