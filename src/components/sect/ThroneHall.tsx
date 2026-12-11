// The Hall of the Sovereign (game/throne.ts): a pull-down sheet from the sect map or the next-step slip. The throne's
// painting, the day's audience, and the office seals with their holders; tapping a seal opens the appointment
// picker (another sheet), best fits first. The Seal scene and the audience itself are full-screen scenes
// (sect/AudienceScene.tsx).
import React, { useState } from "react";
import type { GameState } from "../../types/game";
import type { OfficeId } from "../../types/throne";
import { OFFICES, officeDef } from "../../data/throne/offices";
import { artFor } from "../../data/artRegistry";
import { THRONE_RULES, audiencesWaiting, candidates, getThrone, hallRestored, holderOf, isFit, nextPetition, officeOpen, throneFacts } from "../../game/throne";
import { roman } from "../story/storyShared";
import { ArtSeal, Button, Seal, Sheet, cx } from "../ui";
import { DaoImg } from "../DaoImg";
import { Portrait } from "../companions/shared";
import { THRONE_FALLBACK_ART } from "./MountainSectMap";

/** The throne painting drawn inside a page ("mid"), or the stand-in. */
export const throneHallArt = () => artFor("throne", "hall", "mid") ?? THRONE_FALLBACK_ART;

const personal = (name: string) => name.split(" ").slice(-2).join(" ");

export const ThroneHallSheet: React.FC<{
  open: boolean;
  game: GameState;
  onClose: () => void;
  onAudience: () => void;
  onAppoint: (office: OfficeId, companionId: string) => void;
  onDismiss: (office: OfficeId) => void;
}> = ({ open, game, onClose, onAudience, onAppoint, onDismiss }) => {
  const [picking, setPicking] = useState<OfficeId | null>(null);
  const restored = hallRestored(game);
  const waiting = restored ? audiencesWaiting(game) : 0;
  const banked = getThrone(game).banked;
  const facts = restored ? throneFacts(game) : "";
  const noCase = banked > 0 && !nextPetition(game);
  return (
    <>
      <Sheet open={open} onClose={onClose} title="Hall of the Sovereign" leading={<Seal glyph="朝" tone="gold" size={34} />} subtitle={facts || undefined}>
        <div className="space-y-4">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg bg-[#17181d] shadow-[0_0_0_1px_var(--thread)]">
            <DaoImg src={throneHallArt()} alt="" className="h-full w-full object-cover" />
          </div>
          <Button variant="gold" fx={waiting > 0 ? "shimmer" : undefined} block disabled={waiting < 1} onClick={onAudience}>
            {waiting > 0 ? `Audience · ${waiting}` : noCase ? "No petitioners yet" : "Next audience tomorrow"}
          </Button>
          <div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.1em] text-ink-3">Offices</p>
            <ul className="divide-y divide-[color:var(--hairline)]">
              {OFFICES.map((o) => {
                const isOpen = officeOpen(game, o.id);
                const c = holderOf(game, o.id);
                const fit = c ? isFit(o.id, c.id) : false;
                return (
                  <li key={o.id}>
                    <button
                      type="button"
                      disabled={!isOpen}
                      onClick={() => setPicking(o.id)}
                      aria-label={`${o.name}${c ? `, held by ${c.name}` : isOpen ? ", empty" : ""}`}
                      className={cx("pressable flex min-h-[60px] w-full items-center gap-3 py-2 text-left", !isOpen && "opacity-55")}
                    >
                      <ArtSeal category="seals" id={o.id} glyph={o.seal} tone={!isOpen ? "muted" : c ? "gold" : "ink"} size={36} />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-heading text-[14.5px] font-bold leading-snug text-ink">{o.name}</span>
                        <span className="block truncate text-[11.5px] text-ink-3">
                          {o.perk}
                          {c && !fit ? ` · ${Math.round(THRONE_RULES.otherFit * 100)}%` : ""}
                        </span>
                      </span>
                      {!isOpen ? (
                        <span className="shrink-0 text-[11.5px] font-semibold text-ink-3">Chapter {roman(o.minChapter)}</span>
                      ) : c ? (
                        <span className="flex shrink-0 items-center gap-2">
                          <span className="text-right text-[12px] font-semibold leading-tight text-ink-2">{personal(c.name)}</span>
                          <Portrait c={c} round className={cx("h-9 w-9", fit ? "ring-2 ring-gold" : "ring-1 ring-ink-2/30")} />
                        </span>
                      ) : (
                        <span className="shrink-0 text-[13px] font-bold text-vermilion">Appoint ›</span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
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
  return (
    <Sheet
      open={Boolean(office)}
      onClose={onClose}
      title={def?.name ?? ""}
      subtitle={def?.perk}
      leading={def ? <ArtSeal category="seals" id={def.id} glyph={def.seal} tone="gold" size={34} /> : undefined}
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
                Dismiss · Trust {THRONE_RULES.dismissTrust}
              </Button>
            </div>
          )}
          {list.length === 0 ? (
            <p className="text-[12.5px] text-ink-3">Nobody at Cloudpeak yet</p>
          ) : (
            <ul className="divide-y divide-[color:var(--hairline)]">
              {list.map(({ c, fit, block, holds }) => {
                const can = !block && !holds;
                const bond = c.gender === "male" ? "Brotherhood" : "Affection";
                return (
                  <li key={c.id}>
                    <button
                      type="button"
                      disabled={!can}
                      onClick={() => onAppoint(office, c.id)}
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
              })}
            </ul>
          )}
        </div>
      )}
    </Sheet>
  );
};
