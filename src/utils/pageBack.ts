// The pages inside a tab (a companion, a hall, a skill, a city) go back with their BackLink; Android's back button
// should do the same rather than send the app to the background (utils/nativeApp.ts). Each mounted BackLink registers
// here; the back button takes the newest one that is on screen.
type Entry = { el: () => HTMLElement | null; back: () => void };
const stack: Entry[] = [];

export function registerPageBack(entry: Entry): () => void {
  stack.push(entry);
  return () => {
    const i = stack.indexOf(entry);
    if (i >= 0) stack.splice(i, 1);
  };
}

/** Go back from the innermost page on screen; false when there is none (a tab's own top level). */
export function pageBack(): boolean {
  for (let i = stack.length - 1; i >= 0; i--) {
    const el = stack[i].el();
    // A page kept alive in a tab you're not on has no layout box: skip it.
    if (el && el.isConnected && el.getClientRects().length > 0) {
      stack[i].back();
      return true;
    }
  }
  return false;
}
