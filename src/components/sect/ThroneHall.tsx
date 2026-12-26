// The Hall of the Sovereign (game/throne.ts): a pull-down sheet from the sect map or the next-step slip. The throne's
// painting, the day's audience, and the office seals with their holders; tapping a seal opens the appointment
// picker (another sheet), best fits first (women first where tied); realm maidens whose realm is won sit at court
// too. The Seal scene and the audience itself are full-screen scenes (sect/AudienceScene.tsx).
import React, { useState } from "react";
import type { GameState } from "../../types/game";
import type { OfficeId } from "../../types/throne";
import { OFFICES, officeDef } from "../../data/throne/offices";
import { artFor } from "../../data/artRegistry";
import { THRONE_RULES, audiencesWaiting, candidates, empressOf, getThrone, hallRestored, holderOf, isFit, nextPetition, officeOpen, throneFacts } from "../../game/throne";
import { pressureShown, regionOrder } from "../../game/throneBonus";
import { realmCourtsAtThrone } from "../../game/realmCourts";
import { shortName } from "../../data/domains";
import { roman } from "../story/storyShared";
import { ArtSeal, Button, ProgressBar, Seal, Sheet, cx } from "../ui";
import { DaoImg } from "../DaoImg";
import { Portrait } from "../companions/shared";
import { LaterFold } from "./SectParts";
import { THRONE_FALLBACK_ART } from "./MountainSectMap";
import { skipWhileClosed } from "../../utils/closedSheet";

/** The throne painting drawn inside a page ("mid"): with an Empress, her seat at the throne's left; with three or more
 *  realm courts allied, their sovereigns along the ministers' rows; or the stand-in. */
export const throneHallArt = (game?: GameState) =>
  (game && empressOf(game) ? artFor("throne", "hall_empress", "mid") : undefined) ??
  (game && realmCourtsAtThrone(game, 0).length >= 3 ? artFor("throne", "hall_realms", "mid") : undefined) ??
  artFor("throne", "hall", "mid") ??
  THRONE_FALLBACK_ART;

const personal = (name: string) => name.split(" ").slice(-2).join(" ");

const ThroneHallSheetView: React.FC<{
  open: boolean;
  game: GameState;
  onClose: () => void;
  onAudience: () => void;
  /** Travel to a realm maiden's own court. */
  onGoToCourt?: (realmId: string) => void;
  onAppoint: (office: OfficeId, companionId: string) => void;
  onDismiss: (office: OfficeId) => void;
}> = ({ open, game, onClose, onAudience, onGoToCourt, onAppoint, onDismiss }) => {
  const [picking, setPicking] = useState<OfficeId | null>(null);
  const restored = hallRestored(game);
  const waiting = restored ? audiencesWaiting(game) : 0;
  const banked = getThrone(game).banked;
  const facts = restored ? throneFacts(game) : "";
  const next = restored ? nextPetition(game) : null;
  const noCase = banked > 0 && !next;
  const pressure = pressureShown(game);
  const courts = realmCourtsAtThrone(game, Date.now());
  return (
    <>
      <Sheet open={open} onClose={onClose} title="Hall of the Sovereign" leading={<Seal glyph="朝" tone="gold" size={34} />} subtitle={facts || undefined}>
        <div className="space-y-4">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg bg-[#17181d] shadow-[0_0_0_1px_var(--thread)]">
            <DaoImg src={throneHallArt(game)} alt="" className="h-full w-full object-cover" />
          </div>
          {pressure > 0 && (
            <div className="flex items-center gap-2" aria-label={`Righteous Alliance pressure ${pressure} of 100`}>
              <Seal glyph="盟" tone={pressure >= 60 ? "vermilion" : "ink"} size={22} />
              <span className="shrink-0 text-[12px] font-semibold text-ink-2">Alliance</span>
              <ProgressBar tone={pressure >= 60 ? "vermilion" : "gold"} value={pressure / 100} className="flex-1" label="Alliance pressure" />
              <span className="shrink-0 text-[12px] font-bold tabular-nums text-ink-2">{pressure}</span>
            </div>
          )}
          <Button variant={waiting > 0 && next?.grave ? "primary" : "gold"} fx={waiting > 0 ? "shimmer" : undefined} block disabled={waiting < 1} onClick={onAudience}>
            {waiting > 0 ? (next?.grave ? `A grave case · ${waiting}` : `Audience · ${waiting}`) : noCase ? "No petitioners yet" : "Next audience tomorrow"}
          </Button>
          <div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.1em] text-ink-3">Offices</p>
            <ul className="grid grid-cols-2 gap-2">
              {OFFICES.map((o) => {
                const isOpen = officeOpen(game, o.id);
                const c = holderOf(game, o.id);
                const fit = c ? isFit(o.id, c.id) : false;
                return (
                  <li key={o.id} className="min-w-0">
                    <button
                      type="button"
                      disabled={!isOpen}
                      onClick={() => setPicking(o.id)}
                      aria-label={`${o.name}${c ? `, held by ${c.name}` : isOpen ? ", empty" : ""}`}
                      className={cx(
                        "pressable flex h-full min-h-[64px] w-full items-center gap-2 rounded-lg border bg-paper-4 p-2 text-left",
                        c ? (fit ? "border-gold/60" : "border-[color:var(--thread)]") : "border-[color:var(--hairline)]",
                        !isOpen && "opacity-55"
                      )}
                    >
                      <ArtSeal category="seals" id={o.id} glyph={o.seal} tone={!isOpen ? "muted" : c ? "gold" : "ink"} size={48} />
                      <span className="min-w-0 flex-1">
                        <span className="block font-heading text-[13px] font-bold leading-tight text-ink">{o.name}</span>
                        {!isOpen ? (
                          <span className="block truncate text-[11.5px] font-semibold text-ink-3">Chapter {roman(o.minChapter)}</span>
                        ) : c ? (
                          <span className="flex min-w-0 items-center gap-1">
                            <Portrait c={c} round className={cx("h-5 w-5 shrink-0", fit ? "ring-1 ring-gold" : "")} />
                            <span className="truncate text-[11.5px] font-semibold text-ink-2">{personal(c.name)}</span>
                          </span>
                        ) : (
                          <span className="block text-[11.5px] font-bold text-vermilion">Appoint ›</span>
                        )}
                        <span className="line-clamp-2 block text-[11px] leading-snug text-ink-3">
                          {o.perk}
                          {c && !fit ? ` · ${Math.round(THRONE_RULES.otherFit * 100)}%` : ""}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
          {courts.length > 0 && (
            <div>
              <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.1em] text-ink-3">Realm courts</p>
              <ul className="grid grid-cols-4 gap-2">
                {courts.map((r) => {
                  const her = game.companions.find((c) => c.id === r.companionId);
                  if (!her) return null;
                  const order = r.region !== undefined ? regionOrder(game, r.region) : null;
                  return (
                    <li key={r.realmId} className="min-w-0">
                      <button
                        type="button"
                        disabled={!onGoToCourt}
                        onClick={() => onGoToCourt?.(r.realmId)}
                        aria-label={`${r.courtName}${r.waiting === "case" ? ", a case waits" : r.waiting === "court" ? ", court ready" : ""}`}
                        className="pressable flex w-full flex-col items-center gap-1"
                      >
                        <span className="relative">
                          <Portrait c={her} round className={cx("h-11 w-11", r.waiting ? "ring-2 ring-gold" : "ring-1 ring-[color:var(--thread)]")} />
                          {r.waiting && (
                            <span className={cx("absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full ring-2 ring-paper", r.waiting === "case" ? "bg-vermilion" : "bg-gold")} />
                          )}
                        </span>
                        <span className="w-full truncate text-center text-[11px] font-semibold leading-tight text-ink-2">{personal(shortName(her.name))}</span>
                        {order !== null && <span className="text-[10.5px] tabular-nums leading-none text-ink-3">Order {order}</span>}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      </Sheet>
      <AppointSheet
        office={picking}
        game={game}
        onClose={() => setPicking(null)}
        onAppoint={(office, id) => {
          setPicking(null);
          onAppoint(office, id);
        }}
        onDismiss={(office) => {
          setPicking(null);
          onDismiss(office);
        }}
      />
    </>
  );
};

/** Who could take the seal: best fits first (gold 宜), then the others; those who can't say why. */
const AppointSheet: React.FC<{
  office: OfficeId | null;
  game: GameState;
  onClose: () => void;
  onAppoint: (office: OfficeId, companionId: string) => void;
  onDismiss: (office: OfficeId) => void;
}> = ({ office, game, onClose, onAppoint, onDismiss }) => {
  const def = office ? officeDef(office) : null;
  const holder = office ? holderOf(game, office) : undefined;
  const list = office ? candidates(game, office).filter((x) => x.c.id !== holder?.id) : [];
  const able = list.filter((x) => !x.block && !x.holds);
  const notYet = list.filter((x) => x.block || x.holds);
  const row = ({ c, fit, block, holds }: (typeof list)[number]) => {
    const can = !block && !holds;
    const bond = c.gender === "male" ? "Brotherhood" : "Affection";
    return (
      <li key={c.id}>
        <button
          type="button"
          disabled={!can}
          onClick={() => office && onAppoint(office, c.id)}
          aria-label={`Appoint ${personal(c.name)}${fit ? ", best fit" : ""}`}
          className={cx("pressable flex min-h-[56px] w-full items-center gap-3 py-2 text-left", !can && "opacity-55")}
        >
          <Portrait c={c} round className={cx("h-10 w-10", fit ? "ring-2 ring-gold" : "")} />
          <span className="min-w-0 flex-1">
            <span className="flex items-center gap-1.5">
              <span className="truncate text-[13.5px] font-semibold text-ink">{c.name}</span>
              {fit && <Seal glyph="宜" tone="gold" size={18} label="Best fit" />}
            </span>
            <span className="block truncate text-[11.5px] text-ink-3">
              {holds ? officeDef(holds).name : block ?? `Trust ${c.trust} · ${bond} ${c.affection}`}
              {!fit && can ? ` · ${Math.round(THRONE_RULES.otherFit * 100)}%` : ""}
            </span>
          </span>
          {can && <span className="shrink-0 text-[13px] font-bold text-vermilion">{holder ? "Replace ›" : "Appoint ›"}</span>}
        </button>
      </li>
    );
  };
  return (
    <Sheet
      open={Boolean(office)}
      onClose={onClose}
      title={def?.name ?? ""}
      subtitle={def?.perk}
      leading={def ? <ArtSeal category="seals" id={def.id} glyph={def.seal} tone="gold" size={44} /> : undefined}
    >
      {office && def && (
        <div className="space-y-3">
          {holder && (
            <div className="flex items-center gap-3 rounded-lg border border-gold/40 bg-gold/10 p-2.5">
              <Portrait c={holder} round className="h-10 w-10" />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[13.5px] font-semibold text-ink">{holder.name}</span>
                <span className="block text-[11.5px] text-ink-3">Holds the seal · Trust {holder.trust}</span>
              </span>
              <Button variant="quiet" size="sm" onClick={() => onDismiss(office)}>
                Dismiss · Trust {THRONE_RULES.dismissTrust < 0 ? "−" : "+"}
                {Math.abs(THRONE_RULES.dismissTrust)}
              </Button>
            </div>
          )}
          {list.length === 0 ? (
            <p className="text-[12.5px] text-ink-3">Nobody at court yet</p>
          ) : (
            <>
              {/* Taking the seal from its holder costs them the same as a dismissal: said here too. */}
              {holder && able.length > 0 && THRONE_RULES.dismissTrust !== 0 && (
                <p className="text-[11.5px] font-semibold text-ink-3">
                  Replacing · {holder.name} Trust {THRONE_RULES.dismissTrust < 0 ? "−" : "+"}
                  {Math.abs(THRONE_RULES.dismissTrust)}
                </p>
              )}
              <ul className="divide-y divide-[color:var(--hairline)]">{able.map(row)}</ul>
              {/* Those who can't take the seal yet, folded (most of the court before their bond scenes). */}
              <LaterFold items={notYet} render={row} label="Not yet" />
            </>
          )}
        </div>
      )}
    </Sheet>
  );
};

/** Closed, it skips the game's ticks (skipWhileClosed). */
export const ThroneHallSheet = React.memo(ThroneHallSheetView, skipWhileClosed);
