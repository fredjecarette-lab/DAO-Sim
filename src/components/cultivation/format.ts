/** Compact Qi / big-number formatting: 9,850 · 12.4K · 3.80M · 1.25B · 4.80T. */
export function formatQi(n: number): string {
  const v = Math.floor(Math.max(0, n));
  if (v < 10_000) return v.toLocaleString();
  const units: [number, string][] = [
    [1e12, "T"],
    [1e9, "B"],
    [1e6, "M"],
    [1e3, "K"],
  ];
  for (const [size, suffix] of units) {
    if (v >= size) {
      const x = v / size;
      return `${x >= 100 ? x.toFixed(0) : x >= 10 ? x.toFixed(1) : x.toFixed(2)}${suffix}`;
    }
  }
  return v.toLocaleString();
}

/** Qi per second: 1 decimal when small, compact when large. */
export function formatRate(n: number): string {
  return n < 1000 ? n.toFixed(1) : formatQi(n);
}
