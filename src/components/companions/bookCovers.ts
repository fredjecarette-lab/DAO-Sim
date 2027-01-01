import type { Companion } from "../../types/game";
import { COMPANION_BOOKS, COMPANION_BOOK_EXTRAS } from "../../data/companionBooks";
import { artFor } from "../../data/artRegistry";
import { REALM_MAIDENS } from "../../data/throne/offices";
import { personalize } from "../../game/playerName";
import { smallArt } from "../../utils/smallArt";
import type { BookCoverProps } from "./BookOpening";

/** How a companion's book is bound: their ink, ornament and seal; a realm maiden's with her realm let into the cloth. */
export function companionCover(c: Companion): BookCoverProps {
  const design = COMPANION_BOOK_EXTRAS[c.id]?.design;
  return {
    title: personalize(COMPANION_BOOKS[c.id]?.title ?? c.name),
    ink: design?.accent ?? "#7a2318",
    motif: design?.motif,
    glyph: design?.glyph,
    painting: REALM_MAIDENS.includes(c.id) ? artFor("domains", c.homeRealmId, "mid") : undefined,
    portrait: smallArt(c.portraitUrl) ?? c.portraitUrl ?? undefined,
  };
}
