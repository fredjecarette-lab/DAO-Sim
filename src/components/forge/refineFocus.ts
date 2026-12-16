// A piece to open the Forge's Refinery on (the Bag's “Refine at the Forge ›”): set before the jump, taken once.
let pending: string | null = null;

export const focusRefine = (uid: string) => {
  pending = uid;
};

export const takeRefineFocus = (): string | null => {
  const uid = pending;
  pending = null;
  return uid;
};
