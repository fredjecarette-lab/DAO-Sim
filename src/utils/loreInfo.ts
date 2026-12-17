// A name in the story, a book or a talk opens its glossary entry (game/glossary.ts); the one sheet
// (shell/LoreSheet.tsx, mounted in App) listens. Items go to the item sheet instead (utils/itemInfo.ts).

type Listener = (id: string) => void;
let listener: Listener | null = null;

export function openLore(id: string): void {
  listener?.(id);
}

/** The sheet's hook-up; returns the unhook. */
export function listenLore(fn: Listener): () => void {
  listener = fn;
  return () => {
    if (listener === fn) listener = null;
  };
}
