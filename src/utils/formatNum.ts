// One way to write numbers in the UI (playtest: stones and item counts grew too long for their buttons):
// under 1,000 as they are; from 1,000 compact, 1.2K · 12.5K · 125K · 1.25M · 3.1B · 4.8T · 1.7Q. Never rounds up
// past what you have (999,999 is 999K, not 1000K). Full figures stay in aria-labels and tooltips.
const UNITS: [number, string][] = [
  [1e15, "Q"],
  [1e12, "T"],
  [1e9, "B"],
  [1e6, "M"],
  [1e3, "K"],
];

/** `fixed`: keep the decimals (1.20K) so a ticking counter does not jump in width. */
export function formatNum(n: number, opts: { fixed?: boolean } = {}): string {
  if (!Number.isFinite(n)) return "0";
  const sign = n < 0 ? "-" : "";
  const v = Math.abs(n);
  if (v < 1000) return sign + String(Math.floor(v) === v ? v : Math.floor(v));
  for (const [size, suffix] of UNITS) {
    if (v >= size) {
      const x = v / size;
      const dp = x >= 100 ? 0 : x >= 10 ? 1 : 2;
      const f = Math.floor(x * 10 ** dp) / 10 ** dp;
      const s = opts.fixed ? f.toFixed(dp) : String(Number(f.toFixed(dp)));
      return `${sign}${s}${suffix}`;
    }
  }
  return sign + String(Math.floor(v));
}
