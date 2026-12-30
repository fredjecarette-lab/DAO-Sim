// "Her Court": what you do when you travel to a domain maiden's realm. Hold court for tribute
// and news, judge a petition beside her, swear a pact, wed her and rule her domain.

import { courtReq } from "../../game/realmOath";
import "./campaign.css";
import React, { useState } from "react";
import { formatNum } from "../../utils/formatNum";
import { sceneText } from "../ui/SceneText";
import type { GameState, PillKey, ResourceKey } from "../../types/game";
import type { DomainPetitionOption, DomainStage } from "../../types/companionStory";
import { SpoilChips } from "./SpoilsCard";
import { captureRewardOrigin, emitItemBurst, emitStatBurst } from "../RewardFlyOverlay";
import { queueRewardBurst } from "../../game/engine";
import { RESOURCES } from "../../data/craftingData";
import { PILLS } from "../../data/gameData";
import {
  DOMAIN_STAGE_LABEL,
  DOMAIN_STAGE_ORDER,
  courtProgress,
  courtReadyIn,
  courtTribute,
  domainStage,
  getDomainCourt,
  maidenQuestDone,
  petitionOptionVisible,
  shortName,
  WEDDING_BOND_SCENES,
} from "../../data/domains";
import { Button, EmptyState, Panel, ScrollHeader, Seal, cx, resolveItemArt } from "../ui";
import { Collapse, ReqChip, type ReqItem } from "../companions/shared";
import { formatDuration } from "../../data/timedActions";
import { WeddingPages, type WeddingPage } from "../companions/WeddingPages";
import { DreamPanel } from "../companions/DreamPanel";
import { UnwrittenPanel } from "../companions/UnwrittenPanel";
import { courtReactions } from "../../game/household";
import { personalize } from "../../game/playerName";
import { quoteLine } from "../../hooks/useDomainActions";
import { COURT_ORDER_GAIN, REALM_REGION } from "../../game/realmCourts";
import { regionOrder } from "../../game/throneBonus";
import { maidenLook } from "../companions/maidenLook";
import { capClass, ThemeDivider, ThemeFrame } from "../companions/bookThemes";
import { courtFavour } from "../../game/realmHall";

export interface DomainActions {
  handleReadPlaceNote: (realmId: string, placeId: string) => void;
  handleAskTopic: (realmId: string, topicId: string) => void;
  handleTakeStroll: (realmId: string) => void;
  handleSpendNight: (realmId: string, nightId: string, answer?: number) => void;
  /** Chi Yue's face after her ledge night (game/realmHall.ts faceOf). */
  handleSetFace: (realmId: string, face: "now" | "then") => void;
  /** The Concord of Thrones: hold a summit (its answer, the first time) or read it again. */
  handleHoldSummit: (sceneId: string, answer?: number) => void;
  handleClaimRegalia: (realmId: string, slot: import("../../data/realmHalls/types").RegaliaSlot) => void;
  handleHoldCourt: (realmId: string) => void;
  handleClaimCourt: (realmId: string) => void;
  handleResolveDomainPetition: (realmId: string, optionIndex: number) => void;
  handleSwearPact: (realmId: string) => void;
  handleWedDomain: (realmId: string, residence: "domain" | "sect") => void;
  handleSetDomainResidence: (realmId: string, residence: "domain" | "sect") => void;
  handleDismissCourtScene: (realmId: string) => void;
  handleTellDream: (companionId: string) => void;
  handleAdvanceDream: (companionId: string) => void;
  /** Share the waiting step of her Unwritten arc (game/unwritten.ts). */
  handleShareUnwritten?: (companionId: string, choice: number) => void;
}

const STAGE_GLYPH: Record<DomainStage, string> = { aligned: "盟", sworn: "誓", pact: "契", wed: "囍" };

/** What opened a hidden choice at court (a petition option's req), in a few words. */
export function reqNote(r: NonNullable<DomainPetitionOption["req"]>): string {
  if (r.minAffection) return "her affection opened this";
  if (r.minAwe) return "her awe opened this";
  if (r.minCorruption) return "her heart in shadow opened this";
  return "your past deeds opened this";
}

type PendingCourt = NonNullable<NonNullable<GameState["domainCourts"]>[string]["pendingCourt"]>;

/** The tribute flying from the claim button: stones to their counter, her realm's goods and the Insight into the
 * loot feed, her Affection rising where you tapped. Call it just before claiming. */
export function celebrateTribute(t: PendingCourt): void {
  const origin = captureRewardOrigin() ?? { x: window.innerWidth / 2, y: window.innerHeight * 0.6 };
  queueRewardBurst("stones", t.stones, 0);
  if (t.resourceKey && t.resourceQty) {
    const name = RESOURCES[t.resourceKey as ResourceKey]?.name ?? t.resourceKey;
    emitItemBurst([{ src: resolveItemArt("resource", t.resourceKey).src, name, qty: t.resourceQty }], origin, { lift: 90, size: 30 });
  }
  if (t.insight) queueRewardBurst("insight", t.insight, 260);
  if (t.missed) emitStatBurst([{ key: "affection", amount: t.missed, label: "Affection" }], origin);
}

/** The rest of a tribute, beside the stones and goods: her favour, the news's insight, her missing you. */
export const TributeExtras: React.FC<{ t: PendingCourt }> = ({ t }) => (
  <>
    <li className="flex items-center gap-1.5 rounded-full bg-paper-4 py-1 pl-1.5 pr-2.5 text-[12.5px] font-semibold tabular-nums text-ink-2">
      <span aria-hidden className="font-heading text-[14px] text-[color:var(--book-ink)]">恩</span>+{t.favour} favour
    </li>
    {t.insight ? (
      <li className="flex items-center gap-1.5 rounded-full bg-paper-4 py-1 pl-1.5 pr-2.5 text-[12.5px] font-semibold tabular-nums text-ink-2">
        <span aria-hidden className="font-heading text-[14px] text-jade">悟</span>+{t.insight} Insight
      </li>
    ) : null}
    {t.missed ? (
      <li className="flex items-center gap-1.5 rounded-full bg-vermilion/10 py-1 pl-1.5 pr-2.5 text-[12.5px] font-semibold tabular-nums text-vermilion">
        <span aria-hidden>♥</span>+{t.missed} Affection
      </li>
    ) : null}
  </>
);

/** Renders *actions* in italics. */
const Prose: React.FC<{ text: string }> = ({ text }) => {
  const paras = text.split(/\n\n+/);
  // The drop cap opens the story, not your own beat above it (a ruling's `*You rule: …*`).
  const cap = Math.max(0, paras.findIndex((p) => !/^\*\s*You\b/.test(p.trim())));
  return (
    <div className="space-y-2">
      {paras.map((para, i) => (
        <p key={i} className={cx("text-[13px] leading-relaxed text-ink-2", i === cap && "story-prose")}>
          {sceneText(para, "text-ink-3")}
        </p>
      ))}
    </div>
  );
};

export const DomainCourtPanel: React.FC<{
  game: GameState;
  realmId: string;
  now: number;
  actions: DomainActions;
  onTalk: (companionId: string) => void;
  /** Inside her hall (RealmHall.tsx): the hall shows her court's name and your bond, so the first window goes;
   * holding court and hearing a petition play as her court's scene (onHold, onHearPetition). */
  bare?: boolean;
  onHold?: () => void;
  onHearPetition?: () => void;
}> = ({ game, realmId, now, actions, onTalk, bare, onHold, onHearPetition }) => {
  const [pages, setPages] = useState<WeddingPage[] | null>(null);
  const court = getDomainCourt(realmId);
  const stage = domainStage(game, realmId);
  if (!court) return null;
  const her = game.companions.find((c) => c.id === court.companionId);
  if (!her) return null;
  if (!stage) {
    return (
      <Panel>
        <EmptyState glyph="閉" title="Court closed" body={`Needs ${court.courtName} allied or subdued`} />
      </Panel>
    );
  }
  const p = courtProgress(game, realmId);
  const short = shortName(her.name);
  const readyIn = courtReadyIn(game, realmId, now);
  const tribute = courtTribute(game, realmId, now);
  const petition = p.openPetition ? court.petitions.find((x) => x.id === p.openPetition) : undefined;
  const stageIdx = DOMAIN_STAGE_ORDER.indexOf(stage);
  const resName = (k: string) => RESOURCES[k as ResourceKey]?.name ?? k;
  const pillName = (k: string) => PILLS.find((x) => x.key === k)?.name ?? k;
  const atCourt = her.staysInDomain;
  // Her realm's Order at the Throne, once you hold audiences (game/realmCourts.ts).
  const throneRegion = REALM_REGION[realmId];
  const throneOrder = game.throne && throneRegion !== undefined ? regionOrder(game, throneRegion) : null;
  const pactPages = (): WeddingPage[] => [
    { title: court.pact.name, stage: "proposal", text: personalize(`${court.pact.scene}\n\n${quoteLine(court.pact.vowLine)}`) },
  ];
  const weddingPages = (residence: "domain" | "sect"): WeddingPage[] => [
    {
      title: court.wedding.name,
      stage: "wedding",
      text: personalize(court.wedding.ceremony),
      extra: (() => {
        // Your court finds the bride, as at a household wedding (game/household.ts).
        const r = courtReactions(game, her.id);
        return r.length ? (
          <div className="mt-4 space-y-2">
            {r.map((x) => (
              <div key={x.id} className="rounded-md bg-paper-4 px-3 py-2">
                <p className="text-[12px] font-bold text-gold">{x.name}</p>
                <p className="text-[13.5px] leading-relaxed text-ink">{sceneText(personalize(x.text), "text-ink-3")}</p>
              </div>
            ))}
          </div>
        ) : null;
      })(),
    },
    { title: "The wedding night", stage: "night", text: personalize(court.wedding.night) },
    {
      title: "The morning after",
      stage: "morning",
      text: personalize(
        [court.wedding.morning, quoteLine(residence === "domain" ? court.wedding.stayLine : court.wedding.comeHomeLine)].filter(Boolean).join("\n\n"),
      ),
    },
  ];

  const reqChips = (r: {
    affection: number;
    trust: number;
    stones: number;
    resources?: Partial<Record<ResourceKey, number>>;
    pills?: Partial<Record<PillKey, number>>;
  }, bondScenes = 0) => {
    const chips: { label: string; met: boolean; item?: ReqItem }[] = [
      ...(bondScenes ? [{ label: `Bond scene ${bondScenes}`, met: (her.completedMilestones?.length ?? 0) >= bondScenes }] : []),
      { label: `Affection ${r.affection}`, met: her.affection >= r.affection },
      { label: `Trust ${r.trust}`, met: her.trust >= r.trust },
      { label: `${formatNum(r.stones)} Stones`, met: game.stones >= r.stones },
      ...Object.entries(r.resources ?? {}).map(([k, n]) => ({
        label: `${n} ${resName(k)}`,
        met: (game.resources[k as ResourceKey] ?? 0) >= (n ?? 0),
        item: { kind: "resource" as const, key: k },
      })),
      ...Object.entries(r.pills ?? {}).map(([k, n]) => ({
        label: `${n} ${pillName(k)}`,
        met: (game.pills[k as PillKey] ?? 0) >= (n ?? 0),
        item: { kind: "pill" as const, key: k },
      })),
    ];
    return { chips, ok: chips.every((c) => c.met) };
  };

  // Her court wears her colours (her book's paper, ink and flourishes), as her campaign, talks and scenes do.
  const look = maidenLook(her.id);
  // Short cards: her smaller corners, the words set in to clear them (owner, Dec 2026: titles sat on her flourish).
  const herPaper = look ? cx("court-card relative", look.paper, capClass(look.theme)) : undefined;
  const frame = look && <ThemeFrame theme={look.theme} small />;
  const divider = look && <ThemeDivider theme={look.theme} small className="-mt-1 mb-2" />;

  return (
    <div className="court-of-her book-ink space-y-4" style={look?.style}>
      {/* Where things stand */}
      {!bare && <Panel className={herPaper}>
        {frame}
        <ScrollHeader title={court.courtName} meta={throneOrder === null ? DOMAIN_STAGE_LABEL[stage] : `${DOMAIN_STAGE_LABEL[stage]} · Order ${throneOrder}`} />
        <p className="text-[12.5px] leading-relaxed text-ink-2">{court.courtDesc}</p>
        <ol className="mt-3 grid grid-cols-4 gap-1.5" aria-label="Your bond with this domain">
          {DOMAIN_STAGE_ORDER.map((s, i) => (
            <li key={s} className="flex flex-col items-center gap-1 text-center">
              <Seal glyph={STAGE_GLYPH[s]} tone={i <= stageIdx ? (s === "wed" ? "vermilion" : "jade") : "muted"} size={30} />
              <span className={cx("text-[11px] font-semibold leading-tight", i <= stageIdx ? "text-ink" : "text-ink-3")}>
                {DOMAIN_STAGE_LABEL[s].split(" · ")[0]}
              </span>
            </li>
          ))}
        </ol>
        {p.wed && (
          <p className="mt-3 text-[12px] font-semibold text-vermilion">
            You rule here as {court.playerTitle}. {her.name} is your {court.consortTitle}.
          </p>
        )}
      </Panel>}

      {/* Last scene */}
      {p.lastScene && !bare && (
        <Panel animate className={herPaper}>
          {frame}
          <ScrollHeader title={p.lastScene.title} />
          {divider}
          <Prose text={p.lastScene.text} />
          <Button variant="quiet" size="sm" className="mt-2 text-ink-3" onClick={() => actions.handleDismissCourtScene(realmId)}>
            Close
          </Button>
        </Panel>
      )}

      {/* Petition before the court: in her hall, a door to her court's scene. */}
      {petition && bare && onHearPetition && (
        <Panel animate className={herPaper}>
          {frame}
          <ScrollHeader title={petition.title} meta={throneOrder === null ? "Petition" : `Petition · Order +${COURT_ORDER_GAIN}`} />
          <Button fx="shimmer" variant="primary" block size="sm" onClick={onHearPetition}>
            Hear the petition
          </Button>
        </Panel>
      )}
      {petition && !(bare && onHearPetition) && (
        <Panel animate className={herPaper}>
          {frame}
          <ScrollHeader title={petition.title} meta={throneOrder === null ? "Petition" : `Petition · Order +${COURT_ORDER_GAIN}`} />
          {divider}
          <Prose text={petition.text} />
          <div className="mt-3 space-y-2">
            {petition.options.map((opt, i) =>
              petitionOptionVisible(opt, her, game) ? (
                <button key={i} type="button" className="answer pressable text-[13px] font-semibold leading-snug text-ink" onClick={() => actions.handleResolveDomainPetition(realmId, i)}><span className="min-w-0">
                  {opt.label}
                  {opt.req ? <span className="ml-1 text-[11px] font-normal text-ink-3">· {reqNote(opt.req)}</span> : null}
                </span></button>
              ) : null
            )}
          </div>
        </Panel>
      )}

      {/* Hold court */}
      <Panel className={bare ? herPaper : undefined}>

        {bare && frame}
        <ScrollHeader title="Hold court" meta={p.visits > 0 ? `${p.visits} ${p.visits === 1 ? "visit" : "visits"}` : "First visit"} />
        {!atCourt && p.wed ? (
          <p className="text-[12.5px] leading-relaxed text-ink-2">
            {her.name} lives at Cloudpeak · her stewards send tribute
          </p>
        ) : (
          <p className="text-[12.5px] leading-relaxed text-ink-2">
            Tribute ≈ +{tribute.stones} Stones · +{courtFavour(game, realmId)} favour · news · petitions
          </p>
        )}
        {p.pendingCourt ? (
          // The tribute laid before the throne, waiting to be taken.
          <div className="mt-3 rounded-md bg-paper-4/70 p-3">
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[color:var(--book-ink)]">Tribute waiting</p>
            <SpoilChips
              stones={p.pendingCourt.stones}
              resources={p.pendingCourt.resourceKey && p.pendingCourt.resourceQty ? [{ key: p.pendingCourt.resourceKey, qty: p.pendingCourt.resourceQty }] : []}
              extra={<TributeExtras t={p.pendingCourt} />}
            />
            <Button
              fx="shimmer"
              variant="gold"
              block
              size="sm"
              className="mt-3"
              onClick={() => {
                celebrateTribute(p.pendingCourt!);
                actions.handleClaimCourt(realmId);
              }}
            >
              Claim tribute
            </Button>
          </div>
        ) : (
          <div className="mt-3 flex gap-2">
            <Button
              fx={readyIn === 0 && !petition ? "shimmer" : undefined}
              variant="jade"
              size="sm"
              className="flex-1"
              disabled={readyIn > 0 || Boolean(petition)}
              onClick={() => (onHold ? onHold() : actions.handleHoldCourt(realmId))}
            >
              {petition ? "Petition waiting" : readyIn > 0 ? `Court again in ${formatDuration(readyIn)}` : "Hold court"}
            </Button>
            {!bare && (
              <Button variant="ghost" size="sm" onClick={() => onTalk(her.id)}>
                Talk to {short}
              </Button>
            )}
          </div>
        )}
      </Panel>

      {/* Next step: questline → pact → wedding */}
      {stage === "aligned" && (
        <Panel className={bare ? herPaper : undefined}>

          {bare && frame}
          <ScrollHeader title="Win her trust" />
          <p className="text-[12.5px] leading-relaxed text-ink-2">
            {maidenQuestDone(game, her.id)
              ? `${short} is ready to swear herself to you.`
              : `Needs ${short}’s tale · her page › Story`}
          </p>
        </Panel>
      )}

      {stage === "sworn" &&
        (() => {
          const { chips, ok } = reqChips(courtReq(game, court, "pact"));
          return (
            <Panel className={bare ? herPaper : undefined}>

              {bare && frame}
              <ScrollHeader title={court.pact.name} meta="Pact" />
              <p className="text-[12.5px] leading-relaxed text-ink-2">{court.pact.desc}</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {chips.map((c) => (
                  <ReqChip key={c.label} label={c.label} met={c.met} item={c.item} />
                ))}
              </div>
              <Button fx="shimmer" variant="gold" block size="sm" className="mt-3" disabled={!ok} onClick={() => { actions.handleSwearPact(realmId); setPages(pactPages()); }}>
                {ok ? "Swear the pact" : "Not ready yet"}
              </Button>
            </Panel>
          );
        })()}

      {stage === "pact" &&
        (() => {
          const { chips, ok } = reqChips(courtReq(game, court, "wedding"), WEDDING_BOND_SCENES);
          return (
            <Panel className={bare ? herPaper : undefined}>

              {bare && frame}
              <ScrollHeader title={court.wedding.name} meta="Wedding" />
              <p className="text-[12.5px] leading-relaxed text-ink-2">{court.wedding.desc}</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {chips.map((c) => (
                  <ReqChip key={c.label} label={c.label} met={c.met} item={c.item} />
                ))}
              </div>
              <p className="mt-2 text-[11.5px] text-ink-3">Choose where she lives · change it on any visit</p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <Button fx="ascend" variant="primary" size="sm" disabled={!ok} onClick={() => { actions.handleWedDomain(realmId, "domain"); setPages(weddingPages("domain")); }}>
                  Wed · she rules here
                </Button>
                <Button fx="ascend" variant="gold" size="sm" disabled={!ok} onClick={() => { actions.handleWedDomain(realmId, "sect"); setPages(weddingPages("sect")); }}>
                  Wed · bring her home
                </Button>
              </div>
            </Panel>
          );
        })()}

      {stage === "wed" && (
        <Panel className={bare ? herPaper : undefined}>

          {bare && frame}
          <ScrollHeader title="Where she lives" />
          <p className="text-[12.5px] leading-relaxed text-ink-2">
            {atCourt
              ? `Rules ${court.courtName} · at Cloudpeak she joins your sect and party`
              : `At Cloudpeak with you`}
          </p>
          <Button variant="ghost" block size="sm" className="mt-2" onClick={() => actions.handleSetDomainResidence(realmId, atCourt ? "sect" : "domain")}>
            {atCourt ? "Bring her home to Cloudpeak" : `Let her rule ${court.courtName} again`}
          </Button>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <Button variant="quiet" size="sm" onClick={() => setPages(pactPages())}>
              Relive the pact
            </Button>
            <Button variant="quiet" size="sm" onClick={() => setPages(weddingPages(atCourt ? "domain" : "sect"))}>
              Relive the wedding
            </Button>
          </div>
        </Panel>
      )}

      {/* Her thread (game/unwritten.ts): her turn from the Script's part to your side, at her court. */}
      {actions.handleShareUnwritten && (
        <UnwrittenPanel game={game} c={her} onShare={actions.handleShareUnwritten} className={bare ? herPaper : undefined} frame={bare ? frame : undefined} />
      )}

      {/* Her dream (game/dreams.ts): two of a sovereign's chapters need you here, at her court. */}
      {her.recruited && <DreamPanel game={game} c={her} now={now} onTell={actions.handleTellDream} onAdvance={actions.handleAdvanceDream} atCourt className={bare ? herPaper : undefined} frame={bare ? frame : undefined} />}

      {/* Chronicle */}
      {p.newsRead.length > 0 && (
        <Panel className={bare ? herPaper : undefined}>

          {bare && frame}
          <Collapse title={`News · ${p.newsRead.length}/${court.news.length}`}>
            <ul className="space-y-2.5">
              {court.news
                .filter((n) => p.newsRead.includes(n.id))
                .map((n) => (
                  <li key={n.id}>
                    <div className="text-[12.5px] font-bold text-ink">{n.title}</div>
                    <p className="text-[12px] leading-relaxed text-ink-2">{sceneText(personalize(n.text))}</p>
                  </li>
                ))}
            </ul>
          </Collapse>
        </Panel>
      )}
      {pages && <WeddingPages c={her} pages={pages} onClose={() => setPages(null)} doneLabel={pages.length > 1 ? "Begin your life together" : "Go on"} />}
    </div>
  );
};
