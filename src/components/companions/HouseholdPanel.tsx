// The Sovereign's household (game/household.ts): the Principal Consort and her consorts, the wedding storyline
// (proposal → preparations → the court's reactions → your vow → the ceremony, the night, the morning), the
// consort rite with the Principal's blessing or objection, and a daily moment from the household.
import React, { useState } from "react";
import { formatNum } from "../../utils/formatNum";
import type { Companion, GameState } from "../../types/game";
import { Button, Panel, ScrollHeader, cx } from "../ui";
import { sceneText } from "../ui/SceneText";
import { Portrait, ReqChip } from "./shared";
import { WeddingFrame, WeddingPages, WeddingProse as Prose } from "./WeddingPages";
import type { WeddingStage } from "./weddingArt";
import { WEDDING_LINES } from "../../data/household";
import { personalize } from "../../game/playerName";
import {
  HOUSEHOLD_TUNING,
  SOVEREIGN_VOWS,
  CONSORT_RITE,
  consortReaction,
  courtReactions,
  domainBrides,
  eligibleBrides,
  getHousehold,
  householdMoment,
  momentSeenToday,
  prepCost,
} from "../../game/household";

type Scene =
  | { kind: "proposal"; c: Companion }
  | { kind: "court"; c: Companion }
  | { kind: "vow"; c: Companion }
  | { kind: "ceremony"; c: Companion; vow: number }
  | { kind: "consort"; c: Companion }
  | { kind: "rite"; c: Companion; reaction: "bless" | "grudging" | "object" }
  | { kind: "moment"; text: string; c: Companion };

const fill = (s: string, vars: Record<string, string>) => personalize(Object.entries(vars).reduce((t, [k, v]) => t.split(`{${k}}`).join(v), s));

/**
 * One line about the household for the folded Inner Court row: who presides, and whether something waits
 * (a wedding day come, today's moment unseen). Null while there is no household to speak of.
 */
export function householdSummary(game: GameState): { text: string; waiting: boolean } | null {
  const h = getHousehold(game);
  const principal = game.companions.find((c) => c.id === h.principalId);
  const eligible = eligibleBrides(game);
  if (!principal && !h.wedding && eligible.length === 0 && domainBrides(game).length === 0) return null;
  const weddingDay = h.wedding?.step === "prepared" && (h.wedding.readyAt ?? 0) <= Date.now();
  const momentWaiting = Boolean(householdMoment(game)) && !momentSeenToday(game);
  const text = principal
    ? `${principal.name} presides`
    : h.wedding
    ? weddingDay
      ? "The wedding day has come"
      : "A wedding is coming"
    : eligible.length > 0
    ? `${eligible.length} may be asked to wed`
    : "";
  return text ? { text, waiting: weddingDay || momentWaiting } : null;
}

export const HouseholdPanel: React.FC<{
  game: GameState;
  onPropose: (id: string) => void;
  onPrepare: () => void;
  onHoldWedding: (vowIndex: number) => void;
  onTakeConsort: (id: string) => void;
  onSeeMoment: () => void;
  /** Drawn as a section inside the Inner Court panel (the roster shows one household block, not two). */
  embedded?: boolean;
}> = ({ game, onPropose, onPrepare, onHoldWedding, onTakeConsort, onSeeMoment, embedded }) => {
  const [scene, setScene] = useState<Scene | null>(null);
  const h = getHousehold(game);
  const byId = (id?: string) => game.companions.find((c) => c.id === id);
  const principal = byId(h.principalId);
  const consorts = h.consorts.map((id) => byId(id)).filter(Boolean) as Companion[];
  const realmBrides = domainBrides(game);
  const eligible = eligibleBrides(game);
  const bride = byId(h.wedding?.brideId);
  const cost = prepCost(game);
  const ready = h.wedding?.step === "prepared" && (h.wedding.readyAt ?? 0) <= Date.now();
  const moment = householdMoment(game);
  const close = () => setScene(null);

  // Nothing to show until someone has reached her fifth bond scene.
  if (!principal && !h.wedding && eligible.length === 0 && realmBrides.length === 0) return null;

  const row = (c: Companion, label: string) => (
    <li key={c.id} className="flex items-center gap-2.5 py-1.5">
      <Portrait c={c} className="h-10 w-10" round />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[13.5px] font-bold text-ink">{c.name}</span>
        <span className="block text-[11px] text-ink-3">{label}</span>
      </span>
    </li>
  );

  const title = "The Sovereign’s household";
  const meta = principal ? `${1 + consorts.length + realmBrides.length} wed` : undefined;
  // Before anyone is wed and while someone can be asked, the chips below say it all: the long explanation
  // folds into one line (the roster read as two stacked panels; playtest).
  const askable = !principal && !bride && eligible.length > 0;
  // A plain function, not a component: a component made during render would remount the open wedding scene.
  const wrap = (children: React.ReactNode) =>
    embedded ? <div className="mt-3 border-t border-[color:var(--hairline)] pt-3">{children}</div> : <Panel animate>{children}</Panel>;

  return wrap(
    <>
      {embedded ? (
        <div className="mb-2 flex items-baseline gap-2">
          <h4 className="min-w-0 font-heading text-[15px] font-bold leading-snug text-ink">{title}</h4>
          {meta && <span className="shrink-0 text-[11px] font-medium tabular-nums text-ink-3">{meta}</span>}
        </div>
      ) : (
        <ScrollHeader title={title} meta={meta} />
      )}

      {principal ? (
        <>
          <ul className="divide-y divide-[color:var(--hairline)]">
          {row(principal, `Principal Consort · +${Math.round(HOUSEHOLD_TUNING.principalQi * 100)}% Qi, +${HOUSEHOLD_TUNING.principalPower} Power`)}
          {consorts.map((c) => row(c, `Imperial Concubine · +${Math.round(HOUSEHOLD_TUNING.consortQi * 100)}% Qi`))}
          {realmBrides.map((c) => row(c, "Wed in her own realm"))}
          </ul>
          <p className="mt-2 text-[11px] font-semibold uppercase tracking-wide text-ink-3">Relive a wedding</p>
          <div className="mt-1 flex flex-wrap gap-1.5">
            <Button
              variant="quiet"
              size="sm"
              onClick={() => setScene({ kind: "ceremony", c: principal, vow: Math.max(0, SOVEREIGN_VOWS.findIndex((v) => game.storyFlags.includes(`household_vow_${v.path}`))) })}
            >
              {principal.name}
            </Button>
            {consorts.map((c) => (
              <Button key={c.id} variant="quiet" size="sm" onClick={() => setScene({ kind: "rite", c, reaction: h.rites?.[c.id] ?? "bless" })}>
                {c.name}
              </Button>
            ))}
          </div>
        </>
      ) : bride ? (
        <div className="rounded-md bg-paper-4 p-3">
          <div className="text-[11px] font-bold uppercase tracking-[0.1em] text-vermilion">A wedding is coming</div>
          <div className="mt-0.5 font-heading text-[15px] font-bold text-ink">{bride.name}</div>
          {h.wedding?.step === "proposed" ? (
            <>
              <p className="mt-1 text-[12.5px] text-ink-2">Prepare the wedding: red silk, lotus for the altar, incense for the hall.</p>
              <div className="mt-2 flex flex-wrap gap-1">
                <ReqChip label={`${formatNum(cost.stones)} Stones`} met={game.stones >= cost.stones} />
                <ReqChip label={`${cost.lotus} Jade Lotus`} met={(game.herbs.lotus ?? 0) >= cost.lotus} />
                <ReqChip label={`${cost.incense} Lotus Incense`} met={(game.pills.lotusIncense ?? 0) >= cost.incense} />
              </div>
              <Button
                variant="gold"
                block
                className="mt-2.5"
                disabled={game.stones < cost.stones || (game.herbs.lotus ?? 0) < cost.lotus || (game.pills.lotusIncense ?? 0) < cost.incense}
                onClick={onPrepare}
              >
                Prepare the wedding
              </Button>
            </>
          ) : ready ? (
            <Button variant="gold" fx="shimmer" block className="mt-2.5" onClick={() => setScene({ kind: "court", c: bride })}>
              The day has come
            </Button>
          ) : (
            <p className="mt-1 text-[12.5px] text-ink-2">
              Cloudpeak is making ready: red silk on every gate. The day comes in about{" "}
              {Math.max(1, Math.ceil(((h.wedding?.readyAt ?? 0) - Date.now()) / 3600_000))} h.
            </p>
          )}
        </div>
      ) : askable ? null : (
        <p className="text-[12.5px] leading-relaxed text-ink-2">
          A woman who has shared all five bond scenes with you may be asked to be your <b>Principal Consort</b>: the first
          wife, who presides over your household.
        </p>
      )}

      {!h.wedding && eligible.length > 0 && (
        <div className={cx(!askable && "mt-3 border-t border-[color:var(--hairline)] pt-2.5")}>
          <div className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-gold">
            {principal ? "Take as an Imperial Concubine" : "Ask to be your Principal Consort"}
          </div>
          {askable && (
            <p className="-mt-1 mb-1.5 text-[11.5px] leading-snug text-ink-3">The first wife, who presides over your household (all five bond scenes shared).</p>
          )}
          <div className="flex flex-wrap gap-1.5">
            {eligible.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setScene({ kind: principal ? "consort" : "proposal", c })}
                className="pressable flex min-h-[40px] items-center gap-1.5 rounded-full border border-gold/50 bg-paper-4 py-1 pl-1 pr-3 text-[12.5px] font-semibold text-ink"
              >
                <Portrait c={c} className="h-8 w-8" round />
                {c.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {moment && (
        <div className="mt-3 border-t border-[color:var(--hairline)] pt-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-jade">Today in the household</span>
            {!momentSeenToday(game) && (
              <Button variant="quiet" size="sm" onClick={() => { onSeeMoment(); setScene({ kind: "moment", text: moment.text, c: moment.principal }); }}>
                Look in
              </Button>
            )}
          </div>
          {momentSeenToday(game) && <p className="mt-1 text-[12.5px] italic leading-relaxed text-ink-2">{moment.text}</p>}
        </div>
      )}

      {scene && <HouseholdScene scene={scene} game={game} principal={principal} onClose={close} onNext={setScene} onPropose={onPropose} onHoldWedding={onHoldWedding} onTakeConsort={onTakeConsort} />}
    </>
  );
};

const HouseholdScene: React.FC<{
  scene: Scene;
  game: GameState;
  principal?: Companion;
  onClose: () => void;
  onNext: (s: Scene) => void;
  onPropose: (id: string) => void;
  onHoldWedding: (vowIndex: number) => void;
  onTakeConsort: (id: string) => void;
}> = ({ scene, game, principal, onClose, onNext, onPropose, onHoldWedding, onTakeConsort }) => {
  const c = scene.c;
  const lines = WEDDING_LINES[c.id];
  let title = "";
  let body: React.ReactNode = null;
  let footer: React.ReactNode = null;

  if (scene.kind === "proposal" && lines) {
    title = `Asking ${c.name}`;
    body = <Prose text={personalize(lines.proposal)} />;
    footer = (
      <div className="flex gap-2">
        <Button variant="ghost" onClick={onClose}>Not yet</Button>
        <Button variant="gold" fx="shimmer" className="flex-1" onClick={() => { onPropose(c.id); onClose(); }}>
          Take her hand
        </Button>
      </div>
    );
  } else if (scene.kind === "court") {
    title = "Before the wedding";
    const r = courtReactions(game, c.id);
    body = (
      <div className="space-y-3">
        <p className="text-[14px] leading-relaxed text-ink">
          All Cloudpeak has turned out: red silk on every gate, lanterns on every stair. Before the bride is led in, your court finds her, one by one.
        </p>
        {r.map((x) => (
          <div key={x.id} className="rounded-md bg-paper-4 px-3 py-2">
            <p className="text-[12px] font-bold text-gold">{x.name}</p>
            <p className="text-[13.5px] leading-relaxed text-ink">{sceneText(personalize(x.text), "text-ink-3")}</p>
          </div>
        ))}
      </div>
    );
    footer = <Button variant="gold" block onClick={() => onNext({ kind: "vow", c })}>Go to the altar</Button>;
  } else if (scene.kind === "vow") {
    title = "Your vow";
    body = <p className="text-[14px] leading-relaxed text-ink">{c.name} waits beneath the red lanterns. The hall falls silent for your vow.</p>;
    footer = (
      <div className="space-y-2">
        {SOVEREIGN_VOWS.map((v, i) => (
          <Button key={v.path} variant={i === 0 ? "gold" : "ghost"} block onClick={() => { onHoldWedding(i); onNext({ kind: "ceremony", c, vow: i }); }}>
            {v.label}
          </Button>
        ))}
      </div>
    );
  } else if (scene.kind === "ceremony" && lines) {
    const yours = fill(SOVEREIGN_VOWS[scene.vow]?.vow ?? "", { bride: c.name });
    return (
      <WeddingPages
        c={c}
        onClose={onClose}
        pages={[
          { title: `The wedding of ${c.name}`, stage: "wedding", text: personalize(`${yours}\n\n${lines.vow}`) },
          { title: "The wedding night", stage: "night", text: personalize(lines.night) },
          { title: "The morning after", stage: "morning", text: personalize(lines.morning) },
        ]}
      />
    );
  } else if (scene.kind === "rite" && lines) {
    const opening = fill(CONSORT_RITE[scene.reaction], { principal: principal?.name ?? "The Principal Consort", bride: c.name });
    return (
      <WeddingPages
        c={c}
        onClose={onClose}
        pages={[
          { title: `${c.name} joins the household`, stage: "wedding", text: personalize(`${opening}\n\n${lines.vow}`) },
          { title: "The wedding night", stage: "night", text: personalize(lines.night) },
          { title: "The morning after", stage: "morning", text: personalize(lines.morning) },
        ]}
      />
    );
  } else if (scene.kind === "consort" && lines) {
    title = `${c.name} joins the household`;
    const reaction = consortReaction(game, c.id);
    const pl = principal ? WEDDING_LINES[principal.id] : undefined;
    const said = pl ? fill(pl.blessing[reaction], { consort: c.name }) : "";
    body = (
      <div className="space-y-3">
        {principal && said && (
          <div className="rounded-md bg-paper-4 px-3 py-2">
            <p className="text-[12px] font-bold text-gold">
              {principal.name} · {reaction === "bless" ? "gives her blessing" : reaction === "object" ? "objects" : "agrees, on terms"}
            </p>
            <p className="text-[13.5px] leading-relaxed text-ink">{sceneText(said, "text-ink-3")}</p>
          </div>
        )}
        <Prose text={personalize(lines.consortVow)} />
        {reaction === "object" && (
          <p className="text-[12px] text-vermilion">Taking her now costs {principal?.name}'s goodwill and stirs her jealousy.</p>
        )}
      </div>
    );
    footer = (
      <div className="flex gap-2">
        <Button variant="ghost" onClick={onClose}>Not now</Button>
        <Button variant="gold" className="flex-1" onClick={() => { onTakeConsort(c.id); onNext({ kind: "rite", c, reaction }); }}>
          {reaction === "object" ? "Take her as consort anyway" : "Take her as consort"}
        </Button>
      </div>
    );
  } else if (scene.kind === "moment") {
    title = "Today in the household";
    body = <Prose text={scene.text} />;
    footer = <Button variant="primary" block onClick={onClose}>Go on</Button>;
  }

  const stage: WeddingStage = scene.kind === "proposal" || scene.kind === "consort" ? "proposal" : scene.kind === "moment" ? "morning" : "wedding";
  return (
    <WeddingFrame c={c} stage={stage} title={title} onClose={onClose} footer={footer}>
      {body}
    </WeddingFrame>
  );
};
