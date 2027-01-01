import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import "./campaign.css";
import type { CampaignChoiceOutcome, CampaignSkirmish, CampaignState, GameState, RealmTarget } from "../../types/game";
import { artFor } from "../../data/artRegistry";
import { personalize } from "../../game/playerName";
import { sceneText } from "../ui/SceneText";
import { PILLS } from "../../data/gameData";
import { SCROLL_RECIPES } from "../../data/craftingData";
import { campaignFinale, getCampaignStages, patrolFinale } from "../../data/worldData";
import { throneCampaignBonus } from "../../game/throneBonus";
import { capClass, ThemeDivider, ThemeFrame } from "../companions/bookThemes";
import { maidenLook, Medallion } from "../companions/maidenLook";
import { RealmGate } from "./RealmGate";
import { Button, InkIcon, Seal, Stagger, cx, useSceneLayer } from "../ui";

/**
 * A campaign once you embark: a scene of its own over the whole screen (it covers the top bar, like every story scene),
 * played as one window per turn, never a long page: the banner raised over the realm, a title card as each stage
 * opens, the stage and its choices, the stage fought, the throne hall, the duel. Each window stands on the stage's own
 * painting (`campaign/<realm id>_<1|2|3>`, 9:16; until painted, the realm's) and wears the realm maiden's colours and
 * flourishes (her book's design, bookThemes.tsx). ✕ steps out to the Campaigns tab, where it waits.
 */

const STAGES = [
  { glyph: "關", label: "Vanguard Pass" },
  { glyph: "亂", label: "Inner Crisis" },
  { glyph: "座", label: "Throne Duel" },
];
/** A patrol of a realm that is yours: its roads, the holdouts' camp, the last of them. */
const PATROL_STAGES = [
  { glyph: "路", label: "The Roads" },
  { glyph: "寨", label: "The Holdouts" },
  { glyph: "清", label: "Last Fight" },
];
const ROMAN = ["I", "II", "III"];
const LINE_GAP = 0.55;
const TITLE_MS = 2600;

/** The painting behind a stage (1-3): its own when Gemini has made one, else the realm's. */
const stageArt = (realmId: string, stage: number) => artFor("campaign", `${realmId}_${stage}`) ?? artFor("domains", realmId);

interface Props {
  game: GameState;
  campaign: CampaignState;
  target: RealmTarget;
  playerPower: number;
  /** The throne duel while it is fought (CombatPanel): the scene shows it in place of the march. */
  duelPanel?: React.ReactNode;
  onResolveChoice: (choiceIndex: number) => void;
  onLaunchBossDuel: () => void;
  onAbandonCampaign: () => void;
  onClose: () => void;
}

export const CampaignScene: React.FC<Props> = ({ game, campaign, target, playerPower, duelPanel, onResolveChoice, onLaunchBossDuel, onAbandonCampaign, onClose }) => {
  const ruler = game.companions.find((c) => c.id === target.linkedCompanionId);
  const look = maidenLook(target.linkedCompanionId);
  const theme = look?.theme;
  const foe = artFor("invaders", target.id, "mid");
  // Riding back to a realm that is yours: a patrol, with its own words (it replayed the conquest, Dec 2026).
  const patrol = game.conqueredRealms.includes(target.id);
  const [stage1, stage2] = getCampaignStages(target, patrol);
  const finale = patrol ? patrolFinale(target) : campaignFinale(target.id);
  const stages = patrol ? PATROL_STAGES : STAGES;

  // Where the march stands: a fresh campaign opens on the banner; the last stage fought plays back once; each stage
  // opens on its title card.
  const begun = campaign.stageIndex > 0 || campaign.stageLog.length > 0;
  const [opened, setOpened] = useState(begun || Boolean(duelPanel));
  // Riding to war: her realm's gate stands shut a moment, then opens on the banner (RealmGate; a patrol rides straight in).
  const [gate, setGate] = useState<"gate" | "opening" | "done">(begun || duelPanel || patrol || !theme ? "done" : "gate");
  const [seenAt, setSeenAt] = useState(campaign.skirmish?.at ?? 0);
  const [titled, setTitled] = useState(begun ? campaign.stageIndex : -1);
  const playing = campaign.skirmish && campaign.skirmish.at !== seenAt ? campaign.skirmish : null;
  const stage = campaign.stageIndex;
  const view = duelPanel ? "duel" : !opened ? "opening" : playing ? "battle" : titled !== stage ? "title" : stage >= 2 ? "finale" : "stage";
  const paint =
    view === "opening" ? artFor("domains", target.id) : stageArt(target.id, view === "battle" && playing ? playing.stageIndex + 1 : Math.min(3, stage + 1));

  // The one scene entrance and exit; the page beneath rests while the campaign covers it (ui/useSceneLayer).
  const { sceneClass, leave: closeScene } = useSceneLayer(onClose);
  const closeRef = useRef(closeScene);
  closeRef.current = closeScene;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeRef.current();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  // A title card stands a moment, then opens the stage (or at a tap).
  useEffect(() => {
    if (view !== "title") return;
    const t = window.setTimeout(() => setTitled(stage), TITLE_MS);
    return () => window.clearTimeout(t);
  }, [view, stage]);

  const style = look?.style;
  const card = `cs-card ${look?.paper ?? "book-paper book-ink"}`;

  const canPick = (ch: CampaignChoiceOutcome): { ok: boolean; reason?: string } => {
    if (ch.reqPill && (game.pills?.[ch.reqPill] ?? 0) <= 0) return { ok: false, reason: `Needs 1 ${PILLS.find((p) => p.key === ch.reqPill)?.name ?? ch.reqPill}` };
    if (ch.reqScroll && (game.scrolls?.[ch.reqScroll] ?? 0) <= 0)
      return { ok: false, reason: `Needs 1 ${SCROLL_RECIPES.find((s) => s.key === ch.reqScroll)?.name ?? ch.reqScroll}` };
    if (ch.reqInfluence && (game.fame?.influence ?? 0) < ch.reqInfluence)
      return { ok: false, reason: `Needs ${ch.reqInfluence} Influence (you have ${Math.floor(game.fame?.influence ?? 0)})` };
    // A strength check as Combat Levels: a ratio of 0.9 asks a level below the campaign's (the Martial overhaul).
    const needLv = ch.reqPowerRatio ? target.recommendedPower + Math.round((ch.reqPowerRatio - 1) * 10) : 0;
    if (ch.reqPowerRatio && playerPower < needLv) return { ok: false, reason: `Needs Combat Lv ${needLv}` };
    return { ok: true };
  };

  const seals = <StageSeals stages={stages} shown={playing ? playing.stageIndex : stage} playing={Boolean(playing)} campaign={campaign} game={game} />;

  return createPortal(
    <div role="dialog" aria-modal="true" aria-label={target.name} className={cx("campaign-scene book-ink fixed inset-0 z-[56] overflow-clip bg-[#0d0b09]", gate === "gate" ? "rh-wait" : gate === "opening" && "rh-come", sceneClass)} style={style}>
      <span aria-hidden className="rh-behind absolute inset-0">
        {paint && <img key={paint} src={paint} alt="" decoding="async" className="cs-paint absolute inset-0 h-full w-full object-cover" />}
      </span>
      <div aria-hidden className={cx("cs-shade absolute inset-0", view === "title" && "cs-shade-deep")} />
      <button
        type="button"
        onClick={closeScene}
        aria-label="Close"
        className="pressable absolute right-3 top-[calc(env(safe-area-inset-top)+10px)] z-[3] grid h-11 w-11 place-items-center rounded-full round-lacquer"
      >
        <InkIcon name="close" size={18} />
      </button>

      <div
        key={view === "battle" ? `battle-${playing?.at}` : `${view}-${stage}-${gate === "done"}`}
        className="cs-window absolute inset-0 flex flex-col"
        style={{ paddingTop: "env(safe-area-inset-top)", paddingBottom: "var(--safe-bottom)" }}
      >
        {view === "opening" && gate === "done" && (
          <>
            {foe && <img src={foe} alt="" decoding="async" className="cs-foe pointer-events-none absolute bottom-[38%] right-[-8%] h-[50%] w-auto max-w-[70%] object-contain object-bottom" />}
            <div className="cs-dark relative px-5 pt-5">
              <span className="cq-seal inline-block">
                <Seal glyph="征" tone="vermilion" size={52} stamp />
              </span>
            </div>
            <div className="flex-1" />
            <section className={cx(card, "relative mx-3 mb-3 px-5 pb-5 pt-14 text-center")}>
              {theme && <ThemeFrame theme={theme} />}
              <Medallion url={ruler?.portraitUrl} glyph={look?.glyph} alt={target.rulerName} />
              <div className="relative">
                <p className="cq-rise text-[11px] font-bold uppercase tracking-[0.28em] text-[color:var(--book-ink)]" style={{ animationDelay: "0.3s" }}>
                  {target.realmTier}
                </p>
                <h1 className="cq-rise mt-0.5 font-heading text-[26px] leading-tight text-ink" style={{ animationDelay: "0.4s" }}>
                  {target.name}
                </h1>
                <p className="cq-rise mt-1 text-[12.5px] italic text-ink-3" style={{ animationDelay: "0.55s" }}>
                  {patrol ? `${target.rulerName} · Patrol` : `${target.rulerName} · against ${target.enemyName}`}
                </p>
                {theme && <ThemeDivider theme={theme} small className="cq-rise mt-2" />}
                <p className="cq-rise mt-3 text-left text-[14px] italic leading-[1.7] text-ink-2" style={{ animationDelay: "0.8s" }}>
                  {sceneText(personalize(target.miniStory))}
                </p>
                <div className="cq-rise mx-6 mt-4" style={{ animationDelay: "1.1s" }}>
                  <Button variant="primary" block className="btn-martial-surge" onClick={() => setOpened(true)}>
                    Raise the banner
                  </Button>
                </div>
              </div>
            </section>
          </>
        )}

        {view === "title" && (
          <button type="button" onClick={() => setTitled(stage)} className="cs-dark relative flex flex-1 flex-col items-center justify-center px-8 text-center" aria-label="Go on">
            <span className="relative grid place-items-center">
              <span aria-hidden className="cq-ray cs-ray absolute h-64 w-64 rounded-full" />
              <span className="cq-seal relative">
                <Seal glyph={stages[Math.min(2, stage)].glyph} tone="vermilion" size={96} stamp />
              </span>
            </span>
            <p className="cq-rise mt-7 text-[12px] font-bold uppercase tracking-[0.32em] text-[color:var(--book-ink)]" style={{ animationDelay: "0.8s" }}>
              {ROMAN[Math.min(2, stage)]} · {stages[Math.min(2, stage)].label}
            </p>
            <h2 className="cq-rise mt-2 font-heading text-[30px] leading-tight text-white" style={{ animationDelay: "1s" }}>
              {stage === 0 ? stage1.subtitle : stage === 1 ? stage2.subtitle : finale.place}
            </h2>
            {theme && <ThemeDivider theme={theme} className="cq-rise mt-4" />}
            <p className="cq-rise mt-3 text-[13px] italic text-white/75" style={{ animationDelay: "1.3s" }}>
              {target.name}
            </p>
          </button>
        )}

        {view === "stage" && (
          <>
            {seals}
            {/* The window scrolls as a whole under the seals (owner, Dec 2026: no small box, no words under her corners). */}
            <div className="cs-fade-top min-h-0 flex-1 overflow-y-auto overscroll-contain">
            <div className="flex min-h-full flex-col">
            <div className="min-h-6 flex-1" />
            <section className={cx(card, "relative mx-3 mb-3", capClass(theme))}>
              {theme && <ThemeFrame theme={theme} />}
              <div className="relative px-5 pb-5 pt-6">
                {(() => {
                  const s = stage === 0 ? stage1 : stage2;
                  return (
                    <>
                      {/* A patrol's first stage is named as its seal is ("The Roads"): said once. */}
                      {stages[stage].label !== (s.subtitle || s.title) && (
                        <p className="text-center text-[11px] font-bold uppercase tracking-[0.26em] text-[color:var(--book-ink)]">{stages[stage].label}</p>
                      )}
                      <h2 className="mt-1 text-center font-heading text-[22px] leading-tight text-ink">{s.subtitle || s.title}</h2>
                      {theme && <ThemeDivider theme={theme} small className="mt-2" />}
                      <p className="story-prose mt-3 text-[14.5px] leading-[1.7] text-ink">{sceneText(personalize(s.narrative))}</p>
                      <Stagger className="mt-4 space-y-2">
                        {s.choices.map((ch, idx) => {
                          const check = canPick(ch);
                          return (
                            <button
                              key={ch.label}
                              type="button"
                              disabled={!check.ok}
                              onClick={() => onResolveChoice(idx)}
                              className="answer pressable"
                            >
                              <span aria-hidden className="answer-mark font-heading text-[13px]">
                                {["壹", "貳", "參", "肆"][idx] ?? "·"}
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="block text-[13.5px] font-bold leading-snug text-ink">{ch.label}</span>
                                <span className="mt-0.5 block text-[11.5px] leading-snug text-ink-3">
                                  {check.ok ? ch.hint : <><span className="font-semibold text-vermilion">{check.reason}</span> · {ch.hint}</>}
                                </span>
                              </span>
                            </button>
                          );
                        })}
                      </Stagger>
                      <Withdraw onAbandon={onAbandonCampaign} />
                    </>
                  );
                })()}
              </div>
            </section>
            </div>
            </div>
          </>
        )}

        {view === "battle" && playing && (
          <>
            {seals}
            <div className="flex-1" />
            <Battle stages={stages} patrol={patrol} target={target} skirmish={playing} hpPct={campaign.heroHpPct} onMarchOn={() => setSeenAt(playing.at)} />
          </>
        )}

        {view === "finale" && (
          <>
            {seals}
            {foe && <img src={foe} alt="" decoding="async" className="cs-foe pointer-events-none absolute bottom-[34%] right-[-8%] h-[50%] w-auto max-w-[70%] object-contain object-bottom" />}
            <div className="flex-1" />
            <section className={cx(card, "relative mx-3 mb-3 px-5 pb-3 pt-6", capClass(theme))}>
              {theme && <ThemeFrame theme={theme} />}
              <div className="relative">
                <p className="text-center text-[11px] font-bold uppercase tracking-[0.26em] text-[color:var(--book-ink)]">{patrol ? "Last Fight" : "Throne Duel"}</p>
                <h2 className="mt-1 text-center font-heading text-[22px] leading-tight text-ink">{finale.place}</h2>
                {theme && <ThemeDivider theme={theme} small className="mt-2" />}
                {finale.line && <p className="story-prose mt-3 text-[14.5px] italic leading-[1.7] text-ink">{finale.line}</p>}
                <p className="story-prose mt-3 text-[14.5px] leading-[1.7] text-ink">
                  {finale.stand ?? (
                    <>
                      {target.enemyName} makes {finale.them === "them" ? "their" : finale.them === "her" ? "her" : "his"} last stand while {target.rulerName} watches.
                      Defeat {finale.them} to deliver your verdict.
                    </>
                  )}
                </p>
                <Button variant="primary" block className="btn-martial-surge mx-auto mt-4 w-[calc(100%-48px)]" onClick={onLaunchBossDuel}>
                  {patrol ? "Break them" : `Confront ${target.enemyName}`}
                </Button>
                <Withdraw onAbandon={onAbandonCampaign} />
              </div>
            </section>
          </>
        )}

        {view === "duel" && (
          <>
            <header className="cs-dark px-16 pt-4 text-center">
              <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[color:var(--book-ink)]">III · {stages[2].label}</p>
              <h1 className="mt-0.5 font-heading text-[20px] leading-tight text-white">{finale.place}</h1>
              {theme && <ThemeDivider theme={theme} small className="mt-1.5" />}
            </header>
            <div className="smooth-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 pb-4 pt-3">{duelPanel}</div>
          </>
        )}
      </div>
      {gate !== "done" && theme && (
        <RealmGate
          realmId={target.id}
          eyebrow="Ride to war"
          title={target.name}
          line={`${target.rulerName} · against ${target.enemyName}`}
          theme={theme}
          behind={paint}
          onOpening={() => setGate("opening")}
          onDone={() => setGate("done")}
        />
      )}
    </div>,
    document.body
  );
};

/** Her portrait, ringed in her ink, half over the card's top edge, with her seal. */
const Withdraw: React.FC<{ onAbandon: () => void }> = ({ onAbandon }) => (
  <div className="mt-1 text-center">
    <Button variant="quiet" size="sm" onClick={onAbandon} className="text-ink-3">
      Withdraw
    </Button>
  </div>
);

/** The march so far, over the painting: three seals on a line in her ink, and what the squad carries. */
const StageSeals: React.FC<{ shown: number; playing: boolean; campaign: CampaignState; game: GameState; stages?: typeof STAGES }> = ({ shown, playing, campaign, game, stages = STAGES }) => {
  const marshal = throneCampaignBonus(game);
  const chips = [
    `Squad ${campaign.heroHpPct}%`,
    campaign.heroAtkBuffPct > 0 ? `Morale +${campaign.heroAtkBuffPct}%` : "",
    marshal > 0 ? `Marshal +${Math.round(marshal * 100)}%` : "",
    campaign.bossWeakenPct > 0 ? `Boss −${campaign.bossWeakenPct}%` : campaign.bossWeakenPct < 0 ? `Ambushed +${Math.abs(campaign.bossWeakenPct)}%` : "",
    campaign.bonusStones > 0 ? `+${campaign.bonusStones} stones` : "",
  ].filter(Boolean);
  return (
    <div className="cs-dark relative pl-4 pr-16 pt-3">
      <ol className="flex items-start" aria-label="Campaign stages">
        {stages.map((st, idx) => {
          const done = shown > idx || (playing && shown === idx);
          const active = shown === idx && !done;
          return (
            <li key={st.label} className="relative flex flex-1 flex-col items-center" aria-current={active ? "step" : undefined}>
              {idx > 0 && (
                <span aria-hidden className="absolute right-1/2 top-[16px] mr-[19px] h-[2px] w-[calc(100%-38px)] overflow-hidden rounded-full bg-white/20">
                  <span
                    className="block h-full origin-left bg-[color:var(--book-ink)] transition-transform duration-500 ease-out"
                    style={{ transform: `scaleX(${shown >= idx ? 1 : 0})` }}
                  />
                </span>
              )}
              <Seal
                key={`${st.glyph}-${done ? "d" : active ? "a" : "f"}`}
                glyph={done ? "成" : st.glyph}
                tone={done ? "jade" : active ? "vermilion" : "muted"}
                size={34}
                stamp={active || done}
              />
              <span className={cx("mt-1 text-center text-[10.5px] leading-tight", active ? "font-bold text-white" : "font-medium text-white/65")}>{st.label}</span>
            </li>
          );
        })}
      </ol>
      <div className="mt-2 flex flex-wrap justify-center gap-1.5">
        {chips.map((c) => (
          <span key={c} className="rounded-full bg-black/50 px-2 py-0.5 text-[11px] font-semibold tabular-nums text-white/90">
            {c}
          </span>
        ))}
      </div>
    </div>
  );
};

/** A stage as it was fought, over its painting: the lines clash, the bars drain, the tale comes in line by line, the seal falls. */
const Battle: React.FC<{ target: RealmTarget; skirmish: CampaignSkirmish; hpPct: number; onMarchOn: () => void; stages?: typeof STAGES; patrol?: boolean }> = ({ target, skirmish, hpPct, onMarchOn, stages = STAGES, patrol }) => {
  const [before, after] = skirmish.squad ?? [Math.min(120, hpPct + skirmish.loss), hpPct];
  const doneAt = 0.6 + skirmish.lines.length * LINE_GAP;
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), doneAt * 1000);
    return () => window.clearTimeout(t);
  }, [doneAt]);
  // The squad bar starts where the stage found it and drains to what it left.
  const full = Math.max(100, before);
  const ours = Math.max(0.05, Math.min(1, after / Math.max(1, before)));
  return (
    <section className="cs-dark cs-glass relative mx-3 mb-3 rounded-md px-4 pb-4 pt-4">
      <span className="cs-stamp absolute -top-7 right-4" style={{ animationDelay: `${doneAt - 0.3}s` }}>
        <Seal glyph={skirmish.rout ? "潰" : "破"} tone="vermilion" size={58} stamp />
      </span>
      <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[color:var(--book-ink)]">{stages[skirmish.stageIndex]?.label}</p>
      <h2 className="mt-0.5 pr-16 font-heading text-[19px] leading-tight text-white">{skirmish.title}</h2>
      <div className="cs-clash mt-3 space-y-1.5">
        <div>
          <div className="mb-0.5 flex justify-between text-[11px] font-semibold text-white/90">
            <span>Your banner</span>
            <span className="tabular-nums">
              {before}% → {after}%
            </span>
          </div>
          <div className="h-2 bar-groove overflow-hidden rounded-full">
            <div className="h-full" style={{ width: `${(before / full) * 100}%` }}>
              <div className="cs-bar h-full rounded-full bar-jade" style={{ ["--cs-to" as string]: ours }} />
            </div>
          </div>
        </div>
        <div>
          <div className="mb-0.5 text-[11px] font-semibold text-white/90">{target.enemyName}’s line</div>
          <div className="h-2 bar-groove overflow-hidden rounded-full">
            <div className="cs-bar h-full rounded-full bar-cinnabar" style={{ ["--cs-to" as string]: 0 }} />
          </div>
        </div>
      </div>
      <ul className="mt-3 space-y-1.5">
        {skirmish.lines.map((line, i) => (
          <li
            key={i}
            className={cx("cs-line text-[13px] leading-relaxed", i === skirmish.lines.length - 1 ? "font-semibold text-white" : "text-white/80")}
            style={{ animationDelay: `${0.6 + i * LINE_GAP}s` }}
          >
            {line}
          </li>
        ))}
      </ul>
      <div className="cs-after mt-4" style={{ animationDelay: `${doneAt}s` }}>
        <Button variant="primary" block disabled={!ready} onClick={onMarchOn}>
          {skirmish.stageIndex >= 1 ? (patrol ? "On to the last of them" : "On to the duel") : patrol ? "Ride on" : "March on"}
        </Button>
      </div>
    </section>
  );
};
