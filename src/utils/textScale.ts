/**
 * Reading size (Settings > Text size). One number, `--ts` on <html>, multiplies every font size
 * written as a Tailwind pixel class (`text-[12px]`) and the named sizes (`text-sm` …): see the
 * "Reading size" block at the end of index.css. Layout spacing and images stay as they are.
 * Stored on the device, not in the save, because it belongs to the screen, not the playthrough.
 */
export const TEXT_SCALES = [
  { id: "small", label: "Small", scale: 0.92 },
  { id: "normal", label: "Normal", scale: 1 },
  { id: "large", label: "Large", scale: 1.1 },
  { id: "larger", label: "Larger", scale: 1.22 },
] as const;
export type TextScaleId = (typeof TEXT_SCALES)[number]["id"];

const KEY = "fated-dao:text-scale";

export function readTextScale(): TextScaleId {
  try {
    const v = localStorage.getItem(KEY);
    if (TEXT_SCALES.some((s) => s.id === v)) return v as TextScaleId;
  } catch {
    /* storage blocked: default size */
  }
  return "normal";
}

export function applyTextScale(id: TextScaleId = readTextScale()): void {
  const s = TEXT_SCALES.find((t) => t.id === id)?.scale ?? 1;
  document.documentElement.style.setProperty("--ts", String(s));
}

export function saveTextScale(id: TextScaleId): void {
  try {
    localStorage.setItem(KEY, id);
  } catch {
    /* storage blocked: applies for this visit only */
  }
  applyTextScale(id);
}
