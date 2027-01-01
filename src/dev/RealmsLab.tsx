// Dev-only test bed for the realm maiden windows: /realms-lab.html?v=maiden|campaign|hall[&journey]|table (reads the save in localStorage).
import React from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/spectral/400.css";
import "@fontsource/spectral/700.css";
import "../index.css";
import { normalizeState, REALM_TARGETS } from "../data/gameData";
import { MaidenProse, MaidenWindow } from "../components/companions/MaidenScene";
import { maidenLook } from "../components/companions/maidenLook";
import { CampaignScene } from "../components/world/CampaignScene";
import { BookLibrary } from "../components/companions/BookLibrary";
import { Chronicle } from "../components/story/Chronicle";
import { ChapterCard } from "../components/story/ChapterCard";
import { MAIN_STORY_CHAPTERS } from "../data/storyQuests";
import { journeyLine } from "../data/realmJourneys";
import { TableScene } from "../components/table/TableScene";
import { RealmHall } from "../components/world/RealmHall";
import { artFor } from "../data/artRegistry";
import { Button } from "../components/ui";
import type { GameState } from "../types/game";
import { GlossaryContext } from "../components/ui/LoreText";
import { LoreSheet } from "../components/shell/LoreSheet";
import { ItemInfoSheet } from "../components/character/ItemInfoSheet";
import { buildGlossary } from "../game/glossary";

const params = new URLSearchParams(location.search);
const v = params.get("v") ?? "maiden";
const realmId = params.get("realm") ?? "azure_mist_valley";
const raw = localStorage.getItem("fated_dao_save_v2");
const game = normalizeState(raw ? JSON.parse(raw) : {}) as GameState;
const target = REALM_TARGETS.find((r) => r.id === realmId)!;
const her = game.companions.find((c) => c.id === target.linkedCompanionId);
const noop = new Proxy({}, { get: () => () => {} }) as never;
const LONG = Array.from({ length: 5 }, (_, i) =>
  `Paragraph ${i + 1}. The mist over the valley parts as she steps onto the terrace, robes trailing over wet stone. *She does not look at you at first.* “You came back,” she says at last, and the words hold a hundred years of waiting folded small. The cranes rise from the lake below, and somewhere a bell answers.`
).join("\n\n");

const glossary = buildGlossary(game);
// v=lore: a passage naming one entry of each kind the glossary knows.
const LORE = (() => {
  const byKind = new Map<string, string[]>();
  for (const e of glossary.entries.values()) byKind.set(e.kind, [...(byKind.get(e.kind) ?? []), e.name]);
  const pick = (k: string, i = 0) => byKind.get(k)?.[i] ?? k;
  return [
    `You ride out from ${pick("city")} at dawn with ${pick("companion")} at your side, the road bending toward ${pick("region")}. *Somewhere beyond ${pick("realm")}, ${pick("foe")} is watching.*`,
    `“${pick("faction")} will not forgive this,” she says, and presses a ${pick("item")} into your palm. You think of ${pick("person")} and of ${pick("lore")}, and say nothing.`,
  ].join("\n\n");
})();

const Books: React.FC = () => {
  const [chronicle, setChronicle] = React.useState(false);
  return (
    <div className="min-h-screen bg-paper p-4">
      <BookLibrary game={game} onOpenChronicle={() => setChronicle(true)} />
      <Chronicle open={chronicle} onClose={() => setChronicle(false)} game={game} onOpenCurrent={() => {}} />
    </div>
  );
};

const Table: React.FC<{ id: string }> = ({ id }) => {
  const [state, setState] = React.useState<GameState>(() => ({
    ...game,
    tables: { ...game.tables, [id]: { won: 3, lost: 0, drawn: 0, ...game.tables?.[id], sat: Number(params.get("sat") ?? 0), wear: params.get("wear") ?? undefined, askedAt: Date.now() } },
  }));
  return <TableScene game={state} companion={state.companions.find((c) => c.id === id)!} act={(fn) => setState(fn)} onClose={() => {}} />;
};

const Lab: React.FC = () => {
  const look = maidenLook(target.linkedCompanionId)!;
  if (v === "maiden" || v === "lore")
    return (
      <MaidenWindow
        look={look}
        momentKey="m1"
        art={artFor("milestones", "yunxi_m1") ?? artFor("domains", realmId)}
        plate="wide"
        title="The Tea Ceremony Correction"
        eyebrow="Bond scene · I"
        portrait={her?.portraitUrl}
        portraitAlt="her"
        onClose={() => {}}
        footer={<Button variant="primary" block>Continue</Button>}
      >
        <MaidenProse text={v === "lore" ? LORE : LONG} />
      </MaidenWindow>
    );
  if (v === "buttons")
    return (
      <div className="space-y-6 p-8">
        <Button variant="gold" block fx="ascend">Attempt the breakthrough</Button>
        <Button variant="gold" block fx="shimmer">Claim reward</Button>
        <Button variant="primary" block fx="ascend">Swear the oath</Button>
      </div>
    );
  // v=table[&sat=n][&wear=<outfit>]: her game table, as the nth time you sit down, or in an outfit chosen for her (the moon button for the night).
  if (v === "table") return <Table id={target.linkedCompanionId} />;
  // v=books: the Archive's shelves; v=chronicle and v=chapter[&n]: the Chronicle as it opens, a chapter's card.
  if (v === "books") return <Books />;
  if (v === "chapter") return <ChapterCard chapter={MAIN_STORY_CHAPTERS[Number(params.get("n") ?? 3)]} onDone={() => {}} />;
  if (v === "campaign")
    return (
      <CampaignScene
        game={game}
        campaign={{ realmId, stageIndex: Number(params.get("stage") ?? 0), preparedScore: 2, unpreparedPenalty: false, heroHpPct: 100, heroAtkBuffPct: 0, bossWeakenPct: 0, bonusStones: 0, stageLog: params.has("fresh") ? [] : ["x"] }}
        target={target}
        playerPower={99}
        onResolveChoice={() => {}}
        onLaunchBossDuel={() => {}}
        onAbandonCampaign={() => {}}
        onClose={() => {}}
      />
    );
  return <RealmHall game={game} realmId={realmId} now={Date.now()} journey={params.has("journey") ? journeyLine(realmId) : undefined} actions={noop} onTalk={() => {}} onClose={() => {}} />;
};
createRoot(document.getElementById("root")!).render(
  <GlossaryContext.Provider value={glossary}>
    <Lab />
    <ItemInfoSheet game={game} />
    <LoreSheet />
  </GlossaryContext.Provider>,
);
