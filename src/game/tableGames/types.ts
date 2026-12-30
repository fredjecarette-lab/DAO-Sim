/** 1 is you, 2 is the companion across the table. */
export type Side = 1 | 2;
export type Rng = () => number;
export const other = (s: Side): Side => (s === 1 ? 2 : 1);
