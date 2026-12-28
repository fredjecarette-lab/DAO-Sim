// Misc actions moved out of App.tsx unchanged. Each handler only needs the game state.

import { normalizeState } from "../data/gameData";
import { ProtagonistPoseId } from "../types/game";
import { sound } from "../utils/sound";
import { JobStation, focusJob, getJob, rechainStation } from "../data/timedActions";
import { startTraining, stopTraining } from "../game/training";
import type { GameState } from "../types/game";
import type { Dispatch, SetStateAction } from "react";

export function useMiscActions(
  game: GameState,
  setGame: Dispatch<SetStateAction<GameState>>
) {
  void game;
  const handleFocusJob = (station: JobStation, success: boolean, jobId?: string) => {
    if (!success) return;
    sound.harvest();
    setGame((prev) => {
      const job = jobId ? (prev.jobs ?? []).find((j) => j.id === jobId) : getJob(prev, station);
      if (!job || job.focused) return prev;
      const jobs = (prev.jobs ?? []).map((j) => (j.id === job.id ? focusJob(j) : j));
      // The crews of builders work side by side; a station's orders follow one another.
      return { ...prev, jobs: station === "build" ? jobs : rechainStation(jobs, station) };
    });
  };

  const handleStartDrill = (drillId: string, who: string, rounds = 1) => {
    setGame((prev) => {
      const next = startTraining(prev, drillId, who, rounds);
      if (next !== prev) sound.meditate();
      return next;
    });
  };
  const handleStopDrill = (jobId: string) => setGame((prev) => stopTraining(prev, jobId));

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
    handleStopDrill,
    handleToggleAiFreshProse,
    handleToggleGatheringAiProse,
    handleImportSave,
    handleSelectPose,
  };
}
