import { useSyncExternalStore } from "react";

/**
 * Colour theme (Settings > Theme): Light (rice paper), Dark (night ink) or Auto (follows the
 * phone). Sets data-theme="light" | "dark" on <html>; src/theme-dark.css and the generated
 * src/theme-dark.generated.css restyle the game under data-theme="dark". Stored on the device.
 */
export const THEMES = [
  { id: "light", label: "Light" },
  { id: "dark", label: "Dark" },
  { id: "system", label: "Auto" },
] as const;
export type ThemeId = (typeof THEMES)[number]["id"];

const KEY = "fated-dao:theme";
const media = () => (typeof window !== "undefined" && window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null);

export function readTheme(): ThemeId {
  try {
    const v = localStorage.getItem(KEY);
    if (THEMES.some((t) => t.id === v)) return v as ThemeId;
  } catch {
    /* storage blocked */
  }
  return "light";
}

const watchers = new Set<() => void>();
const watch = (f: () => void) => {
  watchers.add(f);
  return () => void watchers.delete(f);
};
/** Is the game shown dark right now? For what is painted twice (the maps). */
export const useDark = (): boolean => useSyncExternalStore(watch, () => document.documentElement.dataset.theme === "dark", () => false);

function resolved(id: ThemeId): "light" | "dark" {
  if (id === "system") return media()?.matches ? "dark" : "light";
  return id;
}

export function applyTheme(id: ThemeId = readTheme()): void {
  const mode = resolved(id);
  document.documentElement.dataset.theme = mode;
  watchers.forEach((f) => f());
  // Phone status bar and browser chrome follow the theme.
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", mode === "dark" ? "#141519" : "#241a14");
}

export function saveTheme(id: ThemeId): void {
  try {
    localStorage.setItem(KEY, id);
  } catch {
    /* applies for this visit only */
  }
  applyTheme(id);
}

/** Auto: re-apply when the phone switches between light and dark. */
export function watchSystemTheme(): void {
  media()?.addEventListener?.("change", () => {
    if (readTheme() === "system") applyTheme("system");
  });
}
