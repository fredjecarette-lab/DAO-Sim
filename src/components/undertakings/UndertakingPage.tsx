import { STANDING } from "../../data/standing";
import { placeName } from "../../game/standing";
import React, { useEffect, useState } from "react";
import { artFor } from "../../data/artRegistry";
import { ArtView } from "../ArtView";
import { markArtSeen } from "../../game/artSeen";
import { shortName } from "../../data/domains";
import { formatDuration } from "../../data/timedActions";
import { SKILL_DEFS } from "../../data/skills/skillDefs";
import { personalize } from "../../game/playerName";
import { PASTIME } from "../../game/pastimes";
import { scenesRead, thingLift, thingLook, underWords, type UnderNow } from "../../game/undertakings";
import { workmate } from "../../game/workTogether";
import type { GameState, IdleSkillId } from "../../types/game";
import { showWhereToFind, type SourceKind } from "../../data/itemSources";
import { formatNum } from "../../utils/formatNum";
import { Button, InkIcon, ItemIcon, ProgressBar, Seal, Sheet, cx } from "../ui";
import { ChapterBeads, chapterName, needIcon, needName, underArt } from "./undertakingView";

/** An undertaking's own page: where it stands, what the chapter in hand asks, the finished thing, and all of it to read again. */
export const UndertakingPage: React.FC<{
  game: GameState;
  x: UnderNow;
  now: number;
  onScene: () => void;
  onMake: () => void;
  onAgain: () => void;
  onBeside: (skill: IdleSkillId) => void;
  onClose: () => void;
}> = ({ game, x, now, onScene, onMake, onAgain, onBeside, onClose }) => {
  const c = game.companions.find((k) => k.id === x.u.id);
  if (!c) return null;
  const { u, p, step: s, chapter } = x;
  const name = shortName(c.name);
  const art = underArt(x);
  const read = scenesRead(u, p);
  const lastSaid = read.at(-1);
  const rest = s.kind === "hear" ? s.at - now : 0;
  const w = (t: string) => personalize(underWords(u, p.answers, t));
  const painting = p.doneAt ? artFor("undertakings", u.id) : undefined;
  useEffect(() => {
    if (painting) markArtSeen(painting);
  }, [painting]);
  const [full, setFull] = useState(false);
  const go =
    s.kind === "hear" ? (
      <Button variant="primary" block disabled={rest > 0} onClick={onScene}>
        {rest > 0 ? `In ${formatDuration(rest)}` : p.at === 0 ? `Hear ${name} out` : `Go to ${name}`}
      </Button>
    ) : s.kind === "close" ? (
      <Button variant="primary" block onClick={onScene}>
        Go on
      </Button>
    ) : s.kind === "work" ? (
      <Button variant="primary" block disabled={!s.ready} onClick={onMake} icon={<span aria-hidden className="font-heading text-[16px] leading-none">{PASTIME[chapter!.make.kind].glyph}</span>}>
        {w(chapter!.make.title)}
      </Button>
    ) : (
      <Button variant="ghost" block onClick={onAgain}>
        Read it all again
      </Button>
    );
  return (
    <Sheet open onClose={onClose} title={u.title} subtitle={p.doneAt ? `With ${name}` : `${name} · ${chapterName(u, p.at)}`} leading={<Seal glyph={u.thing.glyph} tone="vermilion" size={34} />} footer={go}>
      <div className="space-y-4 pb-1">
        <div className="relative overflow-hidden rounded-lg">
          {painting ? (
            <button type="button" aria-label="See it whole" onClick={() => setFull(true)} className="block w-full">
              <img src={art} alt="" decoding="async" className="aspect-[16/9] w-full object-cover" />
            </button>
          ) : (
            art && <img src={art} alt="" decoding="async" className="aspect-[16/8] w-full object-cover" />
          )}
          <span aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
          <span className="pointer-events-none absolute inset-x-3 bottom-2.5 flex items-end justify-between gap-3">
            <span className="min-w-0 font-heading text-[17px] leading-tight text-white">{w(p.doneAt ? u.thing.name : (chapter?.title ?? u.evening?.title ?? ""))}</span>
            <ChapterBeads x={x} className="shrink-0 pb-1" />
          </span>
        </div>

        {s.kind === "done" ? (
          <>
            <p className="story-prose text-[14px] leading-relaxed text-ink-2">{personalize(thingLook(u, p))}</p>
            <p className="text-[12.5px] font-semibold text-jade">
              {u.thing.lifts.map((k) => `${SKILL_DEFS[k].name} XP +${Math.round(thingLift(u.id) * 100)}%`).join(" · ")}
            </p>
            {STANDING[u.id] && <p className="text-[12.5px] text-ink-3">Stands at · {placeName(STANDING[u.id].at)}</p>}
          </>
        ) : p.at === 0 && s.kind === "hear" ? (
          <p className="text-[14px] italic leading-relaxed text-ink-2">{w(u.hook)}</p>
        ) : s.kind !== "work" && lastSaid ? (
          // Days may have passed: where you left it.
          <p className="text-[13.5px] italic leading-relaxed text-ink-2">{w(lastSaid.scene.answers[lastSaid.answer].label)}</p>
        ) : null}

        {s.kind === "work" && (
          <ul className="divide-y divide-[color:var(--hairline)] border-y border-[color:var(--hairline)]">
            {s.needs.map(({ need, have, qty }) => {
              const met = have >= qty;
              return (
                <li key={need.key}>
                  <button type="button" onClick={() => showWhereToFind(needIcon(need) as SourceKind, need.key)} className="pressable flex min-h-[56px] w-full items-center gap-3 py-2 text-left">
                    <ItemIcon kind={needIcon(need)} itemKey={need.key} size={40} className="rounded-md" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[14px] font-semibold leading-tight text-ink">{needName(need)}</span>
                      <span className="mt-0.5 block truncate text-[12px] text-ink-3">{w(need.use)}</span>
                    </span>
                    <Count met={met} text={`${formatNum(Math.min(have, qty))}/${formatNum(qty)}`} />
                  </button>
                </li>
              );
            })}
            <Beside game={game} x={x} name={name} onBeside={onBeside} />
          </ul>
        )}

        {s.kind === "done" && (
          <details>
            <summary className="pressable flex min-h-[44px] cursor-pointer list-none items-center font-heading text-[15px] text-ink">What you answered</summary>
            <ul className="space-y-2 pb-2">
              {read.map((r) => (
                <li key={r.ref} className="text-[12.5px] leading-snug text-ink-2">
                  <span className="font-semibold text-ink-3">{w(r.title)}</span> · {w(r.scene.answers[r.answer].label)}
                </li>
              ))}
            </ul>
          </details>
        )}
        {s.kind !== "done" && read.length > 0 && (
          <button type="button" onClick={onAgain} className="pressable flex min-h-[40px] w-full items-center gap-2 text-left text-[13px] font-semibold text-ink-2">
            <span className="flex-1">The story so far</span>
            <InkIcon name="chevronRight" size={16} />
          </button>
        )}
      </div>
      {full && painting && <ArtView images={[{ src: painting }]} onClose={() => setFull(false)} />}
    </Sheet>
  );
};

const Count: React.FC<{ met: boolean; text: string }> = ({ met, text }) => (
  <span className={cx("flex shrink-0 items-center gap-1.5 text-[13px] font-semibold tabular-nums", met ? "text-jade" : "text-ink-2")}>
    {text}
    {met ? <span aria-hidden>✓</span> : <InkIcon name="chevronRight" size={15} />}
  </span>
);

/** The time beside you: how much of it, and the way there with them. */
const Beside: React.FC<{ game: GameState; x: UnderNow; name: string; onBeside: (skill: IdleSkillId) => void }> = ({ game, x, name, onBeside }) => {
  if (x.step.kind !== "work" || !x.chapter) return null;
  const { beside, besideOf } = x.step;
  const { skill } = x.chapter.beside;
  const met = beside >= besideOf;
  const here = workmate(game, skill)?.id === x.u.id;
  const min = (ms: number) => Math.floor(ms / 60_000);
  return (
    <li className="flex min-h-[60px] items-center gap-3 py-2">
      <Seal glyph={SKILL_DEFS[skill].glyph} tone={met ? "jade" : "gold"} size={40} />
      <div className="min-w-0 flex-1">
        <div className="truncate text-[14px] font-semibold leading-tight text-ink">
          {SKILL_DEFS[skill].name} with {name}
        </div>
        <div className="mt-1.5 flex items-center gap-2">
          <ProgressBar value={besideOf ? beside / besideOf : 1} size="sm" className="flex-1" label={`${name} beside you`} />
          <span className="shrink-0 text-[12px] tabular-nums text-ink-3">
            {min(beside)}/{min(besideOf)} min
          </span>
        </div>
      </div>
      {!met && (
        <Button variant={here ? "ghost" : "jade"} size="sm" onClick={() => onBeside(skill)}>
          {here ? "Go" : "Ask"}
        </Button>
      )}
    </li>
  );
};
