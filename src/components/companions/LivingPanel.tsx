// Living Together on a companion's page: spend the day on an activity, and closeness that grows
// (kisses and nights for the women, a shared jar for the men). Scenes open in a sheet;
// the choice applies when you close it, so their answer stays on screen.

import React, { useState } from "react";
import type { Companion, GameState } from "../../types/game";
import type { CloseScene, HangoutId, SceneOption, Vignette } from "../../types/companionStory";
import {
  FEELING_LABEL,
  HANGOUTS,
  type ClosenessKind,
  canSpendTime,
  closenessContent,
  closenessKinds,
  closenessUsedToday,
  hangoutScene,
  hangoutToday,
  livingPack,
  livingProgress,
} from "../../game/livingTogether";
import { getCompanionCourtingProfile } from "../../data/gameData";
import { Prose } from "../journal/FateLedger";
import { Button, Panel, ScrollHeader, Seal, Sheet, cx } from "../ui";
import { usePref } from "../../game/prefs";

const CLOSE_LABEL: Record<ClosenessKind, { label: string; glyph: string }> = {
  kiss: { label: "Kiss", glyph: "吻" },
  night: { label: "Spend the night", glyph: "夜" },
  oath: { label: "Share a jar", glyph: "酒" },
};

type Open =
  | { kind: "hangout"; activity: HangoutId; title: string; scene: string; options: SceneOption[] }
  | { kind: "first"; closeness: ClosenessKind; scene: CloseScene }
  | { kind: "vignette"; closeness: ClosenessKind; vignette: Vignette };

const deltaText = (d?: SceneOption["deltas"], male?: boolean) =>
  [d?.affection ? `+${d.affection} ${male ? "Brotherhood" : "Affection"}` : "", d?.trust ? `+${d.trust} Trust` : "", d?.awe ? `+${d.awe} Awe` : ""]
    .filter(Boolean)
    .join(" · ");

/** A reply as the player says it: *actions* stay plain, spoken parts get quotes (unless already quoted). */
export function promptText(prompt: string): string {
  return prompt
    .trim()
    .split(/(\*[^*]+\*)/)
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => (part.startsWith("*") ? part.replace(/\*/g, "") : /^[“"]/.test(part) ? part : `“${part}”`))
    .join(" ");
}

export const LivingPanel: React.FC<{
  c: Companion;
  game: GameState;
  onSpendTime: (id: string, activity: HangoutId, optionIndex: number) => void;
  onCloseness: (id: string, kind: ClosenessKind, optionIndex: number) => void;
}> = ({ c, game, onSpendTime, onCloseness }) => {
  const [open, setOpen] = useState<Open | null>(null);
  const [picked, setPicked] = useState<number | null>(null);
  const showChoiceEffects = usePref("showChoiceEffects");
  const pack = livingPack(c.id);
  if (!pack || !canSpendTime(c)) return null;
  const p = livingProgress(game, c.id);
  const spentToday = hangoutToday(game, c.id);
  const kinds = closenessKinds(game, c);
  const court = c.gender === "female" ? getCompanionCourtingProfile(c, game) : null;
  const he = c.gender === "male" ? "he" : "she";

  const close = () => {
    if (open?.kind === "hangout" && picked !== null) onSpendTime(c.id, open.activity, picked);
    if (open?.kind === "first" && picked !== null) onCloseness(c.id, open.closeness, picked);
    if (open?.kind === "vignette") onCloseness(c.id, open.closeness, 0);
    setOpen(null);
    setPicked(null);
  };

  const options = open?.kind === "hangout" ? open.options : open?.kind === "first" ? open.scene.options : [];
  const chosen = picked !== null ? options[picked] : null;

  return (
    <Panel>
      <ScrollHeader title="Spend the day" meta={spentToday ? "together today" : "one activity a day"} />
      <div className="grid grid-cols-2 gap-2.5">
        {HANGOUTS.map((h) => {
          const scene = hangoutScene(c.id, h.id);
          const known = p.tried?.includes(h.id) ? scene?.feeling : undefined;
          return (
            <button
              key={h.id}
              type="button"
              disabled={spentToday || !scene}
              aria-label={`${h.name}, ${h.blurb}${known ? `, ${FEELING_LABEL[known]}` : ""}`}
              onClick={() => scene && setOpen({ kind: "hangout", activity: h.id, title: scene.title, scene: scene.scene, options: scene.options })}
              className="pressable flex min-h-[64px] items-center gap-2.5 rounded-md border border-ink/12 bg-paper-4/80 px-3 py-2.5 text-left disabled:opacity-50"
            >
              <Seal glyph={h.glyph} tone={known === "loves" ? "vermilion" : "ink"} size={28} />
              <span className="min-w-0 flex-1">
                <span className="block text-[12.5px] font-semibold leading-snug text-ink">{h.name}</span>
                <span
                  className={cx(
                    "mt-0.5 block text-[11px] leading-snug",
                    known === "loves" ? "font-semibold text-vermilion" : known === "dislikes" ? "text-ink-3" : "text-ink-3"
                  )}
                >
                  {known ? FEELING_LABEL[known] : h.blurb}
                </span>
              </span>
            </button>
          );
        })}
      </div>
      {spentToday && (
        <p className="mt-2.5 text-[12px] leading-relaxed text-ink-3">
          You've spent today together. Tomorrow, {he} might like to do something else.
        </p>
      )}

      {(kinds.length > 0 || court) && (
        <div className="mt-4 border-t border-[color:var(--hairline)] pt-3.5">
          <div className="mb-2.5 text-[12px] font-bold text-ink">{c.gender === "male" ? "Brotherhood" : "Closeness"}</div>
          <div className="grid grid-cols-2 gap-2.5">
            {kinds.map((k) => {
              const used = closenessUsedToday(game, c.id, k);
              const first = !p[k === "kiss" ? "firstKiss" : k === "night" ? "firstNight" : "firstOath"];
              return (
                <Button
                  key={k}
                  variant={first ? "gold" : "ghost"}
                  fx={first && !used ? "shimmer" : undefined}
                  size="sm"
                  disabled={used}
                  onClick={() => {
                    const content = closenessContent(game, c.id, k);
                    if (!content) return;
                    setOpen(content.first ? { kind: "first", closeness: k, scene: content.scene } : { kind: "vignette", closeness: k, vignette: content.vignette });
                  }}
                >
                  {used ? `${CLOSE_LABEL[k].label} · tomorrow` : CLOSE_LABEL[k].label}
                </Button>
              );
            })}
          </div>
          {c.gender === "female" && court && !kinds.includes("night") && (
            <p className="mt-2 text-[11.5px] leading-relaxed text-ink-3">{court.intimacyGateReason}</p>
          )}
          {c.gender === "male" && kinds.length === 0 && (
            <p className="text-[11.5px] leading-relaxed text-ink-3">A shared jar comes with time: 50 Brotherhood and 40 Trust.</p>
          )}
        </div>
      )}

      <Sheet
        open={open !== null}
        onClose={close}
        title={open?.kind === "hangout" ? open.title : open?.kind === "first" ? open.scene.title : open?.vignette.title ?? ""}
        subtitle={c.name}
      >
        {open && (
          <div className="space-y-4">
            <Prose text={open.kind === "vignette" ? open.vignette.text : open.kind === "first" ? open.scene.scene : open.scene} />
            {open.kind === "vignette" ? (
              <>
                <p className="text-[12.5px] italic leading-relaxed text-[#593b8b]">Inner thought: {open.vignette.thought}</p>
                <Button variant="ghost" block onClick={close}>
                  Close
                </Button>
              </>
            ) : chosen ? (
              <>
                <div className="rounded-md bg-paper-4 px-3.5 py-3">
                  <Prose text={chosen.reply} />
                  <p className="mt-2 text-[12.5px] italic leading-relaxed text-[#593b8b]">Inner thought: {chosen.thought}</p>
                  {showChoiceEffects && deltaText(chosen.deltas) && <p className="mt-2 text-[12px] font-semibold text-jade">{deltaText(chosen.deltas, c.gender === "male")}</p>}
                </div>
                <Button variant="ghost" block onClick={close}>
                  Close
                </Button>
              </>
            ) : (
              <div className="space-y-2.5">
                {options.map((o, i) => (
                  <button
                    key={o.label}
                    type="button"
                    onClick={() => setPicked(i)}
                    className="pressable block w-full rounded-lg border border-ink/15 bg-paper-4/80 px-3.5 py-3 text-left hover:border-gold"
                  >
                    <span className="block text-[13.5px] font-semibold leading-snug text-ink">{o.label}</span>
                    <span className="mt-1 block text-[12px] italic leading-relaxed text-ink-3">
                      {promptText(o.prompt)}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </Sheet>
    </Panel>
  );
};
