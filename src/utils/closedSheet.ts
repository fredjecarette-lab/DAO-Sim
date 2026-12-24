/** For `memo`: a window that stays closed has nothing to redraw. App re-renders every game tick, and closed
 *  sheets still rebuilt their whole contents each time (the glossary, the item finder, the throne hall…), which
 *  cost long frames on the phone while a craft or gathering scene played. Opening, closing (its exit keeps the
 *  last contents) and anything inside an open one render as before. */
export function skipWhileClosed<P extends { open: boolean }>(prev: Readonly<P>, next: Readonly<P>): boolean {
  return !prev.open && !next.open;
}
