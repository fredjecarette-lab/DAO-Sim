import React from "react";
import type { Companion, GameState } from "../../types/game";
import { JOINT_SCENES } from "../../data/companions";
import { hasMetCompanion } from "../../data/companions/costars";
import { jointSceneNeeds } from "../../data/companionsRoster";
import { Button, Panel, ScrollHeader, Seal, cx } from "../ui";
import { ReqChip } from "./shared";

/**
 * Her shared nights (two women and the Sovereign): each one lived, to replay; the next ones with what they
 * still wait for, or ready (the invitation then comes in the Pulse). Only nights with women you have met.
 */
export const SharedNightsPanel: React.FC<{ c: Companion; game: GameState; onReplay?: (jointId: string) => void }> = ({ c, game, onReplay }) => {
  const now = Date.now();
  const chapter = game.storyChapterIndex + 1;
  const rows = JOINT_SCENES.filter((j) => j.hostId === c.id || j.guestId === c.id)
    .map((js) => {
      const partnerId = js.hostId === c.id ? js.guestId : js.hostId;
      return { js, partner: game.companions.find((x) => x.id === partnerId) };
    })
    .filter((r): r is { js: (typeof JOINT_SCENES)[number]; partner: Companion } => Boolean(r.partner && hasMetCompanion(game, r.partner.id)));
  if (rows.length === 0) return null;
  const lived = rows.filter((r) => game.storyFlags.includes(`joint_${r.js.id}`)).length;
  // Each night's state; the locked nights with one partner show as one row ("With Xiu Yin · 2"), with only the first
  // thing they wait for (audit, Dec 2026: identical rows, each with up to six lock chips).
  const shown: { js: (typeof rows)[number]["js"]; partner: Companion; more: number; seen: boolean; ready: boolean; againAt?: number; gap?: string }[] = [];
  for (const { js, partner } of rows) {
    const seen = game.storyFlags.includes(`joint_${js.id}`);
    const { needs, ready, againAt } = jointSceneNeeds(js, game.companions, chapter, game.storyFlags, game.sceneLog ?? {}, now);
    const locked = !seen && !ready;
    const twin = locked ? shown.find((x) => x.partner.id === partner.id && !x.seen && !x.ready) : undefined;
    if (twin) twin.more += 1;
    else shown.push({ js, partner, more: 0, seen, ready, againAt, gap: needs.find((n) => !n.met)?.label });
  }

  return (
    <Panel>
      <ScrollHeader title="Shared nights" meta={`${lived}/${rows.length}`} />
      <ul className="space-y-2.5">
        {shown.map(({ js, partner, more, seen, ready, againAt, gap }) => {
          const days = againAt ? Math.max(1, Math.ceil((againAt - now) / 86_400_000)) : 0;
          return (
            <li key={js.id} className="flex items-start gap-2.5">
              <Seal glyph="夜" tone={seen ? "vermilion" : ready ? "gold" : "muted"} size={26} stamp={seen} />
              <div className="min-w-0 flex-1">
                <div className={cx("text-[13px] font-bold leading-snug", seen || ready ? "text-ink" : "text-ink-3")}>
                  {seen || ready ? js.title : `With ${partner.name}${more ? ` · ${more + 1}` : ""}`}
                </div>
                {(seen || ready) && (
                  <div className={cx("text-[11.5px] leading-snug", ready && !seen ? "font-semibold text-jade" : "text-ink-3")}>
                    {seen
                      ? `with ${partner.name}${againAt ? ` · again in ${days}d` : ready ? " · again, in the Pulse" : ""}`
                      : `with ${partner.name} · ready, watch the Pulse`}
                  </div>
                )}
                {!ready && !againAt && gap && (
                  <div className="mt-1 flex flex-wrap gap-1.5">
                    <ReqChip label={gap} met={false} />
                  </div>
                )}
              </div>
              {seen && onReplay && (
                <Button variant="quiet" size="sm" className="shrink-0 self-center" onClick={() => onReplay(js.id)}>
                  Replay
                </Button>
              )}
            </li>
          );
        })}
      </ul>
    </Panel>
  );
};
