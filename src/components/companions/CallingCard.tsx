// Someone comes to you (game/callings.ts): to take you to a craft you have let lie, to walk the Spirit Walk with you,
// with the court's notes you left unread, or with a word on your record. A small centred card with a painted header
// (MomentHero): the place it is about, their cut-out stepping in, motes in the colour of the moment.
import React, { useEffect } from "react";
import { haptic } from "../../utils/haptics";
import type { GameState } from "../../types/game";
import { ParchmentDialog } from "../cultivate/ParchmentDialog";
import { Button, Seal } from "../ui";
import type { SealTone } from "../ui";
import { sceneText } from "../ui/SceneText";
import { personalize } from "../../game/playerName";
import { CALLING_TUNING, CRAFT_HALL, type PendingCalling } from "../../game/callings";
import { SKILL_DEFS } from "../../data/skills/skillDefs";
import { ZONES } from "../../data/martial/zones";
import { artFor } from "../../data/artRegistry";
import { getBuildingStageArt } from "../../data/buildingIllustrations";
import { mateWorkPoses } from "../../data/workPoses";
import { currentSeason } from "../../game/seasons";
import { MomentHero, motesForCraft, type MoteKind } from "./MomentHero";

const RECORD_LABEL: Record<string, string> = {
  kills: "Creatures fallen",
  gathered: "Things gathered",
  made: "Things made",
};

function hallArt(game: GameState, hall?: string): string | undefined {
  // A hall still in ruins: the region or season stands in.
  if (!hall || !(game.buildings?.[hall] ?? 0)) return undefined;
  return getBuildingStageArt(hall, game.buildings?.[hall] ?? 0).imageUrl;
}

/** The painting, figure, motes, seal and subtitle of a calling. */
function look(game: GameState, call: PendingCalling) {
  const id = call.companionId;
  const figure = artFor("figures/companions", id, "mid");
  const season = artFor("seasons", currentSeason(), "mid");
  const lastGround = [...ZONES].reverse().find((z) => game.martial?.bossesDefeated?.includes(z.id)) ?? ZONES[0];
  let painting: string | undefined;
  let fig: string | undefined = figure;
  let motes: MoteKind = "gold";
  let glyph = "訪";
  let tone: SealTone = "gold";
  let sub = "";
  let rays = false;
  let tall = false;
  switch (call.kind) {
    case "work": {
      painting = hallArt(game, call.skill && CRAFT_HALL[call.skill]);
      fig = mateWorkPoses(id, call.skill)?.[0] ?? figure;
      motes = motesForCraft(call.skill);
      glyph = "工";
      tone = "jade";
      sub = call.skill ? SKILL_DEFS[call.skill].name : "";
      break;
    }
    case "walk": {
      const together = artFor("together", id, "mid");
      painting = together ?? artFor("zones", lastGround.id, "mid") ?? season;
      if (together) {
        fig = undefined; // the painting already holds you both
        tall = true; // painted upright (4:5)
      }
      motes = "petals";
      glyph = "行";
      tone = "jade";
      sub = "The Spirit Walk";
      break;
    }
    case "notes": {
      painting = season;
      motes = "ink";
      glyph = "書";
      tone = "ink";
      sub = "The court’s notes";
      break;
    }
    case "notice": {
      rays = true;
      glyph = "讚";
      tone = "vermilion";
      if (call.record === "ground" && call.zi !== undefined) {
        painting = artFor("zones", ZONES[call.zi].id, "mid");
        sub = ZONES[call.zi].name;
      } else if (call.record === "level" && call.skill) {
        painting = hallArt(game, CRAFT_HALL[call.skill]) ?? artFor("zones", lastGround.id, "mid");
        motes = motesForCraft(call.skill) === "leaves" ? "gold" : motesForCraft(call.skill);
        sub = SKILL_DEFS[call.skill].name;
      } else if (call.record === "kills") {
        painting = artFor("zones", lastGround.id, "mid");
        sub = RECORD_LABEL.kills;
      } else {
        painting = hallArt(game, call.record === "made" ? "alchemy_hall" : "spirit_vein");
        sub = RECORD_LABEL[call.record ?? ""] ?? "";
      }
      break;
    }
  }
  return { painting: painting ?? season, figure: fig, motes, glyph, tone, sub, rays, tall };
}

export const CallingCard: React.FC<{
  game: GameState;
  /** The calling to show (null: shut). */
  call: PendingCalling | null;
  onLater: () => void;
  onAnswer: () => void;
}> = ({ game, call, onLater, onAnswer }) => {
  const c = call ? game.companions.find((x) => x.id === call.companionId) : undefined;
  const v = call && c ? look(game, call) : null;
  const him = c?.gender === "male";
  const go =
    call?.kind === "work"
      ? him ? "Go with him" : "Go with her"
      : call?.kind === "walk"
      ? "Walk together"
      : call?.kind === "notes"
      ? "Read them"
      : him ? "Thank him" : "Thank her";
  // A knock at the door when someone comes (once per calling).
  const knockKey = call && c ? `${call.companionId}:${call.kind}` : "";
  useEffect(() => {
    if (knockKey) haptic.knock();
  }, [knockKey]);
  const boost = Math.round(CALLING_TUNING.workBoost * 100);
  const hours = Math.round(CALLING_TUNING.workBoostMs / 3_600_000);
  return (
    <ParchmentDialog
      open={Boolean(call && c)}
      onClose={onLater}
      placement="center"
      width="md"
      closeLabel="Later"
      title={c?.name ?? ""}
      subtitle={v?.sub}
      leading={v ? <Seal glyph={v.glyph} tone={v.tone} size={36} stamp="moment" /> : undefined}
      hero={v ? <MomentHero painting={v.painting} figure={v.figure} motes={v.motes} rays={v.rays} tall={v.tall} /> : undefined}
      footer={
        <div className="grid grid-cols-2 gap-2">
          <Button variant="ghost" onClick={onLater}>
            Later
          </Button>
          <Button variant="gold" fx="shimmer" onClick={onAnswer}>
            {go}
          </Button>
        </div>
      }
    >
      {call && c && (
        <div className="space-y-3 py-1">
          <p className="mh-quote whitespace-pre-wrap">{sceneText(personalize(call.text))}</p>
          {(call.kind === "work" || call.kind === "notice" || call.kind === "walk") && (
            <div className="mh-chip-row flex flex-wrap gap-1.5 text-[11.5px] font-semibold">
              {call.kind === "work" && (
                <>
                  <span className="rounded-full bg-jade/12 px-2.5 py-1 text-jade">
                    +{boost}% XP · {hours}h
                  </span>
                  <span className="rounded-full bg-paper-3 px-2.5 py-1 text-ink-2">Beside you</span>
                </>
              )}
              {call.kind === "walk" && <span className="rounded-full bg-jade/12 px-2.5 py-1 text-jade">Walks with you</span>}
              {call.kind === "notice" && (
                <span className="rounded-full bg-vermilion/10 px-2.5 py-1 text-vermilion">
                  {him ? "+1 Brotherhood" : "+1♥"} · +1 Trust
                </span>
              )}
            </div>
          )}
        </div>
      )}
    </ParchmentDialog>
  );
};
