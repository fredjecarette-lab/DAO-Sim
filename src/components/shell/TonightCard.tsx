import React from "react";
import { artFor } from "../../data/artRegistry";
import { shortName } from "../../data/domains";
import { CONCORD_SCENES } from "../../data/concord";
import { friendOf } from "../../data/tables/friends";
import { maidenRealm, tableDress, tableSeat } from "../../game/gameTable";
import { PASTIME } from "../../game/pastimes";
import { personalize } from "../../game/playerName";
import { seasonNow } from "../../game/seasons";
import { nextPetition } from "../../game/throne";
import type { Tonight } from "../../game/tonight";
import type { GameState } from "../../types/game";
import { sceneArt } from "../concord/concordView";
import { CastFaces, castNames, PartBeads, placeArt } from "../reign/reignView";
import { visitOf } from "../../data/visits";
import { favourNow, visitScene } from "../../game/visits";
import { undertakingNow } from "../../game/undertakings";
import { ChapterBeads, underArt, underStatus } from "../undertakings/undertakingView";
import { TieBeads, waitsLine } from "../ties/tieView";
import { CARD_EYE, CARD_FACE, TableFigure } from "../table/TableFigure";
import { cx } from "../ui";

/** What a suggestion shows: its painting, whose it is, and in a word or two what waits there. */
function view(game: GameState, x: Tonight, now: number) {
  const c = "companionId" in x ? game.companions.find((k) => k.id === x.companionId) : undefined;
  if (x.kind === "tale") {
    const { tale: t, part } = x.tale;
    return { art: placeArt((t.parts[part].place ?? t.place).art, "mid"), title: t.title, sub: part ? castNames(game, t) : t.hook, cast: t.cast, told: part };
  }
  if (x.kind === "tie") {
    const { step, waits, tie, at } = x.tie;
    const k = game.companions.find((q) => q.id === step.who)!;
    const d = tableDress(game, k, now, tableSeat(game, k.id));
    return { art: placeArt(step.place.art, "mid"), title: waitsLine(game, x.tie), sub: waits ? step.wait : tie.hook, faces: waits, tie: { tie, at }, figure: { url: d.url, cut: d.slot ? `${k.id}_${d.slot}` : undefined, name: k.name } };
  }
  if (x.kind === "undertaking" && c) {
    const u = undertakingNow(game, c.id)!;
    const d = tableDress(game, c, now, tableSeat(game, c.id));
    return { art: underArt(u), title: u.u.title, sub: underStatus(u, now), glyph: u.u.thing.glyph, figure: { url: d.url, cut: d.slot ? `${c.id}_${d.slot}` : undefined, name: c.name }, beads: u };
  }
  if (x.kind === "concord") {
    const s = CONCORD_SCENES.find((k) => k.id === x.sceneId)!;
    return { art: sceneArt(s.id, true) ?? artFor("throne", "hall", "mid"), title: s.title, sub: s.place, cast: s.members.slice(0, 3) };
  }
  if (x.kind === "petition") return { art: artFor("throne", "hall", "mid"), title: "An audience", sub: nextPetition(game)?.title ?? "They wait in the hall" };
  const d = c && tableDress(game, c, now, tableSeat(game, c.id));
  const figure = c && d ? { url: d.url, cut: d.slot ? `${c.id}_${d.slot}` : undefined, name: c.name } : undefined;
  if (x.kind === "visit" && c) {
    const f = favourNow(game, c.id);
    const w = visitOf(c.id)!;
    return { art: placeArt((visitScene(game, c.id, now)?.place ?? w.home).art, "mid"), title: f?.ready ? f.f.title : `Look in on ${shortName(c.name)}`, sub: f?.ready ? f.f.bring : w.home.name, glyph: f?.ready ? f.f.glyph : "訪", figure };
  }
  const p = x.kind === "pastime" ? friendOf(x.companionId)?.pastime : undefined;
  const realm = c && maidenRealm(c.id);
  return {
    art: realm ? artFor("realmhall", `${realm}_hall`, "mid") : artFor("seasons", seasonNow().season, "mid"),
    title: p ? p.title : `A game with ${shortName(c?.name ?? "")}`,
    sub: p ? `${shortName(c?.name ?? "")} · ${p.place}` : "She has kept the table laid",
    glyph: p ? PASTIME[p.kind].glyph : "棋",
    figure,
  };
}

/** One thing for today on the Abode (game/tonight.ts): tap it, or turn it over for another. */
export const TonightCard: React.FC<{ game: GameState; deck: Tonight[]; onOpen: (x: Tonight) => void; onAnother: (x: Tonight) => void }> = ({ game, deck, onOpen, onAnother }) => {
  const x = deck[0];
  if (!x) return null;
  const now = Date.now();
  const v = view(game, x, now);
  const c = "companionId" in x ? game.companions.find((k) => k.id === x.companionId) : undefined;
  const hour = new Date(now).getHours();
  return (
    <section aria-label="For today" className="tn-card relative mb-4 overflow-hidden">
      <button type="button" onClick={() => onOpen(x)} className="pressable relative block w-full text-left">
        <span key={x.key} className="tn-in relative block min-h-[156px]">
          <span aria-hidden className="absolute inset-0 overflow-hidden bg-[#1a1310]">
            {v.art && <img src={v.art} alt="" decoding="async" className="tn-paint h-full w-full object-cover" />}
            <span className="tn-shade absolute inset-0" />
          </span>
          {v.figure && <TableFigure url={v.figure.url} cut={v.figure.cut} alt={v.figure.name} at={0.77} share={CARD_FACE} eyeAt={CARD_EYE} className="absolute inset-0" />}
          <span className={cx("relative flex min-h-[156px] flex-col justify-end p-3.5 pt-[62px]", v.figure ? "max-w-[60%]" : "max-w-[82%]")}>
            <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#e8c069]">
              {x.kind === "undertaking" ? shortName(c?.name ?? "") : x.kind === "tie" ? x.tie.tie.title : x.kind === "tale" ? (v.told ? "The tale goes on" : "A tale begins") : hour >= 17 || hour < 5 ? "Tonight" : "Today"}
            </span>
            <span className="mt-0.5 block font-heading text-[19px] leading-tight text-white">{personalize(v.title)}</span>
            <span className="mt-1 line-clamp-2 text-[12.5px] leading-snug text-white/85">{personalize(v.sub)}</span>
            {"beads" in v && v.beads && <ChapterBeads x={v.beads} className="mt-2" />}
            {"tie" in v && v.tie && <TieBeads tie={v.tie.tie} at={v.tie.at} className="mt-2" />}
            {x.kind === "tale" && <PartBeads told={v.told ?? 0} className="mt-2" />}
          </span>
        </span>
      </button>
      {/* The seal and the way to another, along the top: the figure on the right stays uncovered. */}
      <div className="pointer-events-none absolute left-3.5 top-3.5 z-[2] flex items-center gap-2">
        {v.cast ? <CastFaces game={game} ids={v.cast} size={38} /> : "faces" in v && v.faces ? <CastFaces game={game} ids={[v.faces]} size={38} /> : "glyph" in v && v.glyph ? <span aria-hidden className="grid h-9 w-9 place-items-center rounded-full round-jade font-heading text-[18px] leading-none">{v.glyph}</span> : null}
        {deck.length > 1 && (
          // A word, not an arrow going round: that read as a refresh (owner, 31 Dec 2026).
          <button type="button" onClick={() => onAnother(x)} className="tn-other pressable pointer-events-auto inline-flex min-h-[36px] items-center rounded-full px-3.5 text-[12px] font-semibold text-white">
            Something else
          </button>
        )}
      </div>
    </section>
  );
};
