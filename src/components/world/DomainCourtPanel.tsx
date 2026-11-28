// "Her Court": what you do when you travel to a domain maiden's realm. Hold court for tribute
// and news, judge a petition beside her, swear a pact, wed her and rule her domain.

import React, { useState } from "react";
import { formatNum } from "../../utils/formatNum";
import { sceneText } from "../ui/SceneText";
import type { GameState, PillKey, ResourceKey } from "../../types/game";
import type { DomainStage } from "../../types/companionStory";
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
import { Button, EmptyState, Panel, ScrollHeader, Seal, cx } from "../ui";
import { Collapse, ReqChip } from "../companions/shared";
import { formatDuration } from "../../data/timedActions";
import { WeddingPages, type WeddingPage } from "../companions/WeddingPages";
import { DreamPanel } from "../companions/DreamPanel";
import { courtReactions } from "../../game/household";
import { personalize } from "../../game/playerName";
import { quoteLine } from "../../hooks/useDomainActions";

export interface DomainActions {
  handleHoldCourt: (realmId: string) => void;
  handleResolveDomainPetition: (realmId: string, optionIndex: number) => void;
  handleSwearPact: (realmId: string) => void;
  handleWedDomain: (realmId: string, residence: "domain" | "sect") => void;
  handleSetDomainResidence: (realmId: string, residence: "domain" | "sect") => void;
  handleDismissCourtScene: (realmId: string) => void;
  handleTellDream: (companionId: string) => void;
  handleAdvanceDream: (companionId: string) => void;
}

const STAGE_GLYPH: Record<DomainStage, string> = { aligned: "盟", sworn: "誓", pact: "契", wed: "囍" };

/** Renders *actions* in italics. */
const Prose: React.FC<{ text: string }> = ({ text }) => (
  <div className="space-y-2">
    {text.split(/\n\n+/).map((para, i) => (
      <p key={i} className="text-[13px] leading-relaxed text-ink-2">
        {sceneText(para, "text-ink-3")}
      </p>
    ))}
  </div>
);

export const DomainCourtPanel: React.FC<{
  game: GameState;
  realmId: string;
  now: number;
  actions: DomainActions;
  onTalk: (companionId: string) => void;
}> = ({ game, realmId, now, actions, onTalk }) => {
  const [pages, setPages] = useState<WeddingPage[] | null>(null);
  const court = getDomainCourt(realmId);
  const stage = domainStage(game, realmId);
  if (!court) return null;
  const her = game.companions.find((c) => c.id === court.companionId);
  if (!her) return null;
  if (!stage) {
    return (
      <Panel>
        <EmptyState glyph="閉" title="The court is closed to you" body={`Ally with or subdue ${court.courtName} before ${her.name} will receive you.`} />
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
    const chips = [
      ...(bondScenes ? [{ label: `Bond scene ${bondScenes}`, met: (her.completedMilestones?.length ?? 0) >= bondScenes }] : []),
      { label: `Affection ${r.affection}`, met: her.affection >= r.affection },
      { label: `Trust ${r.trust}`, met: her.trust >= r.trust },
      { label: `${formatNum(r.stones)} Stones`, met: game.stones >= r.stones },
      ...Object.entries(r.resources ?? {}).map(([k, n]) => ({
        label: `${n} ${resName(k)}`,
        met: (game.resources[k as ResourceKey] ?? 0) >= (n ?? 0),
      })),
      ...Object.entries(r.pills ?? {}).map(([k, n]) => ({
        label: `${n} ${pillName(k)}`,
        met: (game.pills[k as PillKey] ?? 0) >= (n ?? 0),
      })),
    ];
    return { chips, ok: chips.every((c) => c.met) };
  };

  return (
    <div className="space-y-4">
      {/* Where things stand */}
      <Panel>
        <ScrollHeader title={court.courtName} meta={DOMAIN_STAGE_LABEL[stage]} />
        <p className="text-[12.5px] leading-relaxed text-ink-2">{court.courtDesc}</p>
        <ol className="mt-3 grid grid-cols-4 gap-1.5" aria-label="Your bond with this domain">
          {DOMAIN_STAGE_ORDER.map((s, i) => (
            <li key={s} className="flex flex-col items-center gap-1 text-center">
              <Seal glyph={STAGE_GLYPH[s]} tone={i <= stageIdx ? (s === "wed" ? "vermilion" : "jade") : "muted"} size={30} />
              <span className={cx("text-[10.5px] font-semibold leading-tight", i <= stageIdx ? "text-ink" : "text-ink-3")}>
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
      </Panel>

      {/* Last scene */}
      {p.lastScene && (
        <Panel animate>
          <ScrollHeader title={p.lastScene.title} />
          <Prose text={p.lastScene.text} />
          <Button variant="quiet" size="sm" className="mt-2 text-ink-3" onClick={() => actions.handleDismissCourtScene(realmId)}>
            Close
          </Button>
        </Panel>
      )}

      {/* Petition before the court */}
      {petition && (
        <Panel animate>
          <ScrollHeader title={petition.title} meta="Petition" />
          <Prose text={petition.text} />
          <div className="mt-3 space-y-2">
            {petition.options.map((opt, i) =>
              petitionOptionVisible(opt, her, game) ? (
                <Button key={i} variant={opt.req ? "gold" : "ghost"} block size="sm" className="!h-auto !min-h-[40px] whitespace-normal py-2 text-left" onClick={() => actions.handleResolveDomainPetition(realmId, i)}>
                  {opt.req ? "✦ " : ""}
                  {opt.label}
                </Button>
              ) : null
            )}
          </div>
        </Panel>
      )}

      {/* Hold court */}
      <Panel>
        <ScrollHeader title="Hold court" meta={p.visits > 0 ? `${p.visits} visits` : "First visit"} />
        {!atCourt && p.wed ? (
          <p className="text-[12.5px] leading-relaxed text-ink-2">
            {her.name} lives with you at Cloudpeak; her stewards keep the court and send tribute on.
          </p>
        ) : (
          <p className="text-[12.5px] leading-relaxed text-ink-2">
            Sit beside {short} on the dais: receive tribute (about +{tribute.stones} Stones now), hear the realm&apos;s news, and judge what her people bring before you.
          </p>
        )}
        <div className="mt-3 flex gap-2">
          <Button fx={readyIn === 0 && !petition ? "shimmer" : undefined} variant="jade" size="sm" className="flex-1" disabled={readyIn > 0 || Boolean(petition)} onClick={() => actions.handleHoldCourt(realmId)}>
            {petition ? "Judge the petition first" : readyIn > 0 ? `Court again in ${formatDuration(readyIn)}` : "Hold court"}
          </Button>
          <Button variant="ghost" size="sm" onClick={() => onTalk(her.id)}>
            Talk to {short}
          </Button>
        </div>
      </Panel>

      {/* Next step: questline → pact → wedding */}
      {stage === "aligned" && (
        <Panel>
          <ScrollHeader title="Win her trust" />
          <p className="text-[12.5px] leading-relaxed text-ink-2">
            {maidenQuestDone(game, her.id)
              ? `${short} is ready to swear herself to you.`
              : `Finish ${short}'s maiden questline (her page › Story) and she will swear herself to you. Then a pact, and one day a wedding.`}
          </p>
        </Panel>
      )}

      {stage === "sworn" &&
        (() => {
          const { chips, ok } = reqChips(court.pact.req);
          return (
            <Panel>
              <ScrollHeader title={court.pact.name} meta="Pact" />
              <p className="text-[12.5px] leading-relaxed text-ink-2">{court.pact.desc}</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {chips.map((c) => (
                  <ReqChip key={c.label} label={c.label} met={c.met} />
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
          const { chips, ok } = reqChips(court.wedding.req, WEDDING_BOND_SCENES);
          return (
            <Panel>
              <ScrollHeader title={court.wedding.name} meta="Wedding" />
              <p className="text-[12.5px] leading-relaxed text-ink-2">{court.wedding.desc}</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {chips.map((c) => (
                  <ReqChip key={c.label} label={c.label} met={c.met} />
                ))}
              </div>
              <p className="mt-2 text-[11.5px] text-ink-3">After the vows, choose where she lives. You can change it whenever you visit.</p>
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
        <Panel>
          <ScrollHeader title="Where she lives" />
          <p className="text-[12.5px] leading-relaxed text-ink-2">
            {atCourt
              ? `${short} rules ${court.courtName} in your name. You can take her home to Cloudpeak (she joins your sect and party).`
              : `${short} lives at Cloudpeak with you. You can send her back to rule her court in person.`}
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

      {/* Her dream (game/dreams.ts): two of a sovereign's chapters need you here, at her court. */}
      {her.recruited && <DreamPanel game={game} c={her} now={now} onTell={actions.handleTellDream} onAdvance={actions.handleAdvanceDream} atCourt />}

      {/* Chronicle */}
      {p.newsRead.length > 0 && (
        <Panel>
          <Collapse title={`Chronicle of the realm · ${p.newsRead.length}/${court.news.length}`}>
            <ul className="space-y-2.5">
              {court.news
                .filter((n) => p.newsRead.includes(n.id))
                .map((n) => (
                  <li key={n.id}>
                    <div className="text-[12.5px] font-bold text-ink">{n.title}</div>
                    <p className="text-[12px] leading-relaxed text-ink-2">{n.text}</p>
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
