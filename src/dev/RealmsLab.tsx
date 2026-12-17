// Dev-only test bed for the realm maiden windows: /realms-lab.html?v=maiden|campaign|hall (reads the save in localStorage).
import React from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/spectral/400.css";
import "@fontsource/spectral/700.css";
import "../index.css";
import { normalizeState, REALM_TARGETS } from "../data/gameData";
import { MaidenProse, MaidenWindow } from "../components/companions/MaidenScene";
import { maidenLook } from "../components/companions/maidenLook";
import { CampaignScene } from "../components/world/CampaignScene";
import { RealmHall } from "../components/world/RealmHall";
import { artFor } from "../data/artRegistry";
import { Button } from "../components/ui";
import type { GameState } from "../types/game";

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

const Lab: React.FC = () => {
  const look = maidenLook(target.linkedCompanionId)!;
  if (v === "maiden")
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
        <MaidenProse text={LONG} />
      </MaidenWindow>
    );
  if (v === "campaign")
    return (
      <CampaignScene
        game={game}
        campaign={{ realmId, stageIndex: Number(params.get("stage") ?? 0), preparedScore: 2, unpreparedPenalty: false, heroHpPct: 100, heroAtkBuffPct: 0, bossWeakenPct: 0, bonusStones: 0, stageLog: ["x"] }}
        target={target}
        playerPower={99}
        onResolveChoice={() => {}}
        onLaunchBossDuel={() => {}}
        onAbandonCampaign={() => {}}
        onClose={() => {}}
      />
    );
  return <RealmHall game={game} realmId={realmId} now={Date.now()} actions={noop} onTalk={() => {}} onClose={() => {}} />;
};
createRoot(document.getElementById("root")!).render(<Lab />);
