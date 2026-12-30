import { tableProgress } from "../../game/gameTable";
import { openGameTable } from "../../utils/gameTableOpen";
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gearArtKey } from "../../game/gearArt";
import { showWhereToFind } from "../../data/itemSources";
import { createPortal } from "react-dom";
import "./campaign.css";
import "./realmHall.css";
import type { GameState, ResourceKey } from "../../types/game";
import type { DomainStage } from "../../types/companionStory";
import { artFor } from "../../data/artRegistry";
import { RARITY_MULT, RESOURCES } from "../../data/craftingData";
import { REALM_TARGETS } from "../../data/gameData";
import { courtProgress, courtReadyIn, DOMAIN_STAGE_LABEL, DOMAIN_STAGE_ORDER, domainStage, getDomainCourt, shortName, stageAtLeast } from "../../data/domains";
import { realmHall } from "../../data/realmHalls";
import type { RealmHallDef, RegaliaSlot } from "../../data/realmHalls/types";
import { REGALIA_RARITY, REGALIA_SET, REGALIA_SLOTS, regaliaId, regaliaRecipe } from "../../data/martial/regalia";
import {
  courtFavour,
  favourOf,
  HALL_TUNING,
  hallPortraits,
  heldRegalia,
  hallThreadReady,
  portraitArtId,
  nextNoteNeeds,
  nextStroll,
  notesOpen,
  notesRead,
  rankOf,
  regaliaBlock,
  regaliaCost,
  regaliaStageNeeded,
  strollFind,
  strollReadyIn,
  topicHeard,
  topicOpen,
  shownTopics,
  unheardTopics,
  unreadNotes,
  faceOf,
  nightBlock,
  nightSeen,
  playKeys,
  NIGHT_STAGE,
  realmNights,
  unspentNights,
} from "../../game/realmHall";
import type { RealmNightDef } from "../../data/realmNights/types";
import { markArtSeen } from "../../game/artSeen";
import { formatDuration } from "../../data/timedActions";
import { formatNum } from "../../utils/formatNum";
import { personalize } from "../../game/playerName";
import { sceneText } from "../ui/SceneText";
import { Button, FoldToggle, InkIcon, ItemIcon, Seal, SmoothCollapse, Stagger, cx, useSceneLayer } from "../ui";
import { capClass, ThemeDivider, ThemeFrame } from "../companions/bookThemes";
import { maidenLook, Medallion, ThemeCorner, type MaidenLook } from "../companions/maidenLook";
import { MaidenProse, MaidenWindow } from "../companions/MaidenScene";
import { NIGHT_NUM, NightScene } from "../companions/NightScene";
import { DomainCourtPanel, type DomainActions } from "./DomainCourtPanel";
import { CourtScene } from "./CourtScene";
import { ArtReveal } from "../ArtReveal";
import { REALM_SHORT } from "./PlaceSheet";
import { useAnimatedNumber } from "../RewardFlyOverlay";

/**
 * A realm maiden's hall: her court as a place you walk into, over the whole screen in her colours and flourishes
 * (owner, Dec 2026: “the pinnacle of the game… full screen, illustrated in her style”). Its rooms: the throne room
 * (court, petitions, pact, wedding), her chambers (things to ask her about), her realm (five places, each with three
 * notes of lore that open as the bond deepens, and strolls with her), and her treasury (her realm's regalia, bought
 * with her favour). Each room stands on its own painting (`realmhall/<realm>_<room or place>`, else her realm's).
 * Rules in game/realmHall.ts, words in data/realmHalls.
 */

type Room = "hall" | "throne" | "chambers" | "realm" | "place" | "treasury" | Quarter;
type Quarter = "market" | "outpost" | "people";
/** Her realm's outpost, trader and people (WorldTravelView builds them, without their Panels). */
export type HallQuarters = Record<Quarter, { name: string; note: string; body: React.ReactNode }>;
const QUARTER_GLYPH: Record<Quarter, string> = { market: "市", outpost: "營", people: "民" };
const ARRIVE_MS = 2400;
/** The journey there, when she is visited from the Realms tab (before the arrival). */
const JOURNEY_MS = 3400;
/** The room's name, back, close and her favour stand in the top this many px; the rooms scroll below them. */
const HEAD_PX = 92;
/** The strip at the foot where gathered loot lands (RewardFlyOverlay): the windows end above it (owner, Dec 2026). */
const LOOT_FLOOR_PX = 50;
type Moment = { kind: "topic"; id: string } | { kind: "stroll"; id: string; find: { key: ResourceKey; qty: number } | null } | { kind: "regalia"; slot: RegaliaSlot } | { kind: "night"; id: string } | { kind: "court"; start: "greet" | "petition" };
/** Realms whose hall has already stamped her medallion in this session: after the first time it stands still. */
const SEALED = new Set<string>();
/** Realms entered this session: their opening (journey or arrival) has played. */
const ENTERED = new Set<string>();

const STAGE_GLYPH: Record<DomainStage, string> = { aligned: "盟", sworn: "誓", pact: "契", wed: "囍" };
const STAGE_SHORT: Record<DomainStage, string> = { aligned: "Aligned", sworn: "Sworn", pact: "Pact", wed: "Wed" };
const ROMAN = ["I", "II", "III"];
const RANK_WORD = ["", "Granted", "Ascended", "Exalted"];
const SLOT_LABEL: Record<RegaliaSlot, string> = { weapon: "Weapon", head: "Crown", armor: "Armour", cape: "Mantle", hands: "Gauntlets" };

/** A room's painting (9:16), when Gemini has made one: the original full screen, a smaller copy on a door. */
export function hallArt(realmId: string, room: string, tile = false): string | undefined {
  return artFor("realmhall", `${realmId}_${room}`, tile ? "mid" : false);
}
/** A place of her realm (16:9): the original behind its room, a smaller copy on its tile. */
const placeArt = (realmId: string, placeId: string, tile = false) => artFor("realmplaces", `${realmId}_${placeId}`, tile ? "mid" : false);
/** One of her portraits of her realm (4:5), when painted (game/realmHall.ts hallPortraits). */
const portraitArt = (companionId: string, key: string, tile = false) => artFor("realmportraits", portraitArtId(companionId, key), tile ? "mid" : false);
/** Her night's paintings (3:4): the front view, else the back one, and the other way round. */
const nightArt = (companionId: string, n: RealmNightDef, side: "front" | "back", tile = false) =>
  artFor("realmnights", `${companionId}_${n.set}_${side}`, tile ? "mid" : false) ??
  artFor("realmnights", `${companionId}_${n.set}_${side === "front" ? "back" : "front"}`, tile ? "mid" : false);
const realmArt = (realmId: string, tile = false) => artFor("domains", realmId, tile ? "mid" : false);

export interface RealmHallProps {
  game: GameState;
  realmId: string;
  now: number;
  actions: DomainActions;
  onTalk: (companionId: string) => void;
  onClose: () => void;
  quarters?: HallQuarters;
  /** Visited from the Realms tab: the journey there plays first (a line from data/realmJourneys.ts). */
  journey?: string;
  /** Her page (her book, gifts, tale), opened from the hall. */
  onHerPage?: () => void;
  /** Coming back (from her page): straight into the hall, no arrival. */
  quiet?: boolean;
}

export const RealmHall: React.FC<RealmHallProps> = ({ game, realmId, now, actions, onTalk, onClose, quarters, journey, onHerPage, quiet }) => {
  const hall = realmHall(realmId);
  const court = getDomainCourt(realmId);
  const her = court ? game.companions.find((c) => c.id === court.companionId) : undefined;
  const look = maidenLook(court?.companionId);
  const [room, setRoom] = useState<Room>("hall");
  const [placeId, setPlaceId] = useState<string | null>(null);
  const [moment, setMoment] = useState<Moment | null>(null);
  const scroller = useRef<HTMLDivElement>(null);
  // Arriving: her seal, her realm's name and her hall's, a moment over the painting (or a tap). From the Realms tab, the
  // journey there comes first: her realm's painting rushing near, her escort's road drawn in her ink.
  // One opening per realm a session (owner, Dec 2026: “just the load one when entering is enough”): the journey when
  // she is visited from the Realms tab, else the arrival; back in the hall after a talk or her page, none.
  const [phase, setPhase] = useState<"journey" | "arrive" | "done">(() =>
    quiet || ENTERED.has(realmId) ? "done" : journey ? "journey" : "arrive"
  );
  const arrived = phase === "done";
  useEffect(() => {
    ENTERED.add(realmId);
  }, [realmId]);
  useEffect(() => {
    if (phase === "done") return;
    const t = window.setTimeout(() => setPhase("done"), phase === "journey" ? JOURNEY_MS : ARRIVE_MS);
    return () => window.clearTimeout(t);
  }, [phase]);

  // The one scene entrance and exit; the page beneath rests while the hall covers it (ui/useSceneLayer).
  const { sceneClass, leave: closeScene } = useSceneLayer(onClose);
  const closeRef = useRef(closeScene);
  closeRef.current = closeScene;
  const roomRef = useRef(room);
  roomRef.current = room;
  const momentRef = useRef(moment);
  momentRef.current = moment;
  const rootRef = useRef<HTMLDivElement>(null);
  // Stones laid before the throne land on the hall's own counter (the top bar is under the hall).
  const stonesShown = useAnimatedNumber(game.stones, 460, "stones");
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || momentRef.current) return;
      // A talk or a scene opened over the hall takes its own Escape.
      const dialogs = document.querySelectorAll('[role="dialog"]');
      if (dialogs[dialogs.length - 1] !== rootRef.current) return;
      if (roomRef.current === "hall") closeRef.current();
      else setRoom(roomRef.current === "place" ? "realm" : "hall");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  // Each room opens at its top; back in the hall (or her realm, from one of its places) you are where you left it, by the
  // rooms (it opened at the top, above the long welcome, every time).
  const leftAt = useRef<Partial<Record<Room, number>>>({});
  useLayoutEffect(() => {
    const y = leftAt.current[room] ?? 0;
    delete leftAt.current[room];
    scroller.current?.scrollTo({ top: y, behavior: "instant" as ScrollBehavior });
  }, [room, placeId]);

  const stage = domainStage(game, realmId);
  if (!hall || !court || !her || !look || !stage) return null;
  const { theme } = look;
  const short = shortName(her.name);
  const place = hall.places.find((p) => p.id === placeId);

  const go = (r: Room, pid?: string) => {
    if (scroller.current) leftAt.current[room] = scroller.current.scrollTop;
    if (pid) setPlaceId(pid);
    setRoom(r);
  };
  const back = () => setRoom(room === "place" ? "realm" : "hall");

  const paint =
    room === "throne"
      ? hallArt(realmId, "throne") ?? hallArt(realmId, "hall") ?? realmArt(realmId)
      : room === "chambers"
        ? hallArt(realmId, "chamber") ?? hallArt(realmId, "hall") ?? realmArt(realmId)
        : room === "place" && place
          ? placeArt(realmId, place.id) ?? realmArt(realmId)
          : room === "realm"
            ? realmArt(realmId)
            : room === "treasury"
              ? hallArt(realmId, "treasury") ?? hallArt(realmId, "hall") ?? realmArt(realmId)
              : room === "market"
                ? hallArt(realmId, "market") ?? realmArt(realmId)
                : room === "outpost" || room === "people"
                  ? realmArt(realmId)
                  : hallArt(realmId, "hall") ?? realmArt(realmId);

  const roomTitle: Record<Room, string> = {
    hall: her.name,
    throne: "Throne Room",
    chambers: "Her Chambers",
    realm: "Her Realm",
    place: place?.name ?? "",
    treasury: "Treasury",
    market: quarters?.market.name ?? "Market",
    outpost: quarters?.outpost.name ?? "Outpost",
    people: "People",
  };
  const card = cx("cs-card relative", look.paper, capClass(theme));
  const favour = favourOf(game, realmId);
  const realmName = REALM_TARGETS.find((r) => r.id === realmId)?.name ?? court.courtName;

  return createPortal(
    <div ref={rootRef} role="dialog" aria-modal="true" aria-label={hall.hallName} className={cx("campaign-scene realm-hall book-ink fixed inset-0 z-[55] overflow-clip bg-[#0d0b09]", sceneClass)} style={look.style}>
      {paint && <img key={paint} src={paint} alt="" decoding="async" className="cs-paint absolute inset-0 h-full w-full object-cover object-top" />}
      <div aria-hidden className="cs-shade rh-shade absolute inset-0" />

      {/* Over the painting: back, the room's name, her favour, close. */}
      <header className="rh-head cs-dark absolute inset-x-0 top-0 z-[3] flex items-start gap-2 px-3 pb-6" style={{ paddingTop: "calc(env(safe-area-inset-top) + 10px)" }}>
        {room !== "hall" ? (
          <button type="button" onClick={back} aria-label="Back" className="pressable grid h-11 w-11 shrink-0 place-items-center rounded-full bg-black/45 text-white backdrop-blur-[2px]">
            <InkIcon name="back" size={18} />
          </button>
        ) : (
          <span className="h-11 w-11 shrink-0" />
        )}
        <div className="min-w-0 flex-1 pt-1 text-center">
          <p className="truncate text-[10.5px] font-bold uppercase tracking-[0.26em] text-[color:var(--book-ink)]">{REALM_SHORT[realmId] ?? court.courtName}</p>
          <h1 key={room + (placeId ?? "")} className="cq-rise truncate font-heading text-[19px] leading-tight text-white">
            {roomTitle[room]}
          </h1>
        </div>
        <button type="button" onClick={closeScene} aria-label="Close" className="pressable grid h-11 w-11 shrink-0 place-items-center rounded-full bg-black/45 text-white backdrop-blur-[2px]">
          <InkIcon name="close" size={18} />
        </button>
      </header>
      <div className="cs-dark absolute right-3 z-[3] flex gap-1.5" style={{ top: "calc(env(safe-area-inset-top) + 60px)" }}>
        <span data-reward-target="stones" className="rounded-full bg-black/55 px-2.5 py-1 text-[12px] font-semibold tabular-nums text-white">
          <span aria-hidden className="mr-1 text-[#f2c152]">◆</span>
          {formatNum(stonesShown)}
        </span>
        <span className="rh-favour rounded-full bg-black/55 px-2.5 py-1 text-[12px] font-semibold tabular-nums text-white">
          <span className="mr-1 font-heading text-[color:var(--book-ink)]">恩</span>
          {formatNum(favour)} favour
        </span>
      </div>

      <div
        ref={scroller}
        key={room + (placeId ?? "")}
        // It starts under the room's name and her favour, so nothing scrolls beneath them (it fades out at its top).
        className="cs-window cs-fade-top smooth-scroll absolute inset-x-0 overflow-y-auto overscroll-contain"
        style={{ top: `calc(env(safe-area-inset-top) + ${HEAD_PX}px)`, bottom: `calc(var(--safe-bottom) + ${LOOT_FLOOR_PX}px)`, paddingBottom: 12 }}
      >
        {/* The painting shows above the windows; they scroll up over it. */}
        <div aria-hidden style={{ height: `calc(${room === "throne" ? 34 : room === "hall" ? 38 : 40}vh - ${HEAD_PX}px)` }} />

        {room === "hall" && (
          <HallRoom game={game} hall={hall} look={look} card={card} stage={stage} now={now} realmId={realmId} herPortrait={her.portraitUrl} herName={her.name} onGo={go} quarters={quarters} onHerPage={onHerPage} />
        )}

        {room === "throne" && (
          <div className="mx-3">
            <DomainCourtPanel
              game={game}
              realmId={realmId}
              now={now}
              actions={actions}
              onTalk={onTalk}
              bare
              onHold={() => {
                actions.handleHoldCourt(realmId);
                setMoment({ kind: "court", start: "greet" });
              }}
              onHearPetition={() => setMoment({ kind: "court", start: "petition" })}
            />
          </div>
        )}

        {room === "chambers" && (
          <section className={cx(card, "mx-3 px-5 pb-5 pt-12")}>
            <ThemeFrame theme={theme} />
            <Medallion url={her.portraitUrl} glyph={look.glyph} alt={her.name} size={80} still />
            <div className="relative">
              <p className="text-center text-[11px] font-bold uppercase tracking-[0.24em] text-[color:var(--book-ink)]">Ask her about</p>
              <ThemeDivider theme={theme} small className="mt-2" />
              <Stagger className="mt-3 space-y-2">
                {shownTopics(game, realmId).map((t, i) => {
                  const open = topicOpen(game, realmId, t);
                  const heard = topicHeard(game, realmId, t.id);
                  return (
                    <button
                      key={t.id}
                      type="button"
                      disabled={!open}
                      onClick={() => {
                        actions.handleAskTopic(realmId, t.id);
                        setMoment({ kind: "topic", id: t.id });
                      }}
                      className="cs-choice pressable flex min-h-[52px] w-full items-center gap-3 rounded-md px-3 py-2 text-left disabled:cursor-not-allowed disabled:opacity-75"
                    >
                      <span aria-hidden className="cs-choice-mark grid h-7 w-7 shrink-0 place-items-center rounded-[4px] font-heading text-[13px]">
                        {open ? (["壹", "貳", "參", "肆", "伍", "陸", "柒", "捌", "玖", "拾", "拾壹", "拾貳", "拾參", "拾肆", "拾伍", "拾陸"][i] ?? "問") : <InkIcon name="lock" size={13} />}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[13.5px] font-bold leading-snug text-ink">{t.title}</span>
                        <span className="mt-0.5 block text-[11.5px] leading-snug text-ink-3">
                          {!open ? `Needs ${STAGE_SHORT[t.stage]}` : heard ? "Heard · again" : <span className="font-semibold text-jade">New · +{HALL_TUNING.topic} favour</span>}
                        </span>
                      </span>
                      {open && !heard && <span aria-hidden className="h-2 w-2 shrink-0 rounded-full bg-vermilion" />}
                    </button>
                  );
                })}
              </Stagger>
              <Button variant="primary" block className="mt-4" onClick={() => onTalk(her.id)}>
                Talk with {short}
              </Button>
            </div>
          </section>
        )}
        {room === "chambers" && realmNights(realmId).length > 0 && (
          <Nights game={game} realmId={realmId} companionId={her.id} look={look} card={card} onOpen={(id) => setMoment({ kind: "night", id })} onFace={(f) => actions.handleSetFace(realmId, f)} />
        )}
        {room === "chambers" && <Portraits game={game} realmId={realmId} companionId={her.id} look={look} card={card} herPortrait={her.portraitUrl} />}

        {room === "realm" && <RealmRoom game={game} hall={hall} look={look} card={card} realmId={realmId} now={now} short={short} onPlace={(id) => go("place", id)} onStroll={() => {
          const s = nextStroll(game, realmId);
          if (!s) return;
          const find = strollFind(game, realmId);
          actions.handleTakeStroll(realmId);
          setMoment({ kind: "stroll", id: s.id, find });
        }} />}

        {room === "place" && place && (
          <section className={cx(card, "mx-3 px-5 pb-5 pt-6")}>
            <ThemeFrame theme={theme} />
            <div className="relative">
              {placeArt(realmId, place.id, true) && (
                // The place whole, in a thin frame of her ink (the backdrop is cropped to the screen).
                <div className="book-painting-frame -mx-1 mb-4">
                  <img src={placeArt(realmId, place.id, true)} alt={place.name} decoding="async" className="aspect-video w-full object-cover" />
                </div>
              )}
              <div className="flex items-center justify-center gap-2">
                <span className="book-seal grid h-9 w-9 place-items-center rounded-[5px] font-heading text-[19px]">{place.glyph}</span>
              </div>
              <h2 className="mt-2 text-center font-heading text-[22px] leading-tight text-ink">{place.name}</h2>
              <ThemeDivider theme={theme} small className="mt-2" />
              <p className="story-prose mt-3 text-[14.5px] italic leading-[1.7] text-ink-2">{sceneText(personalize(place.desc))}</p>
              <PlaceNotes game={game} realmId={realmId} placeId={place.id} notes={place.notes} onRead={() => actions.handleReadPlaceNote(realmId, place.id)} />
            </div>
          </section>
        )}

        {(room === "market" || room === "outpost" || room === "people") && quarters && (
          <section className={cx(card, "rh-quarter mx-3 px-4 pb-4 pt-5")}>
            <ThemeFrame theme={theme} />
            <div className="relative">{quarters[room].body}</div>
            {room === "market" && (
              <button type="button" onClick={() => go("treasury")} className="cs-choice pressable relative mt-4 flex min-h-[52px] w-full items-center gap-3 rounded-md px-3 py-2 text-left">
                <span aria-hidden className="cs-choice-mark grid h-7 w-7 shrink-0 place-items-center rounded-[4px] font-heading text-[13px]">寶</span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[13.5px] font-bold leading-snug text-ink">{hall.regalia.setName}</span>
                  <span className="block text-[11.5px] text-ink-3">Her treasury · for her favour</span>
                </span>
                <span className="shrink-0 text-[color:var(--book-ink)]">
                  <InkIcon name="chevronRight" size={18} />
                </span>
              </button>
            )}
          </section>
        )}

        {room === "treasury" && (
          <Treasury game={game} hall={hall} look={look} card={card} realmId={realmId} stage={stage} onClaim={(slot) => {
            actions.handleClaimRegalia(realmId, slot);
            setMoment({ kind: "regalia", slot });
          }} />
        )}
      </div>
      {/* The floor where gathered loot lands, below the windows. */}
      <div
        aria-hidden
        data-loot-floor=""
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] bg-gradient-to-t from-black/60 to-transparent"
        style={{ height: `calc(var(--safe-bottom) + ${LOOT_FLOOR_PX}px)` }}
      />

      {moment?.kind === "topic" &&
        (() => {
          const t = hall.topics.find((x) => x.id === moment.id);
          if (!t) return null;
          return (
            <MaidenWindow
              look={look}
              momentKey={`topic-${t.id}`}
              art={hallArt(realmId, "chamber") ?? hallArt(realmId, "hall") ?? realmArt(realmId)}
              plate="tall"
              title={t.title}
              eyebrow={hall.hallName}
              portraitAlt={her.name}
              seal="none"
              onClose={() => setMoment(null)}
              footer={(leave) => (
                <Button variant="primary" block onClick={leave}>
                  Continue
                </Button>
              )}
            >
              <MaidenProse text={personalize(t.text)} />
            </MaidenWindow>
          );
        })()}

      {moment?.kind === "stroll" &&
        (() => {
          const s = hall.strolls.find((x) => x.id === moment.id);
          const at = hall.places.find((p) => p.id === s?.placeId);
          if (!s) return null;
          return (
            <MaidenWindow
              look={look}
              momentKey={`stroll-${s.id}`}
              art={(at && portraitArt(her.id, at.id)) ?? (at && placeArt(realmId, at.id)) ?? realmArt(realmId)}
              plate={at && portraitArt(her.id, at.id) ? "tall" : "wide"}
              title={at?.name ?? "A walk"}
              eyebrow={`A walk with ${short}`}
              portraitAlt={her.name}
              seal="none"
              onClose={() => setMoment(null)}
              footer={(leave) => (
                <>
                  <p className="mb-2 text-center text-[12px] font-semibold tabular-nums text-jade">
                    +{HALL_TUNING.stroll} favour · +2 Affection{moment.find ? ` · +${moment.find.qty} ${RESOURCES[moment.find.key]?.name ?? moment.find.key}` : ""}
                  </p>
                  <Button variant="primary" block onClick={leave}>
                    Walk back
                  </Button>
                </>
              )}
            >
              <MaidenProse text={personalize(s.text)} />
            </MaidenWindow>
          );
        })()}

      {moment?.kind === "night" &&
        (() => {
          const n = realmNights(realmId).find((x) => x.id === moment.id);
          if (!n) return null;
          return (
            <NightScene
              night={n}
              front={artFor("realmnights", `${her.id}_${n.set}_front`)}
              back={artFor("realmnights", `${her.id}_${n.set}_back`)}
              dawn={artFor("realmnights", `${n.id}_dawn`)}
              look={look}
              portrait={her.portraitUrl}
              herName={her.name}
              eyebrow={`A night with ${shortName(her.name)}`}
              reward={nightSeen(game, realmId, n.id) ? undefined : `+${HALL_TUNING.night} favour · +4 Affection · +3 Trust`}
              onDone={(answer) => actions.handleSpendNight(realmId, n.id, answer)}
              onClose={() => setMoment(null)}
            />
          );
        })()}

      {moment?.kind === "court" && (
        <CourtScene
          game={game}
          realmId={realmId}
          look={look}
          art={hallArt(realmId, "throne") ?? hallArt(realmId, "hall") ?? realmArt(realmId)}
          start={moment.start}
          onClaim={() => actions.handleClaimCourt(realmId)}
          onRule={(i) => actions.handleResolveDomainPetition(realmId, i)}
          onClose={() => setMoment(null)}
        />
      )}

      {moment?.kind === "regalia" &&
        (() => {
          const g = heldRegalia(game, realmId)[moment.slot];
          const piece = hall.regalia.pieces.find((p) => p.slot === moment.slot);
          if (!g || !piece) return null;
          const rank = rankOf(g);
          return (
            <MaidenWindow
              look={look}
              momentKey={`regalia-${g.recipeId}`}
              art={hallArt(realmId, "treasury") ?? hallArt(realmId, "throne") ?? realmArt(realmId)}
              plate="tall"
              title={g.name}
              eyebrow={`${hall.regalia.setName} · ${RANK_WORD[rank]}`}
              portrait={her.portraitUrl}
              portraitAlt={her.name}
              seal="still"
              onClose={() => setMoment(null)}
              footer={(leave) => (
                <Button variant="primary" block onClick={leave}>
                  Wear it well
                </Button>
              )}
            >
              <div className="flex flex-col items-center">
                <span className="cq-seal">
                  <ItemIcon kind="gear" itemKey={g.slot} artKey={gearArtKey(g)} rarity={g.rarity} size={96} />
                </span>
                <p className="mt-2 text-[12px] font-semibold tabular-nums text-jade">
                  {g.rarity} · Power {formatNum(g.stats.power)}
                  {g.stats.attack ? ` · Attack ${formatNum(g.stats.attack)}` : ""}
                  {g.stats.defense ? ` · Defence ${formatNum(g.stats.defense)}` : ""}
                  {g.stats.hp ? ` · Health ${formatNum(g.stats.hp)}` : ""}
                </p>
              </div>
              <div className="mt-3">
                <MaidenProse text={personalize(piece.desc)} />
              </div>
            </MaidenWindow>
          );
        })()}

      {phase === "journey" && (
        <button
          type="button"
          onClick={() => setPhase("done")}
          aria-label="Go on"
          className="rh-arrive cs-dark absolute inset-0 z-[5] overflow-hidden text-center"
        >
          {realmArt(realmId) && <img src={realmArt(realmId)} alt="" decoding="async" className="rh-journey-art absolute inset-0 h-full w-full object-cover" />}
          <span aria-hidden className="rh-journey-shade absolute inset-0" />
          <span aria-hidden className="rh-mist rh-mist-a absolute inset-x-[-40%] top-[18%] h-[30%]" />
          <span aria-hidden className="rh-mist rh-mist-b absolute inset-x-[-40%] top-[52%] h-[26%]" />
          <span className="absolute inset-x-0 bottom-0 flex flex-col items-center px-8" style={{ paddingBottom: "calc(var(--safe-bottom) + 12vh)" }}>
            <span className="cq-rise text-[11.5px] font-bold uppercase tracking-[0.32em] text-[color:var(--book-ink)]" style={{ animationDelay: "0.2s" }}>
              Journey to
            </span>
            <span className="cq-rise mt-2 font-heading text-[28px] leading-tight text-white" style={{ animationDelay: "0.35s" }}>
              {realmName}
            </span>
            <ThemeDivider theme={theme} className="cq-rise mt-3" />
            <span className="cq-rise mt-3 max-w-[22rem] text-[14.5px] italic leading-[1.65] text-white/90" style={{ animationDelay: "0.7s" }}>
              {personalize(journey ?? "")}
            </span>
            {/* Her escort's road: a line of her ink drawn across, her seal riding it. */}
            <span aria-hidden className="relative mt-7 block h-8 w-56">
              <span className="rh-road absolute inset-x-0 top-1/2 h-[2px] rounded-full" />
              <span className="rh-rider book-seal absolute left-0 top-0 grid h-8 w-8 place-items-center rounded-[5px] font-heading text-[16px]">{look.glyph ?? "宮"}</span>
            </span>
          </span>
        </button>
      )}
      {phase === "arrive" && (
        <button
          type="button"
          onClick={() => setPhase("done")}
          aria-label="Go on"
          className="rh-arrive cs-dark cq-scene absolute inset-0 z-[4] flex flex-col items-center justify-center px-8 text-center"
        >
          <span className="relative grid place-items-center">
            <span aria-hidden className="cq-ray cs-ray absolute h-64 w-64 rounded-full" />
            <span className="cq-seal book-seal relative grid h-24 w-24 place-items-center rounded-[6px] font-heading text-[48px]">{look.glyph ?? "宮"}</span>
          </span>
          <p className="cq-rise mt-7 text-[12px] font-bold uppercase tracking-[0.3em] text-[color:var(--book-ink)]" style={{ animationDelay: "0.8s" }}>
            {realmName}
          </p>
          <h2 className="cq-rise mt-2 font-heading text-[30px] leading-tight text-white" style={{ animationDelay: "1s" }}>
            {hall.hallName}
          </h2>
          <ThemeDivider theme={theme} className="cq-rise mt-4" />
          <p className="cq-rise mt-3 text-[13px] italic text-white/75" style={{ animationDelay: "1.3s" }}>
            {DOMAIN_STAGE_LABEL[stage]}
          </p>
        </button>
      )}
    </div>,
    document.body
  );
};

/** The hall itself: her medallion, the hall's name and your bond, then a door to each room. */
const HallRoom: React.FC<{
  game: GameState;
  hall: RealmHallDef;
  look: MaidenLook;
  card: string;
  stage: DomainStage;
  now: number;
  realmId: string;
  herPortrait?: string;
  herName: string;
  onGo: (r: Room) => void;
  quarters?: HallQuarters;
  onHerPage?: () => void;
}> = ({ game, hall, look, card, stage, now, realmId, herPortrait, herName, onGo, quarters, onHerPage }) => {
  const { theme } = look;
  // Her medallion stamps in on the first arrival this session; coming back to the hall it stands still.
  const [stamped] = useState(() => SEALED.has(realmId));
  useEffect(() => {
    SEALED.add(realmId);
  }, [realmId]);
  const p = courtProgress(game, realmId);
  const stageIdx = DOMAIN_STAGE_ORDER.indexOf(stage);
  const courtReady = courtReadyIn(game, realmId, now) === 0 && !p.openPetition;
  const notes = unreadNotes(game, realmId);
  const topics = unheardTopics(game, realmId);
  const nightsWaiting = unspentNights(game, realmId);
  const strollReady = strollReadyIn(game, realmId, now) === 0;
  const claimable = REGALIA_SLOTS.filter((s) => !regaliaBlock(game, realmId, s)).length;
  const held = Object.keys(heldRegalia(game, realmId)).length;
  const threadStirs = hallThreadReady(game, realmId, now);
  const firstPlace = hall.places[0];
  const companionId = getDomainCourt(realmId)?.companionId ?? "";
  const table = tableProgress(game, companionId);
  const doors: { room: Room; title: string; glyph: string; art?: string; note: string; hot: boolean }[] = [
    {
      room: "throne",
      title: "Throne Room",
      glyph: "座",
      art: hallArt(realmId, "throne", true) ?? hallArt(realmId, "hall", true) ?? realmArt(realmId, true),
      note: p.pendingCourt ? "Tribute waiting" : threadStirs ? "Her thread stirs" : p.openPetition ? "Petition waiting" : courtReady ? `Hold court · +${courtFavour(game, realmId)}` : `Court in ${formatDuration(courtReadyIn(game, realmId, now))}`,
      hot: Boolean(p.pendingCourt) || Boolean(p.openPetition) || courtReady || threadStirs,
    },
    {
      room: "chambers",
      title: "Her Chambers",
      glyph: "閨",
      art: hallArt(realmId, "chamber", true) ?? herPortrait,
      note: [
        topics ? `${topics} to ask` : `${(p.topicsHeard ?? []).length}/${shownTopics(game, realmId).length} heard`,
        nightsWaiting ? `${nightsWaiting === 1 ? "A night" : `${nightsWaiting} nights`} waiting` : "",
        `${hallPortraits(game, realmId).filter((x) => x.open).length}/${hallPortraits(game, realmId).length} portraits`,
      ]
        .filter(Boolean)
        .join(" · "),
      hot: topics > 0 || nightsWaiting > 0,
    },
    {
      room: "realm",
      title: "Her Realm",
      glyph: "境",
      art: (firstPlace && placeArt(realmId, firstPlace.id, true)) ?? realmArt(realmId, true),
      note: [notes ? `${notes} new notes` : "", strollReady ? "Walk ready" : ""].filter(Boolean).join(" · ") || `${hall.places.length} places`,
      hot: notes > 0 || strollReady,
    },
    {
      room: "treasury",
      title: "Treasury",
      glyph: "寶",
      art: hallArt(realmId, "treasury", true) ?? hallArt(realmId, "hall", true) ?? realmArt(realmId, true),
      note: claimable ? `${claimable} ready` : `Regalia ${held}/5`,
      hot: claimable > 0,
    },
  ];
  return (
    <>
      <section className={cx(card, "mx-3 px-5 pb-5 pt-14")}>
        <ThemeFrame theme={theme} />
        <Medallion url={herPortrait} glyph={look.glyph} alt={herName} still={stamped} />
        <div className="relative text-center">
          <h2 className={cx("font-heading text-[24px] leading-tight text-ink", !stamped && "cq-rise")} style={{ animationDelay: "0.2s" }}>
            {hall.hallName}
          </h2>
          <ThemeDivider theme={theme} small className={cx("mt-2", !stamped && "cq-rise")} />
          <ol className="mt-3 grid grid-cols-4 gap-1.5" aria-label="Your bond with her realm">
            {DOMAIN_STAGE_ORDER.map((s, i) => (
              <li key={s} className="flex flex-col items-center gap-1">
                <Seal glyph={STAGE_GLYPH[s]} tone={i <= stageIdx ? (s === "wed" ? "vermilion" : "jade") : "muted"} size={30} />
                <span className={cx("text-[11px] font-semibold leading-tight", i <= stageIdx ? "text-ink" : "text-ink-3")}>{STAGE_SHORT[s]}</span>
              </li>
            ))}
          </ol>
          <p className="story-prose mt-4 text-left text-[14px] italic leading-[1.7] text-ink-2">{sceneText(personalize(hall.hallDesc))}</p>
          <p className="mt-3 text-[11.5px] font-semibold text-ink-3">
            {DOMAIN_STAGE_LABEL[stage]} · {p.visits} {p.visits === 1 ? "court" : "courts"} · {formatNum(p.favourEarned ?? 0)} favour earned
          </p>
        </div>
      </section>
      <Stagger className="mx-3 mt-4 grid grid-cols-2 gap-3">
        {doors.map((d) => (
          <button key={d.room} type="button" onClick={() => onGo(d.room)} className="rh-door pressable relative aspect-[4/5] overflow-hidden rounded-lg text-left">
            {d.art ? (
              <img src={d.art} alt="" decoding="async" className="absolute inset-0 h-full w-full object-cover object-top" />
            ) : (
              <span aria-hidden className={cx("absolute inset-0", look.paper)} />
            )}
            <span aria-hidden className="rh-door-shade absolute inset-0" />
            <ThemeCorner theme={theme} className="absolute left-1 top-1 h-9 w-9 text-white/80" />
            <span className="cs-dark absolute inset-x-0 bottom-0 flex items-end gap-2 p-2.5">
              <span className="book-seal grid h-8 w-8 shrink-0 place-items-center rounded-[4px] font-heading text-[16px]">{d.glyph}</span>
              <span className="min-w-0 flex-1">
                <span className="block font-heading text-[16px] leading-tight text-white">{d.title}</span>
                <span className={cx("mt-0.5 block truncate text-[11px] font-semibold", d.hot ? "text-[color:var(--book-ink)]" : "text-white/70")}>{d.note}</span>
              </span>
            </span>
            {d.hot && <span aria-hidden className="rh-dot absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-vermilion" />}
          </button>
        ))}
      </Stagger>
      <button type="button" onClick={() => openGameTable(companionId)} className="rh-door cs-dark pressable relative mx-3 mt-3 flex min-h-[84px] w-[calc(100%-1.5rem)] items-center gap-3 overflow-hidden rounded-lg px-3 py-2 text-left">
        {hallArt(realmId, "chamber", true) && <img src={hallArt(realmId, "chamber", true)} alt="" decoding="async" className="absolute inset-0 h-full w-full object-cover object-[50%_72%]" />}
        <span aria-hidden className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/25" />
        <span className="book-seal relative grid h-10 w-10 shrink-0 place-items-center rounded-[4px] font-heading text-[19px]">棋</span>
        <span className="relative min-w-0 flex-1">
          <span className="block font-heading text-[18px] leading-tight text-white">Game table</span>
          <span className="mt-0.5 block text-[11.5px] font-semibold tabular-nums text-white/80">{table.won + table.lost ? `You ${table.won} · ${shortName(herName)} ${table.lost}` : "Six games, and her company"}</span>
        </span>
        <span className="relative shrink-0 text-[color:var(--book-ink)]">
          <InkIcon name="chevronRight" size={18} />
        </span>
      </button>
      {quarters && (
        <div className="grid-fill-3 mx-3 mt-3 grid grid-cols-3 gap-2">
          {(["market", "outpost", "people"] as Quarter[]).map((q) => (
            <button key={q} type="button" onClick={() => onGo(q)} className="rh-door cs-dark pressable flex flex-col items-center gap-1 rounded-lg px-2 py-3 text-center">
              <span className="book-seal grid h-8 w-8 place-items-center rounded-[4px] font-heading text-[16px]">{QUARTER_GLYPH[q]}</span>
              <span className="line-clamp-1 font-heading text-[13.5px] leading-tight text-white">{q === "market" ? "Market" : q === "outpost" ? "Outpost" : "People"}</span>
              <span className="line-clamp-1 text-[10.5px] font-semibold text-white/65">{quarters[q].note}</span>
            </button>
          ))}
        </div>
      )}
      {onHerPage && (
        // Her page (her book, her tale, gifts, gear): read in the Realms tab, back here when done.
        <button type="button" onClick={onHerPage} className="rh-door cs-dark pressable mx-3 mt-3 flex min-h-[52px] w-[calc(100%-1.5rem)] items-center gap-3 rounded-lg px-3 py-2 text-left">
          <span className="book-seal grid h-8 w-8 shrink-0 place-items-center rounded-[4px] font-heading text-[16px]">冊</span>
          <span className="min-w-0 flex-1">
            <span className="block font-heading text-[15px] leading-tight text-white">{shortName(herName)}</span>
            <span className="block text-[11px] font-semibold text-white/65">Her book · tale · gifts</span>
          </span>
          <span className="shrink-0 text-[color:var(--book-ink)]">
            <InkIcon name="chevronRight" size={18} />
          </span>
        </button>
      )}
    </>
  );
};

const NIGHT_NEEDS = (n: RealmNightDef, block: "first" | "stage" | "unwritten" | "robe") =>
  block === "first" ? "After your first night" : block === "unwritten" ? "Wed · Unwritten" : block === "robe" ? "After night 壹" : `Needs ${STAGE_SHORT[NIGHT_STAGE[n.set]]}`;

/** Her nights in her chambers: three, deeper each time, each over two paintings of her (data/realmNights); a fourth
 * before her mirror once she is wed and Unwritten (four stand two by two). */
const Nights: React.FC<{
  game: GameState;
  realmId: string;
  companionId: string;
  look: MaidenLook;
  card: string;
  onOpen: (id: string) => void;
  onFace: (face: "now" | "then") => void;
}> = ({ game, realmId, companionId, look, card, onOpen, onFace }) => (
  <section className={cx(card, "mx-3 mt-4 px-4 pb-4 pt-5")}>
    <ThemeFrame theme={look.theme} />
    <div className="relative">
      <p className="text-center text-[11px] font-bold uppercase tracking-[0.24em] text-[color:var(--book-ink)]">Her nights</p>
      <ThemeDivider theme={look.theme} small className="mt-2" />
      <div className={cx("mt-3 grid gap-2", realmNights(realmId).length === 4 ? "grid-cols-2" : "grid-cols-3")}>
        {realmNights(realmId).map((n, i) => {
          const block = nightBlock(game, realmId, n);
          const seen = nightSeen(game, realmId, n.id);
          // No painting on the door: a night's paintings are seen only once it is entered (owner, Dec 2026).
          return (
            <button
              key={n.id}
              type="button"
              disabled={!!block}
              onClick={() => onOpen(n.id)}
              className={cx(
                "rh-portrait pressable relative grid place-items-center overflow-hidden rounded-md text-center disabled:cursor-not-allowed",
                realmNights(realmId).length === 4 ? "aspect-[3/2]" : "aspect-[4/5]",
                block && "rh-portrait-locked"
              )}
            >
              <span className="relative flex flex-col items-center gap-1 p-1.5">
                <span className="grid h-7 w-7 place-items-center rounded-[4px] font-heading text-[14px] text-[color:var(--book-ink)]">
                  {block ? <InkIcon name="lock" size={14} /> : NIGHT_NUM[i]}
                </span>
                <span className="text-[10.5px] font-semibold leading-tight text-ink-2">{block ? NIGHT_NEEDS(n, block) : n.title}</span>
                {!block && (
                  <span className="text-[10px] font-semibold text-ink-3">{seen ? "Again" : `New · +${HALL_TUNING.night} favour`}</span>
                )}
              </span>
              {!block && !seen && <span aria-hidden className="rh-dot absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-vermilion" />}
            </button>
          );
        })}
      </div>
      <FaceChoice face={faceOf(game, realmId)} onFace={onFace} />
    </div>
  </section>
);

/** Chi Yue after her ledge night: the face she wears in her paintings, as she is or as she was before the grey. */
const FaceChoice: React.FC<{ face: "now" | "then" | null; onFace: (face: "now" | "then") => void }> = ({ face, onFace }) =>
  face ? (
    <div className="mt-3 flex items-center justify-between gap-3">
      <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-ink-3">Her face</span>
      <div role="radiogroup" className="grid grid-cols-2 gap-1.5">
        {(
          [
            ["now", "As she is"],
            ["then", "As she was"],
          ] as const
        ).map(([k, label]) => (
          <button
            key={k}
            type="button"
            role="radio"
            aria-checked={face === k}
            onClick={() => face !== k && onFace(k)}
            className={cx(
              "pressable min-h-[36px] rounded-full border px-3 text-[12px] font-semibold",
              face === k ? "border-[color:var(--book-ink)] bg-[color:var(--book-ink)]/10 text-[color:var(--book-ink)]" : "border-ink-3/30 text-ink-2"
            )}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  ) : null;

/** Her portraits of her realm: Easter eggs found by walking it with her, wearing her regalia, learning all of it. */
const Portraits: React.FC<{ game: GameState; realmId: string; companionId: string; look: MaidenLook; card: string; herPortrait?: string }> = ({
  game,
  realmId,
  companionId,
  look,
  card,
  herPortrait,
}) => {
  // The wide ones (her portraits at play, the Concord) first: after the others they left a hole where a short row met
  // a full-width tile.
  const wideKeys = playKeys(companionId);
  const all = hallPortraits(game, realmId);
  const list = [...all.filter((x) => wideKeys.includes(x.key)), ...all.filter((x) => !wideKeys.includes(x.key))];
  const found = list.filter((x) => x.open).length;
  return (
    <section className={cx(card, "mx-3 mt-4 px-4 pb-4 pt-5")}>
      <ThemeFrame theme={look.theme} />
      <div className="relative">
        <p className="text-center text-[11px] font-bold uppercase tracking-[0.24em] text-[color:var(--book-ink)]">Her portraits · {found}/{list.length}</p>
        <ThemeDivider theme={look.theme} small className="mt-2" />
        <div className="mt-3 grid grid-cols-3 gap-2">
          {list.map((x) => {
            const full = portraitArt(companionId, x.key);
            const tile = portraitArt(companionId, x.key, true) ?? full;
            // Her portraits at play (the Concord) are painted wide (4:3): the whole width, nothing cropped.
            const wide = wideKeys.includes(x.key);
            if (x.open && full) {
              return (
                <ArtReveal key={x.key} full={full} label={x.title} className={cx("rh-portrait rounded-md", wide ? "col-span-3 aspect-[4/3]" : "aspect-[4/5]")}>
                  <img src={tile} alt={x.title} decoding="async" className={cx("h-full w-full object-cover", wide ? "object-center" : "object-top")} />
                  <span className={cx("cs-dark absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-1.5 pb-1 pt-4 font-semibold leading-tight text-white", wide ? "px-2.5 pb-2 text-[12px]" : "text-[10.5px]")}>{x.title}</span>
                </ArtReveal>
              );
            }
            return (
              <div key={x.key} className={cx("rh-portrait relative grid place-items-center overflow-hidden rounded-md p-1.5 text-center", wide ? "col-span-3 min-h-[64px]" : "aspect-[4/5]", !x.open && "rh-portrait-locked")}>
                {x.open && herPortrait && <img src={herPortrait} alt="" decoding="async" className="absolute inset-0 h-full w-full object-cover object-top opacity-40" />}
                <span className="relative flex flex-col items-center gap-1">
                  <span className={cx("grid h-7 w-7 place-items-center rounded-[4px] font-heading text-[14px]", x.open ? "book-seal" : "text-ink-3")}>
                    {x.open ? "畫" : <InkIcon name="lock" size={14} />}
                  </span>
                  <span className="line-clamp-3 text-[10.5px] font-semibold leading-tight text-ink-2">{x.open ? x.title : x.hint}</span>
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

/** Her realm: a walk with her, and its five places. */
const RealmRoom: React.FC<{
  game: GameState;
  hall: RealmHallDef;
  look: MaidenLook;
  card: string;
  realmId: string;
  now: number;
  short: string;
  onPlace: (id: string) => void;
  onStroll: () => void;
}> = ({ game, hall, look, card, realmId, now, short, onPlace, onStroll }) => {
  const readyIn = strollReadyIn(game, realmId, now);
  const find = strollFind(game, realmId);
  const open = notesOpen(game, realmId);
  const away = game.currentLocationId !== realmId || Boolean(game.activeTravel);
  return (
    <>
      <section className={cx(card, "mx-3 px-5 pb-4 pt-5")}>
        <ThemeFrame theme={look.theme} />
        <div className="relative text-center">
          <h2 className="font-heading text-[20px] leading-tight text-ink">Walk with {short}</h2>
          <ThemeDivider theme={look.theme} small className="mt-2" />
          <p className="mt-2 text-[12px] font-semibold tabular-nums text-ink-3">
            +{HALL_TUNING.stroll} favour · +2 Affection{find ? ` · ${RESOURCES[find.key]?.name ?? find.key} ×${find.qty}` : ""}
          </p>
          <Button fx={readyIn === 0 && !away ? "shimmer" : undefined} variant="gold" block className="mt-3" disabled={readyIn > 0 || away} onClick={onStroll}>
            {readyIn > 0 ? `Again in ${formatDuration(readyIn)}` : "Walk together"}
          </Button>
        </div>
      </section>
      <Stagger className="mx-3 mt-4 space-y-3">
        {hall.places.map((pl) => {
          const read = notesRead(game, realmId, pl.id);
          const unread = Math.max(0, open - read);
          const art = placeArt(realmId, pl.id, true) ?? realmArt(realmId, true);
          return (
            <button key={pl.id} type="button" onClick={() => onPlace(pl.id)} className="rh-door pressable relative block aspect-[16/7] w-full overflow-hidden rounded-lg text-left">
              {art && <img src={art} alt="" decoding="async" className="absolute inset-0 h-full w-full object-cover" />}
              <span aria-hidden className="rh-door-shade absolute inset-0" />
              <span className="cs-dark absolute inset-x-0 bottom-0 flex items-end gap-2.5 p-3">
                <span className="book-seal grid h-9 w-9 shrink-0 place-items-center rounded-[5px] font-heading text-[18px]">{pl.glyph}</span>
                <span className="min-w-0 flex-1">
                  <span className="block font-heading text-[17px] leading-tight text-white">{pl.name}</span>
                  <span className={cx("mt-0.5 block text-[11px] font-semibold", unread ? "text-[color:var(--book-ink)]" : "text-white/70")}>
                    {unread ? `${unread} new ${unread === 1 ? "note" : "notes"}` : `Notes ${read}/3`}
                  </span>
                </span>
              </span>
              {unread > 0 && <span aria-hidden className="rh-dot absolute right-2.5 top-2.5 h-2.5 w-2.5 rounded-full bg-vermilion" />}
            </button>
          );
        })}
      </Stagger>
    </>
  );
};

/** A place's three notes: those read, the next to read, and what opens the rest. */
const PlaceNotes: React.FC<{ game: GameState; realmId: string; placeId: string; notes: [string, string, string]; onRead: () => void }> = ({ game, realmId, placeId, notes, onRead }) => {
  const read = notesRead(game, realmId, placeId);
  const open = notesOpen(game, realmId);
  const needs = nextNoteNeeds(game, realmId);
  return (
    <div className="mt-4 space-y-3">
      {notes.map((text, i) => {
        if (i < read) {
          return (
            <div key={i} className={cx("rh-note relative rounded-md px-4 pb-3 pt-3", i === read - 1 && "cq-rise")}>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[color:var(--book-ink)]">Note {ROMAN[i]}</p>
              <p className="mt-1 text-[14px] leading-[1.7] text-ink">{sceneText(personalize(text))}</p>
            </div>
          );
        }
        if (i < open) {
          return i === read ? (
            <button key={i} type="button" onClick={onRead} className="cs-choice pressable flex min-h-[52px] w-full items-center gap-3 rounded-md px-3 py-2 text-left">
              <span aria-hidden className="cs-choice-mark grid h-7 w-7 shrink-0 place-items-center rounded-[4px] font-heading text-[13px]">{ROMAN[i]}</span>
              <span className="min-w-0 flex-1">
                <span className="block text-[13.5px] font-bold text-ink">Read note {ROMAN[i]}</span>
                <span className="block text-[11.5px] font-semibold text-jade">+{HALL_TUNING.note} favour</span>
              </span>
              <span className="shrink-0 text-[color:var(--book-ink)]">
                <InkIcon name="chevronRight" size={18} />
              </span>
            </button>
          ) : null;
        }
        return (
          <div key={i} className="rh-note-locked flex items-center gap-3 rounded-md px-3 py-2.5">
            <span aria-hidden className="grid h-7 w-7 shrink-0 place-items-center text-ink-3">
              <InkIcon name="lock" size={14} />
            </span>
            <span className="text-[12.5px] font-semibold text-ink-3">
              Note {ROMAN[i]}
              {i === open && needs ? ` · ${needs}` : ""}
            </span>
          </div>
        );
      })}
    </div>
  );
};

/** A regalia piece's story, folded under its name (five of them open made the room about 2,000 px of prose). */
const PieceLore: React.FC<{ text: string }> = ({ text }) => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="pressable tap-40 mt-0.5 flex min-h-[28px] items-center gap-0.5 text-[12px] font-semibold text-[color:var(--book-ink)]">
        Its story
        <FoldToggle open={open} size="sm" className="!text-[color:var(--book-ink)]" />
      </button>
      <SmoothCollapse open={open}>
        <p className="pb-0.5 text-[12px] leading-snug text-ink-2">{text}</p>
      </SmoothCollapse>
    </>
  );
};

/** Her treasury: the realm's regalia, each piece granted for her favour and ascended twice as the bond deepens. */
const Treasury: React.FC<{
  game: GameState;
  hall: RealmHallDef;
  look: MaidenLook;
  card: string;
  realmId: string;
  stage: DomainStage;
  onClaim: (slot: RegaliaSlot) => void;
}> = ({ game, hall, look, card, realmId, stage, onClaim }) => {
  const held = heldRegalia(game, realmId);
  const count = Object.keys(held).length;
  const favour = favourOf(game, realmId);
  return (
    <section className={cx(card, "mx-3 px-4 pb-5 pt-6")}>
      <ThemeFrame theme={look.theme} />
      <div className="relative">
        <p className="text-center text-[11px] font-bold uppercase tracking-[0.24em] text-[color:var(--book-ink)]">Regalia</p>
        <h2 className="mt-1 text-center font-heading text-[22px] leading-tight text-ink">{hall.regalia.setName}</h2>
        <ThemeDivider theme={look.theme} small className="mt-2" />
        <p className="story-prose mt-3 text-[14px] italic leading-[1.65] text-ink-2">{personalize(hall.regalia.setDesc)}</p>
        <ul className="mt-3 flex flex-wrap justify-center gap-1.5" aria-label="Set blessings">
          {REGALIA_SET.map((b) => (
            <li
              key={b.pieces}
              className={cx("rounded-full px-2.5 py-1 text-[11.5px] font-semibold tabular-nums", count >= b.pieces ? "bg-jade/15 text-jade" : "bg-ink-2/10 text-ink-3")}
            >
              {b.pieces} · {b.text}
            </li>
          ))}
        </ul>
        <Stagger className="mt-4 space-y-2.5">
          {hall.regalia.pieces.map((piece) => {
            const g = held[piece.slot];
            const rank = rankOf(g);
            const next = rank + 1;
            const block = regaliaBlock(game, realmId, piece.slot);
            const recipe = regaliaRecipe(regaliaId(realmId, piece.slot, Math.min(3, next)));
            const cost = next <= 3 ? regaliaCost(game, realmId, piece.slot, next) : null;
            const need = next <= 3 ? regaliaStageNeeded(piece.slot, next) : null;
            const rarity = REGALIA_RARITY[Math.min(3, next)];
            const power = recipe ? Math.round(recipe.baseStats.power * RARITY_MULT[rarity]) : 0;
            const matName = cost?.material ? RESOURCES[cost.material.key]?.name ?? cost.material.key : "";
            return (
              <div key={piece.slot} className="rh-piece rounded-md p-3">
                <div className="flex gap-3">
                  <ItemIcon kind="gear" itemKey={piece.slot} artKey={g?.recipeId ?? regaliaId(realmId, piece.slot, 1)} rarity={g?.rarity ?? rarity} size={56} />
                  <div className="min-w-0 flex-1">
                    <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[color:var(--book-ink)]">
                      {SLOT_LABEL[piece.slot]}
                      {rank ? ` · ${RANK_WORD[rank]}` : ""}
                    </p>
                    <p className="font-heading text-[15px] leading-snug text-ink">{g?.name ?? piece.name}</p>
                    <PieceLore text={personalize(piece.desc)} />
                  </div>
                </div>
                {next <= 3 && cost && need ? (
                  <>
                    <div className="mt-2 flex flex-wrap gap-1.5 text-[11.5px] font-semibold tabular-nums">
                      {!stageAtLeast(stage, need) && <span className="rounded-full bg-vermilion/10 px-2 py-0.5 text-vermilion">Needs {STAGE_SHORT[need]}</span>}
                      <span className={cx("rounded-full px-2 py-0.5", favour >= cost.favour ? "bg-jade/12 text-jade" : "bg-ink-2/10 text-ink-3")}>
                        恩 {cost.favour}
                      </span>
                      <span className={cx("rounded-full px-2 py-0.5", game.stones >= cost.stones ? "bg-jade/12 text-jade" : "bg-ink-2/10 text-ink-3")}>
                        {formatNum(cost.stones)} Stones
                      </span>
                      {cost.material && (
                        <button
                          type="button"
                          onClick={() => showWhereToFind("resource", cost.material!.key)}
                          aria-label={`${cost.material.qty} ${matName}: where to find it`}
                          className={cx("pressable rounded-full px-2 py-0.5 underline decoration-dotted underline-offset-2", (game.resources[cost.material.key] ?? 0) >= cost.material.qty ? "bg-jade/12 text-jade" : "bg-ink-2/10 text-ink-3")}
                        >
                          {cost.material.qty} {matName}
                        </button>
                      )}
                    </div>
                    <Button
                      fx={!block ? "shimmer" : undefined}
                      variant={rank ? "gold" : "primary"}
                      size="sm"
                      block
                      className="mt-2"
                      disabled={Boolean(block)}
                      onClick={() => onClaim(piece.slot)}
                    >
                      {rank ? `Ascend · ${rarity} · Power ${formatNum(power)}` : `Receive · ${rarity} · Power ${formatNum(power)}`}
                    </Button>
                  </>
                ) : (
                  <p className="mt-2 text-center text-[11.5px] font-semibold text-jade">Exalted · highest rank</p>
                )}
              </div>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
};
