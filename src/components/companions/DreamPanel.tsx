// “Her dream” on her page (and at a realm sovereign's court): the life after max affection (game/dreams.ts). She
// tells you her dream, then five chapters each ask something real of you; each plays as a full-screen scene, and
// the fifth ends on the celebration: her own painting, the court's toasts and the lasting gift to the sect.
import React, { useState } from "react";
import { showWhereToFind } from "../../data/itemSources";
import type { Companion, GameState } from "../../types/game";
import { Button, Panel, ScrollHeader } from "../ui";
import { ReqChip, TapClamp } from "./shared";
import { useSleek } from "../../utils/uiStyle";
import { sceneText } from "../ui/SceneText";
import { WeddingPages, type WeddingPage } from "./WeddingPages";
import { artFor } from "../../data/artRegistry";
import { COMPANION_ART_SETS } from "../../data/companionIllustrations";
import { BUILDINGS, REALMS } from "../../data/gameData";
import { DREAM_TOASTS } from "../../data/dreams/court";
import { personalize } from "../../game/playerName";
import { formatDuration } from "../../data/timedActions";
import { boonText, dreamLockHint, dreamNeed, dreamProgress, dreamReady, getDream } from "../../game/dreams";
import type { Dream } from "../../data/dreams/types";

const BUILDING_NAMES = Object.fromEntries(BUILDINGS.map((b) => [b.id, b.name]));
const REALM_NAMES = REALMS.map((r) => r.name);

/** The painting of the day her dream comes true (art/gemini/dreams/<id>), else her fifth bond scene. */
export const dreamArt = (c: Companion) =>
  artFor("dreams", c.id) ?? artFor("milestones", `${c.id}_m5`) ?? COMPANION_ART_SETS[c.id]?.at(-1) ?? c.portraitUrl;
/** Her bond scenes in turn (until the dream's own paintings exist). */
const bondArt = (c: Companion, i: number) =>
  artFor("milestones", `${c.id}_m${(i % 5) + 1}`) ?? COMPANION_ART_SETS[c.id]?.[i % Math.max(1, COMPANION_ART_SETS[c.id]?.length ?? 1)] ?? c.portraitUrl;
/** A chapter's painting (art/gemini/dreams/<id>_ch1…5), else one of her bond scenes. */
const chapterArt = (c: Companion, i: number) => artFor("dreams", `${c.id}_ch${i + 1}`) ?? bondArt(c, i);
/** The evening she tells you her dream (art/gemini/dreams/<id>_told). */
const toldArt = (c: Companion) => artFor("dreams", `${c.id}_told`) ?? bondArt(c, 4);

function toasts(game: GameState, c: Companion) {
  const others = game.companions
    .filter((x) => x.id !== c.id && x.recruited)
    .sort((a, b) => b.affection - a.affection)
    .slice(0, 3);
  let h = 0;
  for (const ch of c.id) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return others.map((o, i) => ({
    name: o.name,
    text: personalize(DREAM_TOASTS[(h + i * 3) % DREAM_TOASTS.length].split("{speaker}").join(o.name).split("{her}").join(c.name)),
  }));
}

export function celebrationPage(game: GameState, c: Companion, d: Dream): WeddingPage {
  const t = toasts(game, c);
  return {
    title: d.celebration.title,
    stage: "wedding",
    art: dreamArt(c),
    glyph: d.celebration.glyph,
    text: personalize(d.celebration.scene),
    extra: (
      <div className="mt-4 space-y-2">
        {t.map((x) => (
          <div key={x.name} className="rounded-md bg-paper-4 px-3 py-2">
            <p className="text-[13.5px] leading-relaxed text-ink">{sceneText(x.text, "text-ink-3")}</p>
          </div>
        ))}
        <p className="pt-1 text-center text-[12px] font-semibold text-gold">
          {d.celebration.boonLabel} · {boonText(d)}, for good
        </p>
      </div>
    ),
  };
}

export const DreamPanel: React.FC<{
  game: GameState;
  c: Companion;
  now: number;
  onTell: (id: string) => void;
  onAdvance: (id: string) => void;
  /** At her court: say so when a chapter needs you there. */
  atCourt?: boolean;
  /** At her court: her paper and her frame (DomainCourtPanel's short cards). */
  className?: string;
  frame?: React.ReactNode;
}> = ({ game, c, now, onTell, onAdvance, className, frame }) => {
  const [pages, setPages] = useState<{ list: WeddingPage[]; done: string } | null>(null);
  const sleek = useSleek();
  const d = getDream(c.id);
  if (!d || c.gender !== "female") return null;
  const p = dreamProgress(game, c.id);
  const scene = pages && <WeddingPages c={c} pages={pages.list} doneLabel={pages.done} onClose={() => setPages(null)} />;

  if (!p.told) {
    const lock = dreamLockHint(game, c);
    // Nothing to show until her tale is told: the dream is near only then (audit: a whole panel saying “later”).
    if (!game.storyFlags.includes(`bond_${c.id}_complete`)) return null;
    if (lock || !dreamReady(game, c)) {
      return (
        <Panel className={className}>
        {frame}
          <ScrollHeader title="Her dream" />
          <p className="text-[12.5px] leading-relaxed text-ink-3">{c.name} will tell you {lock ?? "in time"}.</p>
        </Panel>
      );
    }
    return (
      <Panel animate className={className}>
        {frame}
        <ScrollHeader title="Her dream" />
        <p className="text-[13px] leading-relaxed text-ink-2">{c.name} has something to tell you.</p>
        <Button
          variant="gold"
          fx="shimmer"
          block
          size="sm"
          className="mt-3"
          onClick={() => {
            onTell(c.id);
            setPages({ list: [{ title: d.title, stage: "proposal", art: toldArt(c), glyph: "夢", text: personalize(d.opening) }], done: "Then let's begin" });
          }}
        >
          Listen
        </Button>
        {scene}
      </Panel>
    );
  }

  if (p.done) {
    return (
      <Panel className={className}>
        {frame}
        <ScrollHeader title={d.title} meta="Come true" />
        <p className="text-[12.5px] leading-relaxed text-ink-2">{personalize(d.goal)}</p>
        <p className="mt-1.5 text-[12px] font-semibold text-gold">
          {d.celebration.boonLabel} · {boonText(d)}
        </p>
        <Button variant="quiet" size="sm" className="mt-2" onClick={() => setPages({ list: [celebrationPage(game, c, d)], done: "Go on" })}>
          Relive the day
        </Button>
        {scene}
      </Panel>
    );
  }

  const i = p.step;
  const step = d.steps[i];
  const need = dreamNeed(game, c.id, i, now, BUILDING_NAMES, REALM_NAMES);
  return (
    <Panel animate className={className}>
        {frame}
      <ScrollHeader title={d.title} meta={`${i}/5`} />
      {sleek ? (
        <TapClamp lines={2} className="text-[12.5px] leading-relaxed text-ink-3">{personalize(d.goal)}</TapClamp>
      ) : (
        <p className="text-[12.5px] leading-relaxed text-ink-2">{personalize(d.goal)}</p>
      )}
      <ol className="mt-2.5 flex gap-1">
        {d.steps.map((s, k) => (
          <li key={k} className={`h-1.5 flex-1 rounded-full ${k < i ? "bg-gold" : k === i ? "bg-gold/40" : "bg-[color:var(--hairline)]"}`} title={s.title} />
        ))}
      </ol>
      <h4 className="mt-3 font-heading text-[15px] font-bold text-ink">{step.title}</h4>
      {sleek ? (
        <TapClamp lines={2} className="mt-1 text-[13px] leading-relaxed text-ink-2">{sceneText(personalize(step.ask), "text-ink-3")}</TapClamp>
      ) : (
        <p className="mt-1 text-[13px] leading-relaxed text-ink-2">{sceneText(personalize(step.ask), "text-ink-3")}</p>
      )}
      {need && (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {need.parts.map((x) => {
            // A missing material can be tapped to see where it is gathered.
            const mat = need.resources?.find((m) => `${m.n} ${m.name}` === x.label);
            return (
              <ReqChip key={x.label} label={x.label} met={x.met} onFind={mat ? () => showWhereToFind("resource", mat.key, mat.name) : undefined} />
            );
          })}
          {need.waitMs > 0 && <ReqChip label={`In ${formatDuration(need.waitMs)}`} met={false} />}
        </div>
      )}
      <Button
        variant={sleek ? "ghost" : "gold"}
        fx={need?.ok && !sleek ? "shimmer" : undefined}
        block
        size="sm"
        className={sleek ? "mt-3 !text-gold" : "mt-3"}
        disabled={!need?.ok}
        onClick={() => {
          onAdvance(c.id);
          const list: WeddingPage[] = [{ title: step.title, stage: "morning", art: chapterArt(c, i), glyph: "夢", text: personalize(step.scene) }];
          if (i === 4) list.push(celebrationPage(game, c, d));
          setPages({ list, done: i === 4 ? "Go on" : "Until the next chapter" });
        }}
      >
        {need?.ok ? (i === 4 ? "See it come true" : "Help her") : need?.waitMs ? "Not yet" : "Not ready"}
      </Button>
      {scene}
    </Panel>
  );
};
