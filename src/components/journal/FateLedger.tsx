// The weight of your choices: how the court took your latest story choice, the Fate Ledger of
// permanent effects, and the Epilogue once the Script's story is over.

import React from "react";
import type { GameState } from "../../types/game";
import { REALM_TARGETS } from "../../data/gameData";
import { EPILOGUE_TEXT } from "../../data/consequences/epilogue";
import { DOMAIN_COURTS } from "../../data/domains";
import { companionEnding, endingFlag, endingTier, fateLedger } from "../../game/consequences";
import { Button, Panel, ScrollHeader, Seal, cx } from "../ui";

/** Renders *actions* in italics. */
export const Prose: React.FC<{ text: string; className?: string }> = ({ text, className }) => (
  <div className={cx("space-y-2", className)}>
    {text.split(/\n\n+/).map((para, i) => (
      <p key={i} className="text-[13px] leading-relaxed text-ink-2">
        {para.split(/(\*[^*]+\*)/g).map((seg, j) =>
          seg.length > 2 && seg.startsWith("*") && seg.endsWith("*") ? (
            <em key={j} className="text-ink-3">
              {seg.slice(1, -1)}
            </em>
          ) : (
            <React.Fragment key={j}>{seg}</React.Fragment>
          )
        )}
      </p>
    ))}
  </div>
);

export const CourtReactions: React.FC<{ game: GameState; onDismiss: () => void; onOpenCompanion?: (id: string) => void }> = ({
  game,
  onDismiss,
  onOpenCompanion,
}) => {
  const r = game.lastReactions;
  if (!r || r.reactions.length === 0) return null;
  const byId = new Map(game.companions.map((c) => [c.id, c]));
  return (
    <Panel animate>
      <ScrollHeader title="The court reacts" right={<Button variant="quiet" size="sm" onClick={onDismiss}>Close</Button>} />
      <ul className="divide-y divide-[color:var(--hairline)]">
        {r.reactions.map((x) => {
          const c = byId.get(x.companionId);
          if (!c) return null;
          return (
            <li key={x.companionId} className="flex gap-2.5 py-2">
              <img src={c.portraitUrl} alt="" className="h-10 w-10 shrink-0 rounded-full object-cover object-top" />
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-2">
                  <span className="text-[13px] font-bold text-ink">{c.name}</span>
                  <span className={cx("text-[11.5px] font-bold tabular-nums", x.affection >= 0 ? "text-jade" : "text-vermilion")}>
                    {x.affection >= 0 ? "approves" : "disapproves"} {x.affection > 0 ? `+${x.affection}` : x.affection}
                  </span>
                </div>
                <Prose text={x.line} className="mt-0.5" />
                {x.strain && (
                  <button type="button" className="mt-1 text-[11.5px] font-bold text-vermilion underline underline-offset-2" onClick={() => onOpenCompanion?.(c.id)}>
                    Strained — {c.gender === "male" ? "win him back" : "win her back"} over the coming days
                  </button>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </Panel>
  );
};

export const FateLedgerPanel: React.FC<{ game: GameState }> = ({ game }) => {
  const rows = fateLedger(game.storyFlags);
  if (rows.length === 0) return null;
  return (
    <Panel>
      <ScrollHeader title="Fate Ledger" meta={`${rows.length} choices`} />
      <p className="mb-2 text-[11.5px] leading-snug text-ink-3">What your choices changed, for good. The effects last for the rest of this life.</p>
      <ul className="space-y-2.5">
        {rows.map((c) => (
          <li key={c.flag} className="border-l-2 border-gold/60 pl-2.5">
            <div className="text-[13px] font-bold text-ink">{c.title}</div>
            <p className="text-[12px] leading-relaxed text-ink-2">{c.ledger}</p>
            {c.effectText && <div className="text-[11.5px] font-semibold text-jade">{c.effectText}</div>}
          </li>
        ))}
      </ul>
    </Panel>
  );
};

const TIER_LABEL = { devoted: "Devoted", bonded: "Close", friend: "Companion", strained: "Strained", absent: "Never joined" } as const;

/** The companion a flag fate belongs to (longest id prefix), or null for the main story's fates. */
function fateOwner(flag: string, ids: string[]): string | null {
  return ids.filter((id) => flag.startsWith(`${id}_`)).sort((a, b) => b.length - a.length)[0] ?? null;
}

export const EpiloguePanel: React.FC<{ game: GameState; onOpenSamsara?: () => void }> = ({ game, onOpenSamsara }) => {
  const ending = endingFlag(game.storyFlags);
  if (!ending) return null;
  const order = { devoted: 0, bonded: 1, friend: 2, strained: 3, absent: 4 };
  const people = [...game.companions]
    .filter((c) => c.recruited || (c.affection ?? 0) > 0)
    .sort((a, b) => order[endingTier(game, a)] - order[endingTier(game, b)]);
  // Fates are grouped (Session 6): the world's under "What became of them", in story order; each
  // companion's own under her ending, so a long life reads as one portrait rather than a list.
  const shown = new Set(people.filter((c) => companionEnding(game, c)).map((c) => c.id));
  const ids = game.companions.map((c) => c.id);
  const worldFates: string[] = [];
  const herFates = new Map<string, string[]>();
  for (const f of game.storyFlags) {
    const t = EPILOGUE_TEXT.flagFates[f];
    if (!t) continue;
    const owner = fateOwner(f, ids);
    if (owner && shown.has(owner)) herFates.set(owner, [...(herFates.get(owner) ?? []), t]);
    else worldFates.push(t);
  }
  const close = people.filter((c) => ["devoted", "bonded"].includes(endingTier(game, c)));
  const rest = people.filter((c) => !["devoted", "bonded"].includes(endingTier(game, c)));
  const personRow = (c: (typeof people)[number]) => {
    const text = companionEnding(game, c);
    if (!text) return null;
    const own = herFates.get(c.id) ?? [];
    return (
      <li key={c.id} className="flex gap-2.5 py-2.5">
        <img src={c.portraitUrl} alt="" className="h-12 w-12 shrink-0 rounded-full object-cover object-top" />
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline gap-2">
            <span className="text-[13.5px] font-bold text-ink">{c.name}</span>
            <span className="text-[11px] font-semibold text-[#8a6418]">{TIER_LABEL[endingTier(game, c)]}</span>
          </div>
          <Prose text={text} className="mt-0.5" />
          {own.length > 0 && (
            <ul className="mt-1.5 space-y-1.5 border-l-2 border-gold/50 pl-2.5">
              {own.map((t, i) => (
                <li key={i}>
                  <Prose text={t} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </li>
    );
  };
  return (
    <div className="space-y-4">
      <Panel animate>
        <div className="mb-2 flex items-center gap-2.5">
          <Seal glyph="終" tone="vermilion" size={36} stamp />
          <div className="font-heading text-[20px] leading-tight text-ink">Epilogue</div>
        </div>
        <Prose text={EPILOGUE_TEXT.pathIntro[ending] || "The Script is closed. What follows is yours."} />
      </Panel>
      {worldFates.length > 0 && (
        <Panel>
          <ScrollHeader title="What became of them" meta={`${worldFates.length}`} />
          <ul className="space-y-2">
            {worldFates.map((t, i) => (
              <li key={i}>
                <Prose text={t} />
              </li>
            ))}
          </ul>
        </Panel>
      )}
      <Panel>
        <ScrollHeader title="The ten realms" />
        <ul className="space-y-2">
          {REALM_TARGETS.map((r) => {
            const status = game.realmStatus?.[r.id];
            const ruled = DOMAIN_COURTS.some((d) => d.realmId === r.id && game.domainCourts?.[r.id]?.wed);
            const key = ruled ? "ruled" : status ?? "untouched";
            const text = EPILOGUE_TEXT.realmFates[r.id]?.[key as "ruled"];
            return text ? (
              <li key={r.id}>
                <div className="text-[12.5px] font-bold text-ink">{r.name}</div>
                <Prose text={text} />
              </li>
            ) : null;
          })}
        </ul>
      </Panel>
      <Panel>
        <ScrollHeader title="Your court" meta={`${close.length} close`} />
        <ul className="divide-y divide-[color:var(--hairline)]">{close.map(personRow)}</ul>
        {rest.length > 0 && (
          <details className="group mt-1 border-t border-[color:var(--hairline)] pt-2">
            <summary className="cursor-pointer list-none text-[12.5px] font-bold text-[#8a6418]">
              <span className="group-open:hidden">Show the rest of your court ({rest.length})</span>
              <span className="hidden group-open:inline">The rest of your court</span>
            </summary>
            <ul className="divide-y divide-[color:var(--hairline)]">{rest.map(personRow)}</ul>
          </details>
        )}
      </Panel>
      <Panel>
        <Prose text={EPILOGUE_TEXT.closing[ending] || "And the wheel turns."} />
        {onOpenSamsara && (
          <Button variant="gold" block fx="ascend" className="mt-3" onClick={onOpenSamsara}>
            Turn the wheel (Samsara)
          </Button>
        )}
      </Panel>
    </div>
  );
};
