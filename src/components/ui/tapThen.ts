import { startTransition } from "react";

/**
 * Instant tap feedback for taps that open something heavy (a hall screen, a world-map place):
 * mark the element pressed, let that paint, then run the heavy update as a low-priority transition.
 * Without this the browser renders the new screen before it paints anything, and the tap feels ignored.
 * Style the pressed look with `[data-tapped]`.
 */
export function tapThen(el: HTMLElement | null, run: () => void): void {
  if (!el || typeof requestAnimationFrame === "undefined") {
    run();
    return;
  }
  el.dataset.tapped = "";
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      startTransition(run);
      window.setTimeout(() => delete el.dataset.tapped, 280);
    })
  );
}
