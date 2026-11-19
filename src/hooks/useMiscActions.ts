// Misc actions moved out of App.tsx unchanged. Each handler only needs the game state.

import { normalizeState } from "../data/gameData";
import { ProtagonistPoseId } from "../types/game";
import { sound } from "../utils/sound";
import { TRAINING_DRILLS, canPay, payCost } from "../data/sectBuildings";
import { JobStation, createJob, focusJob, getJob, stationDurationMs, rechainStation } from "../data/timedActions";
import type { GameState } from "../types/game";
import type { Dispatch, SetStateAction } from "react";
import { appendLog } from "../game/engine";

export function useMiscActions(
  game: GameState,
  setGame: Dispatch<SetStateAction<GameState>>
) {
  void game;
  const handleFocusJob = (station: JobStation, success: boolean) => {
    if (!success) return;
    sound.harvest();
    setGame((prev) => {
      const job = getJob(prev, station);
      if (!job || job.focused) return prev;
      return {
        ...prev,
        jobs: rechainStation(
          (prev.jobs ?? []).map((j) => (j.id === job.id ? focusJob(j) : j)),
          station
        ),
      };
    });
  };

  const handleStartDrill = (drillId: string, companionId: string) => {
    const def = TRAINING_DRILLS.find((d) => d.id === drillId);
    if (!def) return;
    setGame((prev) => {
      if (getJob(prev, "training")) return prev;
      const lvl = prev.buildings.martial_arena ?? 0;
      const comp = prev.companions.find((c) => c.id === companionId);
      if (!comp || !comp.recruited || comp.staysInDomain) return prev;
      if (lvl < def.minLevel || !canPay(prev, def.cost)) return prev;
      sound.meditate();
      const job = createJob(
        "training",
        def.id,
        `${def.name}: ${comp.name}`,
        stationDurationMs(def.durationSec, lvl),
        Date.now(),
        comp.id
      );
      return {
        ...payCost(prev, def.cost),
        jobs: [...(prev.jobs ?? []), job],
        log: appendLog(prev.log, prev.day, `${comp.name} began ${def.name} at the Training Grounds.`),
      };
    });
  };

  const handleToggleAiFreshProse = () => {
    setGame((prev) => ({ ...prev, aiFreshProse: !prev.aiFreshProse }));
  };

  const handleToggleGatheringAiProse = () => {
    setGame((prev) => ({ ...prev, gatheringAiProse: !(prev.gatheringAiProse ?? true) }));
  };

  const handleImportSave = (rawJson: string): { ok: boolean; error?: string } => {
    try {
      const parsed = JSON.parse(rawJson);
      if (!parsed || typeof parsed !== "object") {
        return { ok: false, error: "Invalid JSON save object." };
      }
      setGame(normalizeState(parsed));
      return { ok: true };
    } catch {
      return { ok: false, error: "Could not parse backup text. Verify the full JSON string." };
    }
  };

  const handleSelectPose = (poseId: ProtagonistPoseId) => {
    sound.harvest();
    setGame((prev) => ({
      ...prev,
      protagonist: {
        ...prev.protagonist,
        poseId,
      },
    }));
  };

  return {
    handleFocusJob,
    handleStartDrill,
    handleToggleAiFreshProse,
    handleToggleGatheringAiProse,
    handleImportSave,
    handleSelectPose,
  };
}
