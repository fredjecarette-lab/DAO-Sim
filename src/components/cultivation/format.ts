import { formatNum } from "../../utils/formatNum";
/** Compact Qi / big-number formatting with fixed decimals (ticking counters): 985 · 1.20K · 12.4K · 3.80M · 1.25B. */
export function formatQi(n: number): string {
  return formatNum(Math.floor(Math.max(0, n)), { fixed: true });
}

/** Qi per second: 1 decimal when small, compact when large. */
export function formatRate(n: number): string {
  return n < 1000 ? n.toFixed(1) : formatQi(n);
}
