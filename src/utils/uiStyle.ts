import { useSyncExternalStore } from "react";

/**
 * Interface style (Settings > Interface): Classic (ink and paper with gold fittings) or Sleek (a test, Dec 2026:
 * the same art, colours and motion with flat cards, a clean sans for the interface and quieter headings; owner:
 * "modern and sleek, very little clutter, text there when you want to read it"). Sets data-ui="sleek" on <html>;
 * src/sleek.css restyles under it. Stored on the device, like the theme.
 */
export const UI_STYLES = [
  { id: "classic", label: "Classic" },
  { id: "sleek", label: "Sleek" },
] as const;
export type UiStyleId = (typeof UI_STYLES)[number]["id"];

const KEY = "fated-dao:ui";

export function readUiStyle(): UiStyleId {
  try {
    const v = localStorage.getItem(KEY);
    if (UI_STYLES.some((t) => t.id === v)) return v as UiStyleId;
  } catch {
    /* storage blocked */
  }
  return "classic";
}

const EVENT = "dao-ui-style";

export function applyUiStyle(id: UiStyleId = readUiStyle()): void {
  if (id === "sleek") document.documentElement.dataset.ui = "sleek";
  else delete document.documentElement.dataset.ui;
  window.dispatchEvent(new Event(EVENT));
}

const subscribe = (cb: () => void) => {
  window.addEventListener(EVENT, cb);
  return () => window.removeEventListener(EVENT, cb);
};
const isSleekNow = () => typeof document !== "undefined" && document.documentElement.dataset.ui === "sleek";

/** True under the Sleek interface: components that lay a row out differently there (not just dress) read this. */
export const useSleek = (): boolean => useSyncExternalStore(subscribe, isSleekNow, () => false);

export function saveUiStyle(id: UiStyleId): void {
  try {
    localStorage.setItem(KEY, id);
  } catch {
    /* applies for this visit only */
  }
  applyUiStyle(id);
}
