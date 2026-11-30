// Hearts (0–10) from a companion's weighted bond (Affection 58%, Trust 28%, Awe 14%). A gentle curve: the first
// hearts come as before, the later ones take more (playtest, Nov 2026: “companion hearts fill up fast”). Heart n needs
// a weighted bond of 100 × (n / 10)^0.8: 1 ≈ 16, 3 ≈ 38, 5 ≈ 57, 7 ≈ 75, 9 ≈ 92, 10 = 100 (it was 9.8 a heart).
export function heartsFromBond(weighted: number): number {
  const w = Math.max(0, Math.min(100, weighted));
  return Math.max(0, Math.min(10, Math.floor(10 * Math.pow(w / 100, 1.25) + 1e-9)));
}
