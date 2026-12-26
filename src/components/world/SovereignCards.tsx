import React from "react";
import type { GameState, RealmTarget } from "../../types/game";
import { DOMAIN_STAGE_LABEL, domainStage, getDomainCourt } from "../../data/domains";
import { hallHasNews, hallWaiting } from "../../game/realmHall";
import { campaignGroundIndex } from "../../game/martialEngine";
import { ZONES } from "../../data/martial/zones";
import { formatDuration } from "../../data/timedActions";
import { smallArt } from "../../utils/smallArt";
import { maidenLook, ThemeCorner } from "../companions/maidenLook";
import { domainArt, FRONTIER_ART } from "./art";
import { REALM_SHORT } from "./PlaceSheet";
import { InkIcon, Stagger, cx } from "../ui";
import "./campaign.css";
import "./realmHall.css";

/**
 * The Realms tab: one card per sovereign, in her colours over her realm's painting (owner, Dec 2026: “important enough to
 * have their very own cool looking flourish tab”). A realm not yet won opens her campaign; a realm that is yours carries
 * you to her hall (RealmHall, with the journey there). Marks on the card say what waits in her hall (game/realmHall.ts
 * › hallWaiting), so nothing has to be guessed from the map.
 */

const STAGE_GLYPH = { aligned: "盟", sworn: "誓", pact: "契", wed: "囍" } as const;

/** Sleek-free: how ready you are for a realm's recommended Combat Lv. */
const readyColour = (yours: number, rec: number) => (yours >= rec ? "#7fd6a8" : yours >= rec - 3 ? "#f2c152" : "#ff8a78");

export const SovereignCards: React.FC<{
  game: GameState;
  now: number;
  realms: RealmTarget[];
  combatLevel: number;
  /** Plan her campaign (or, once won, a patrol). */
  onPlan: (realmId: string) => void;
  /** Go to her: the journey, then her hall. */
  onEnter: (realmId: string) => void;
  /** A realm laid waste: its ruins on the World map. */
  onRuins: (realmId: string) => void;
  onReap: (realmId: string) => void;
  /** Back into the campaign under way. */
  onReturnToCampaign: () => void;
  /** Folded: each throne as a slim banner (owner, Dec 2026: “collapsible so when we have a lot they don't take up as
   *  much space”); what waits shows as a count. */
  compact?: boolean;
}> = ({ game, now, realms, combatLevel, onPlan, onEnter, onRuins, onReap, onReturnToCampaign, compact }) => (
  <Stagger className={compact ? "space-y-2" : "space-y-4"}>
    {realms.map((t) => {
      const her = game.companions.find((c) => c.id === t.linkedCompanionId);
      const look = maidenLook(her?.id);
      const conquered = game.conqueredRealms.includes(t.id) || Boolean(game.realmStatus?.[t.id]);
      const status = game.realmStatus?.[t.id] ?? (game.destroyedRealms.includes(t.id) ? "destroyed" : conquered ? "allied" : undefined);
      const ruins = status === "destroyed";
      const stage = domainStage(game, t.id);
      const hasHall = Boolean(stage && getDomainCourt(t.id));
      const camp = game.activeCampaign?.realmId === t.id ? game.activeCampaign : null;
      const w = hasHall ? hallWaiting(game, t.id, now) : null;
      const unread = Boolean(her && (game.unreadCompanionIds ?? []).includes(her.id));
      const news = hallHasNews(w) || unread;
      const marks: string[] = w
        ? [
            unread ? "A message" : "",
            w.thread ? "Her thread" : "",
            w.tribute ? "Tribute" : w.petition ? "Petition" : w.court ? "Court" : "",
            w.topics ? `${w.topics} to ask` : "",
            w.nights ? (w.nights === 1 ? "A night" : `${w.nights} nights`) : "",
            w.notes ? `${w.notes} ${w.notes === 1 ? "note" : "notes"}` : "",
            w.stroll ? "Walk" : "",
            w.regalia ? "Regalia" : "",
          ].filter(Boolean)
        : [];
      const opens = !conquered ? ZONES[campaignGroundIndex(t.recommendedPower)] : undefined;
      const cooldown = Math.max(0, Math.ceil(((game.domainBenefitCooldowns?.[t.id] ?? 0) - now) / 1000));
      const patrolled = game.patrolDays?.[t.id] === game.day;
      const glyph = camp ? "征" : ruins ? "廢" : stage ? STAGE_GLYPH[stage] : conquered ? "盟" : "征";
      const line = camp
        ? `Campaign · ${["I", "II", "III"][Math.min(2, camp.stageIndex)]} of III`
        : ruins
          ? "Ruins"
          : stage
            ? DOMAIN_STAGE_LABEL[stage]
            : conquered
              ? status === "dominated" ? "Vassal" : "Allied"
              : `${t.realmTier} · against ${t.enemyName}`;
      const tap = () => (camp ? onReturnToCampaign() : ruins ? onRuins(t.id) : hasHall ? onEnter(t.id) : onPlan(t.id));
      return (
        <div key={t.id} className="book-ink sv-card relative overflow-hidden rounded-xl" style={look?.style}>
          <button
            type="button"
            onClick={tap}
            aria-label={`${her?.name ?? t.rulerName}, ${t.name}`}
            className={cx("pressable relative block w-full overflow-hidden text-left", compact ? "h-[84px]" : "aspect-[16/9]")}
          >
            <img src={domainArt(t.id, "mid") ?? FRONTIER_ART} alt="" decoding="async" loading="lazy" className={cx("absolute inset-0 h-full w-full object-cover", ruins && "grayscale-[0.7]")} />
            <span aria-hidden className="sv-shade absolute inset-0" />
            {compact && <span aria-hidden className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/35 to-transparent" />}
            {look && !compact && <ThemeCorner theme={look.theme} className="absolute left-1 top-1 h-10 w-10 text-white/85" />}
            {/* What waits in her hall, top right; a mark of her ink when something is new. */}
            <span className="absolute right-2 top-2 flex max-w-[70%] flex-wrap justify-end gap-1">
              {marks.slice(0, compact ? 1 : 3).map((m) => (
                <span key={m} className="sv-mark rounded-full px-2 py-0.5 text-[10.5px] font-bold leading-tight">
                  {m}
                </span>
              ))}
              {marks.length > (compact ? 1 : 3) && (
                <span className="sv-mark rounded-full px-2 py-0.5 text-[10.5px] font-bold leading-tight">+{marks.length - (compact ? 1 : 3)}</span>
              )}
              {!conquered && !camp && (
                <span className="rounded-full bg-black/60 px-2 py-0.5 text-[10.5px] font-bold tabular-nums leading-tight" style={{ color: readyColour(combatLevel, t.recommendedPower) }}>
                  Lv {t.recommendedPower}
                </span>
              )}
            </span>
            {news && <span aria-hidden className="rh-dot absolute left-3 top-3 h-2.5 w-2.5 rounded-full bg-vermilion" />}
            <span className={cx("absolute inset-x-0 bottom-0 flex items-end gap-3", compact ? "p-2.5" : "p-3")}>
              <span className={cx("sv-portrait relative shrink-0 overflow-hidden rounded-full", compact ? "h-12 w-12" : "h-16 w-16")}>
                {her?.portraitUrl ? (
                  <img src={smallArt(her.portraitUrl)} alt="" decoding="async" loading="lazy" className={cx("h-full w-full object-cover object-top", !conquered && !camp && "brightness-[0.85]")} />
                ) : (
                  <span className="grid h-full w-full place-items-center bg-black/50 font-heading text-[26px] text-white">{look?.glyph ?? "宮"}</span>
                )}
              </span>
              <span className="min-w-0 flex-1 pb-0.5">
                <span className="block truncate text-[10.5px] font-bold uppercase tracking-[0.22em] text-[color:var(--book-ink-dark,#f2c152)]">
                  {REALM_SHORT[t.id] ?? t.name}
                </span>
                <span className={cx("block truncate font-heading leading-tight text-white", compact ? "text-[16px]" : "text-[19px]")}>{her?.name ?? t.rulerName}</span>
                {!compact && <span className="mt-0.5 block truncate text-[11.5px] font-semibold text-white/75">{line}</span>}
              </span>
              <span className={cx("book-seal grid shrink-0 place-items-center rounded-[5px] font-heading", compact ? "h-8 w-8 text-[16px]" : "h-9 w-9 text-[18px]")}>{glyph}</span>
            </span>
          </button>
          {/* A realm that is yours: her gift and a patrol, under her painting. */}
          {conquered && !camp && (
            <div className="sv-foot grid grid-cols-2 gap-px">
              <button
                type="button"
                disabled={ruins || cooldown > 0}
                onClick={() => onReap(t.id)}
                className={cx("pressable flex items-center justify-center gap-1.5 px-2 text-[12.5px] font-semibold tabular-nums text-white disabled:text-white/45", compact ? "min-h-[36px]" : "min-h-[44px]")}
              >
                {ruins ? "No gift" : cooldown > 0 ? `Gift in ${formatDuration(cooldown * 1000)}` : "Reap her gift"}
              </button>
              <button
                type="button"
                disabled={patrolled}
                onClick={() => onPlan(t.id)}
                className={cx("pressable flex items-center justify-center gap-1.5 px-2 text-[12.5px] font-semibold text-white disabled:text-white/45", compact ? "min-h-[36px]" : "min-h-[44px]")}
              >
                {patrolled ? "Patrolled today" : "Patrol"}
              </button>
            </div>
          )}
          {!compact && !conquered && !camp && opens && game.realmIndex < opens.realmIndex && (
            <div className="sv-foot flex min-h-[36px] items-center justify-center gap-1.5 px-3 text-[11.5px] font-semibold text-white/80">
              <InkIcon name="world" size={13} />
              Opens {opens.name}
            </div>
          )}
        </div>
      );
    })}
  </Stagger>
);
