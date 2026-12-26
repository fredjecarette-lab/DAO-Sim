import { SeasonWeather } from "./SeasonWeather";
import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import type { Companion, GameState } from "../../types/game";
import { artFor } from "../../data/artRegistry";
import { CROPS } from "../../data/gameData";
import { seasonWriting } from "../../data/seasons";
import type { FestivalDef, Season, SeasonNightDef } from "../../data/seasons/types";
import { lingeriePortrait, openLooks, seasonBoudoir, seasonDawn, seasonLooks } from "../../data/companionIllustrations";
import { isNewArt, markArtSeen } from "../../game/artSeen";
import { personalize } from "../../game/playerName";
import { SEASON_INFO, SEASON_TUNING, cropsOfSeason, eveShared, eveTaken, festivalTaken, keptLanterns, seasonGreeter, seasonNow } from "../../game/seasons";
import { eveCompanions, lanternHost, wishRewards, type WishReward } from "../../game/seasonFeasts";
import { formatNum } from "../../utils/formatNum";
import { smallArt } from "../../utils/smallArt";
import { Button, ItemIcon, Seal, Sheet, cx } from "../ui";
import { DaoImg } from "../DaoImg";
import { ArtView } from "../ArtView";
import { NewArtMark } from "../ArtReveal";
import { sceneText } from "../ui/SceneText";
import { ParchmentDialog } from "../cultivate/ParchmentDialog";
import { ThemeDivider } from "../companions/bookThemes";
import { seasonLook, type MaidenLook } from "../companions/maidenLook";
import { MaidenProse, MaidenWindow } from "../companions/MaidenScene";
import "../world/campaign.css";
import { skipWhileClosed } from "../../utils/closedSheet";

const NUM = ["壹", "貳", "參"];
const DAY = ["", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const span = (days: number[]) => `${DAY[days[0]]}–${DAY[days[days.length - 1]]}`;

/** “+12,400◆ · +3,000 Qi · +5♥ +3 Trust”, for a wish's button. */
function rewardLine(r: WishReward, male: boolean): string {
  return [
    r.stones ? `+${formatNum(r.stones)}◆` : "",
    r.qi ? `+${formatNum(r.qi)} Qi` : "",
    r.affection ? `+${r.affection} ${male ? "Brotherhood" : "♥"}` : "",
    r.trust ? `+${r.trust} Trust` : "",
  ]
    .filter(Boolean)
    .join(" · ");
}

/** The festival's painting (lantern/<id>), else her festival dress, else her portrait. */
export function festivalArt(c: Companion): { url?: string; plate: "wide" | "tall" } {
  const painted = artFor("lantern", c.id);
  if (painted) return { url: painted, plate: "wide" };
  return { url: artFor("looks", `${c.id}_festival`) ?? c.portraitUrl, plate: "tall" };
}

/** The keepsake's icon (keepsakes/lantern_<id>), else none (a seal stands in). */
export const lanternIcon = (id: string) => artFor("keepsakes", `lantern_${id}`, true);

/** Her outfits of this season once the bond shows her looks (openLooks), else none; `pick` turns between the two. */
function dressOf(c: Companion, season: Season, pick = 0): { url: string; full: string; label: string }[] {
  if (!c.recruited || openLooks(c).length === 0) return [];
  const mid = seasonLooks(c, season, "mid");
  const full = seasonLooks(c, season);
  const out = mid.map((p, i) => ({ url: p.url, full: full[i]?.url ?? p.url, label: p.label }));
  return pick % 2 && out.length > 1 ? [out[1], out[0]] : out;
}

/** A small 3:4 picture of her in this season's dress, else her face. */
const DressThumb: React.FC<{ c: Companion; season: Season; className?: string }> = ({ c, season, className = "" }) => {
  const d = dressOf(c, season, seasonNow().week + c.id.length)[0];
  return (
    <span className={cx("block shrink-0 overflow-hidden rounded-md bg-paper-3", className)}>
      <DaoImg src={d?.url ?? smallArt(c.portraitUrl) ?? c.portraitUrl} alt="" className="h-full w-full object-cover object-top" />
    </span>
  );
};

// ---------------------------------------------------------------------------------------------- one story, page by page
const SeasonStory: React.FC<{
  look: MaidenLook;
  momentKey: string;
  title: string;
  eyebrow: string;
  pages: string[];
  ask: string;
  choices: { label: string; reply: string; note?: string }[];
  close: string;
  art: (step: number) => string | undefined;
  plate: "wide" | "tall";
  portrait?: string;
  name: string;
  onChoose: (i: number) => void;
  onClose: () => void;
  /** Shown after the close (the keepsake). */
  after?: React.ReactNode;
  doneLabel: string;
}> = ({ look, momentKey, title, eyebrow, pages, ask, choices, close, art, plate, portrait, name, onChoose, onClose, after, doneLabel }) => {
  const [step, setStep] = useState(0);
  const [answer, setAnswer] = useState<number | null>(null);
  const url = art(step);
  useEffect(() => {
    if (url) markArtSeen(url);
  }, [url]);
  const asking = step === pages.length;
  const ending = step > pages.length;
  const chosen = answer !== null ? choices[answer] : null;
  const next = () => setStep((s) => s + 1);
  return (
    <MaidenWindow
      look={look}
      momentKey={momentKey}
      pageKey={`${step}`}
      art={url}
      plate={plate}
      title={title}
      eyebrow={eyebrow}
      portrait={portrait}
      portraitAlt={name}
      seal="none"
      onClose={onClose}
      footer={
        asking ? (
          <div className="space-y-2">
            {choices.map((a, i) => (
              <button
                key={i}
                type="button"
                onClick={() => {
                  setAnswer(i);
                  onChoose(i);
                  next();
                }}
                className="cs-choice pressable flex min-h-[48px] w-full items-center gap-3 rounded-md px-3 py-2 text-left"
              >
                <span aria-hidden className="cs-choice-mark grid h-7 w-7 shrink-0 place-items-center rounded-[4px] font-heading text-[13px]">
                  {NUM[i]}
                </span>
                <span className="min-w-0">
                  <span className="block text-[13.5px] font-semibold leading-snug text-ink">{personalize(a.label)}</span>
                  {a.note && <span className="block text-[11.5px] font-semibold tabular-nums text-jade">{a.note}</span>}
                </span>
              </button>
            ))}
          </div>
        ) : ending ? (
          <Button variant="primary" block onClick={onClose}>
            {doneLabel}
          </Button>
        ) : (
          <div className="flex items-center gap-3">
            <span className="flex gap-1.5" aria-label={`Page ${step + 1} of ${pages.length}`}>
              {pages.map((_, i) => (
                <span key={i} className={cx("h-1.5 w-1.5 rounded-full", i <= step ? "bg-[color:var(--book-ink)]" : "bg-ink-3/30")} />
              ))}
            </span>
            <Button variant="primary" className="flex-1" onClick={next}>
              Go on
            </Button>
          </div>
        )
      }
    >
      {asking ? (
        <MaidenProse text={personalize(ask)} />
      ) : ending && chosen ? (
        <div className="space-y-3">
          <p className="text-[12.5px] font-semibold italic leading-snug text-ink-3">{personalize(chosen.label)}</p>
          <MaidenProse text={personalize(chosen.reply)} />
          <ThemeDivider theme={look.theme} small />
          <MaidenProse text={personalize(close)} />
          {after}
        </div>
      ) : (
        <MaidenProse text={personalize(pages[step] ?? "")} />
      )}
    </MaidenWindow>
  );
};

// ---------------------------------------------------------------------------------------------- the Lantern Festival
export const FestivalScene: React.FC<{
  game: GameState;
  host: Companion;
  /** Replaying a festival already kept: no wish is granted again. */
  replay?: boolean;
  onWish: (wish: 0 | 1 | 2) => void;
  onClose: () => void;
}> = ({ game, host, replay, onWish, onClose }) => {
  const w = seasonWriting(host.id);
  const [rewards] = useState(() => wishRewards(game));
  if (!w) return null;
  const f: FestivalDef = w.festival;
  const season = seasonNow().season;
  const art = festivalArt(host);
  const icon = lanternIcon(host.id);
  const male = host.gender === "male";
  return (
    <SeasonStory
      look={seasonLook(host.id, season)}
      momentKey={`festival-${host.id}`}
      title={f.title}
      eyebrow="The Lantern Festival"
      pages={f.pages}
      ask={f.ask}
      choices={f.wishes.map((x, i) => ({ ...x, note: replay ? undefined : rewardLine(rewards[i], male) }))}
      close={f.close}
      art={() => art.url}
      plate={art.plate}
      portrait={host.portraitUrl}
      name={host.name}
      onChoose={(i) => !replay && onWish(i as 0 | 1 | 2)}
      onClose={onClose}
      doneLabel="Home"
      after={
        <div className="mt-1 flex items-center gap-3 rounded-md border border-[color:var(--book-ink)]/30 bg-paper-4/60 p-2.5">
          {icon ? (
            <DaoImg src={icon} alt="" className="h-14 w-14 shrink-0 rounded-md object-contain" />
          ) : (
            <Seal glyph="燈" tone="gold" size={44} stamp="moment" />
          )}
          <span className="min-w-0">
            <span className="block font-heading text-[14px] font-bold leading-tight text-ink">{f.keepsake.name}</span>
            <span className="mt-0.5 block text-[12px] leading-snug text-ink-2">{sceneText(personalize(f.keepsake.desc))}</span>
          </span>
        </div>
      }
    />
  );
};

// ---------------------------------------------------------------------------------------------- Season's Eve
export const EveScene: React.FC<{ her: Companion; season: Season; first: boolean; onDone: (answer: number) => void; onClose: () => void }> = ({ her, season, first, onDone, onClose }) => {
  const n: SeasonNightDef | undefined = seasonWriting(her.id)?.nights?.[season];
  if (!n) return null;
  const [front, back] = seasonBoudoir(her, season);
  const a = front ?? lingeriePortrait(her, 0);
  const b = back ?? front ?? lingeriePortrait(her, 1);
  const dawn = seasonDawn(her, season);
  return (
    <SeasonStory
      look={seasonLook(her.id, season)}
      momentKey={`eve-${her.id}-${season}`}
      title={n.title}
      eyebrow={`${SEASON_INFO[season].name}’s Eve`}
      pages={n.pages}
      ask={n.ask}
      choices={n.answers.map((x) => ({ ...x, note: undefined }))}
      close={n.close}
      // Pages I-II and her question over the first set; III-IV and the dawn over the second (or her dawn painting).
      art={(step) => (step > n.pages.length && dawn ? dawn : step < 2 || step === n.pages.length ? a : b)}
      plate="tall"
      portrait={her.portraitUrl}
      name={her.name}
      onChoose={(i) => first && onDone(i)}
      onClose={onClose}
      doneLabel="Dawn"
      after={
        first ? (
          <p className="text-center text-[12px] font-semibold tabular-nums text-jade">
            +{SEASON_TUNING.eveAffection} Affection · +{SEASON_TUNING.eveTrust} Trust
          </p>
        ) : undefined
      }
    />
  );
};

// ---------------------------------------------------------------------------------------------- the turning card
export const SeasonCard: React.FC<{ game: GameState; open: boolean; onLater: () => void; onSeason: () => void }> = ({ game, open, onLater, onSeason }) => {
  const s = seasonNow();
  const info = SEASON_INFO[s.season];
  const who = seasonGreeter(game);
  const line = who ? seasonWriting(who.id)?.turn[s.season] : undefined;
  const painting = artFor("seasons", s.season, "mid");
  // Its copy is drawn; the Gallery keeps the painting itself.
  useEffect(() => {
    const whole = artFor("seasons", s.season);
    if (open && whole) markArtSeen(whole);
  }, [open, s.season]);
  return (
    <ParchmentDialog
      open={open && Boolean(who)}
      onClose={onLater}
      placement="center"
      closeLabel="Later"
      title={info.name}
      subtitle={s.day === 1 ? "The season turns" : `${s.daysLeft} days left`}
      leading={<Seal glyph={info.glyph} tone={info.tone} size={36} stamp="moment" />}
      footer={
        <div className="grid grid-cols-2 gap-2">
          <Button variant="ghost" onClick={onLater}>
            Later
          </Button>
          <Button variant="gold" onClick={onSeason}>
            The season
          </Button>
        </div>
      }
    >
      <div className="space-y-3 py-1">
        {painting && <SeasonPainting src={painting} season={s.season} />}
        {who && (
          <div className="flex items-start gap-3">
            <DressThumb c={who} season={s.season} className="h-[88px] w-[66px] ring-1 ring-gold/60" />
            <div className="min-w-0">
              <p className="text-[12px] font-bold text-ink-3">{who.name}</p>
              <p className="whitespace-pre-wrap text-[14px] leading-relaxed text-ink">
                {sceneText(personalize(line ?? `“${info.name} again. Walk with me a while, when you can.”`))}
              </p>
            </div>
          </div>
        )}
        <p className="text-[11.5px] text-ink-3">
          In season: {cropsOfSeason(s.season).map((k) => CROPS[k].name).join(", ")} · Lanterns {span(SEASON_TUNING.festivalDays)}
        </p>
      </div>
    </ParchmentDialog>
  );
};

/** The season's painting with its weather drifting over it (snow, cherry blossom, sun rays, small leaves), as on the Abode. */
const SeasonPainting: React.FC<{ src: string; season: Season }> = ({ src, season }) => (
  <div className="relative aspect-video w-full overflow-hidden rounded-md">
    <DaoImg src={src} alt="" className="gp-still absolute inset-0 h-full w-full object-cover" />
    <SeasonWeather season={season} count={14} />
  </div>
);

// ---------------------------------------------------------------------------------------------- the season sheet
const SeasonSheetView: React.FC<{
  game: GameState;
  open: boolean;
  onClose: () => void;
  onFestival: () => void;
  onEve: (id: string) => void;
  onReplayFestival: (id: string) => void;
}> = ({ game, open, onClose, onFestival, onEve, onReplayFestival }) => {
  const s = seasonNow();
  const info = SEASON_INFO[s.season];
  const painting = artFor("seasons", s.season, "mid");
  useEffect(() => {
    const whole = artFor("seasons", s.season);
    if (open && whole) markArtSeen(whole);
  }, [open, s.season]);
  const host = lanternHost(game);
  const taken = festivalTaken(game);
  const eves = eveCompanions(game);
  const eveDone = eveTaken(game);
  const [choosing, setChoosing] = useState(false);
  const [picked, setPicked] = useState<string | null>(null);
  const lanterns = keptLanterns(game);
  const pickedW = picked ? seasonWriting(picked) : undefined;
  const row = "flex min-h-[56px] items-center gap-3 rounded-md border border-ink/10 bg-paper-4 px-3 py-2";
  return (
    <Sheet
      open={open}
      onClose={onClose}
      title={info.name}
      subtitle={`Day ${s.day} of 7 · ${SEASON_INFO[s.next].name} in ${s.daysLeft} ${s.daysLeft === 1 ? "day" : "days"}`}
      leading={<Seal glyph={info.glyph} tone={info.tone} size={32} />}
    >
      <div className="space-y-4">
        {painting && <SeasonPainting src={painting} season={s.season} />}

        {/* The Lantern Festival */}
        <div className={row}>
          {host ? <DressThumb c={host} season={s.season} className="h-12 w-9" /> : <Seal glyph="燈" tone="gold" size={30} />}
          <span className="min-w-0 flex-1">
            <span className="block text-[14px] font-bold leading-tight text-ink">Lantern Festival</span>
            <span className="block truncate text-[11.5px] text-ink-3">
              {span(SEASON_TUNING.festivalDays)}
              {host ? ` · ${host.name}` : ""}
            </span>
          </span>
          {taken ? (
            <span className="shrink-0 text-[12px] font-semibold text-jade">Kept</span>
          ) : s.festival && host ? (
            <Button variant="gold" size="sm" fx="shimmer" onClick={onFestival}>
              Go
            </Button>
          ) : (
            <span className="shrink-0 text-[12px] font-semibold text-ink-3">{DAY[SEASON_TUNING.festivalDays[0]]}</span>
          )}
        </div>

        {/* Season's Eve */}
        <div className={row}>
          <Seal glyph="夜" tone="vermilion" size={30} />
          <span className="min-w-0 flex-1">
            <span className="block text-[14px] font-bold leading-tight text-ink">{info.name}’s Eve</span>
            <span className="block truncate text-[11.5px] text-ink-3">
              {span(SEASON_TUNING.eveDays)} · {eves.length ? `${eves.length} ${eves.length === 1 ? "woman" : "women"}` : "after a first night"}
            </span>
          </span>
          {eveDone ? (
            <button type="button" onClick={() => setChoosing((v) => !v)} className="pressable shrink-0 text-[12px] font-semibold text-jade">
              Shared ›
            </button>
          ) : s.eve && eves.length ? (
            <Button variant="gold" size="sm" onClick={() => setChoosing((v) => !v)}>
              Choose
            </Button>
          ) : (
            <span className="shrink-0 text-[12px] font-semibold text-ink-3">{DAY[SEASON_TUNING.eveDays[0]]}</span>
          )}
        </div>
        {choosing && (eveDone || s.eve) && eves.length > 0 && (
          <div className="grid grid-cols-3 gap-2">
            {eves.map((c) => {
              return (
                <button key={c.id} type="button" onClick={() => onEve(c.id)} className="pressable flex min-w-0 flex-col gap-1">
                  <span className="relative block aspect-[3/4] w-full overflow-hidden rounded-md ring-1 ring-gold/50">
                    {/* Her portrait, not the eve's painting: that shows only once the eve is entered (owner, Dec 2026). */}
                    <DaoImg src={c.portraitUrl} alt="" className="h-full w-full object-cover object-top" />
                    {eveShared(game, c.id, s.season) && <span className="absolute inset-x-0 bottom-0 bg-ink/60 py-0.5 text-center text-[10px] font-bold text-white">Again</span>}
                  </span>
                  <span className="w-full truncate text-center text-[11.5px] font-semibold text-ink-2">{c.name.split(" ").slice(-1)[0]}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* The season's dress */}
        <SeasonDress game={game} season={s.season} />

        {/* The garden */}
        <div>
          <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.1em] text-ink-3">In season · +25% herbs</p>
          <div className="grid grid-cols-4 gap-2">
            {cropsOfSeason(s.season).map((k) => (
              <span key={k} className="flex flex-col items-center gap-1">
                <ItemIcon kind="crop" itemKey={k} size={40} info />
                <span className="w-full truncate text-center text-[10.5px] text-ink-3">{CROPS[k].name}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Lanterns kept */}
        {lanterns.length > 0 && (
          <div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.1em] text-ink-3">Lanterns kept · {lanterns.length}</p>
            <div className="grid grid-cols-4 gap-2">
              {lanterns.map((id) => {
                const c = game.companions.find((x) => x.id === id);
                const icon = lanternIcon(id);
                return (
                  <button key={id} type="button" onClick={() => setPicked(picked === id ? null : id)} className={cx("pressable flex flex-col items-center gap-1 rounded-md p-1", picked === id && "bg-gold/15")}>
                    {icon ? <DaoImg src={icon} alt="" className="h-12 w-12 object-contain" /> : <Seal glyph="燈" tone="gold" size={40} />}
                    <span className="w-full truncate text-center text-[10.5px] text-ink-3">{c?.name.split(" ").slice(-1)[0] ?? id}</span>
                  </button>
                );
              })}
            </div>
            {pickedW && picked && (
              <div className="mt-2 rounded-md bg-paper-4 p-2.5">
                {artFor("lantern", picked, "mid") && (
                  <button type="button" onClick={() => onReplayFestival(picked)} className="pressable mb-2 block w-full overflow-hidden rounded-md">
                    <DaoImg src={artFor("lantern", picked, "mid")!} alt="" className="aspect-video w-full object-cover" />
                  </button>
                )}
                <p className="font-heading text-[13.5px] font-bold text-ink">{pickedW.festival.keepsake.name}</p>
                <p className="mt-0.5 text-[12px] leading-snug text-ink-2">{sceneText(personalize(pickedW.festival.keepsake.desc))}</p>
                <button type="button" onClick={() => onReplayFestival(picked)} className="mt-1.5 text-[12px] font-bold cta-link text-vermilion">
                  {pickedW.festival.title} ›
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </Sheet>
  );
};

/** Everyone in this season's dress: a picture each (the two outfits turn by week); tap for both, whole. */
const SeasonDress: React.FC<{ game: GameState; season: Season }> = ({ game, season }) => {
  const [viewing, setViewing] = useState<string | null>(null);
  const [, bump] = useState(0);
  const week = seasonNow().week;
  const people = game.companions.flatMap((c) => {
    const d = dressOf(c, season, week + c.id.length);
    return d.length ? [{ c, d }] : [];
  });
  if (!people.length) return null;
  const open = people.find((p) => p.c.id === viewing);
  return (
    <div>
      <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.1em] text-ink-3">{SEASON_INFO[season].name}’s dress · {people.length}</p>
      <div className="grid grid-cols-4 gap-2">
        {people.map(({ c, d }) => (
          <button
            key={c.id}
            type="button"
            data-art-tap
            onClick={() => {
              d.forEach((x) => markArtSeen(x.full));
              setViewing(c.id);
              bump((n) => n + 1);
            }}
            className="pressable flex min-w-0 flex-col gap-1"
          >
            <span className="relative block aspect-[3/4] w-full overflow-hidden rounded-md">
              <DaoImg src={d[0].url} alt="" className="h-full w-full object-cover object-top" />
              {d.some((x) => isNewArt(x.full)) && <NewArtMark />}
            </span>
            <span className="w-full truncate text-center text-[10.5px] font-semibold text-ink-2">{c.name.split(" ").slice(-1)[0]}</span>
          </button>
        ))}
      </div>
      {open && createPortal(<ArtView images={open.d.map((x) => ({ src: x.full }))} onClose={() => setViewing(null)} />, document.body)}
    </div>
  );
};

/** The season's seal on the Abode's painting, and the week's feasts as slips under it. */
export const SeasonChip: React.FC<{ onOpen: () => void }> = ({ onOpen }) => {
  const s = seasonNow();
  const info = SEASON_INFO[s.season];
  return (
    <button
      type="button"
      onClick={onOpen}
      className="pressable absolute right-2.5 top-2.5 z-[2] flex min-h-[32px] items-center gap-1.5 rounded-full border border-gold-2/50 bg-[#16171c]/70 py-0.5 pl-1 pr-2.5 text-[12px] font-semibold text-[#faf3e3] backdrop-blur-[2px]"
    >
      <Seal glyph={info.glyph} tone={info.tone} size={20} />
      {info.name} · {s.day}/7
    </button>
  );
};

export const SeasonSlips: React.FC<{ game: GameState; onFestival: () => void; onSeason: () => void }> = ({ game, onFestival, onSeason }) => {
  const s = seasonNow();
  const host = s.festival && !festivalTaken(game) ? lanternHost(game) : null;
  const eves = s.eve && !eveTaken(game) ? eveCompanions(game) : [];
  const slip = "pressable anim-unroll flex min-h-[56px] w-full items-center gap-2.5 rounded-[2px_8px_8px_2px] border-l-4 border-gold bg-paper-4 px-3 py-2 text-left shadow-[0_1px_3px_rgba(20,20,30,0.15)]";
  return (
    <>
      {host && (
        <button type="button" onClick={onFestival} className={slip}>
          <DressThumb c={host} season={s.season} className="h-12 w-9" />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[13.5px] font-bold text-ink">Lantern Festival</span>
            <span className="block truncate text-[11.5px] text-ink-3">{host.name} waits with a lantern</span>
          </span>
          <span className="shrink-0 pl-1 text-[13px] font-bold cta-link text-vermilion">Go ›</span>
        </button>
      )}
      {eves.length > 0 && (
        <button type="button" onClick={onSeason} className={slip}>
          <Seal glyph="夜" tone="vermilion" size={32} />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[13.5px] font-bold text-ink">{SEASON_INFO[s.season].name}’s Eve</span>
            <span className="block truncate text-[11.5px] text-ink-3">{eves.map((c) => c.name.split(" ").slice(-1)[0]).join(" · ")}</span>
          </span>
          <span className="shrink-0 pl-1 text-[13px] font-bold cta-link text-vermilion">Choose ›</span>
        </button>
      )}
    </>
  );
};

/** Closed, it skips the game's ticks (skipWhileClosed). */
export const SeasonSheet = React.memo(SeasonSheetView, skipWhileClosed);
