import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Check, Crown, Lock, Maximize2, Minimize2, Minus, Plus, Scan, Sparkles, X } from "lucide-react";
import { DaoSkillDef } from "../types/game";
import { DaoImg } from "./DaoImg";

/**
 * Visual Dao skill tree: connected nodes on a pannable / pinch-zoomable canvas.
 * Node icons are simple shapes + lucide icons so real artwork can be dropped in
 * later (see `NODE_ART` below — map a skill id to an image URL).
 */

type BranchKey = DaoSkillDef["branch"];
export type SkillNodeState = "locked" | "available" | "learned" | "maxed";

export const BRANCH_META: Record<BranchKey, { label: string; short: string; color: string; soft: string }> = {
  qi: { label: "Primordial Qi & Meridian Arts", short: "Qi", color: "#1b7a58", soft: "#e4f2eb" },
  guile: { label: "Fated Villain & Sovereign Guile", short: "Guile", color: "#593b8b", soft: "#efe9f7" },
  martial: { label: "Martial Supremacy & Pill Mastery", short: "Martial", color: "#a46a10", soft: "#f9efdc" },
  craft: { label: "Sect Stewardship & Craftsmanship", short: "Craft", color: "#9e2433", soft: "#fae9ec" },
};

/** Optional per-skill illustration. Leave empty until real node art exists. */
const NODE_ART: Partial<Record<string, string>> = {};

const BRANCH_ORDER: BranchKey[] = ["qi", "guile", "martial", "craft"];
const NODE = 60;
const COL_W = 114;
const ROW_H = 138;
const BRANCH_GAP = 36;
const TOP = 54;
const PAD = 20;
const MIN_SCALE = 0.4;
const MAX_SCALE = 2.2;

interface LaidOutNode {
  skill: DaoSkillDef;
  x: number; // centre
  y: number; // centre
}

interface BranchBox {
  key: BranchKey;
  x: number;
  width: number;
}

function layoutTree(skills: DaoSkillDef[]) {
  const nodes: LaidOutNode[] = [];
  const branches: BranchBox[] = [];
  let cursorX = PAD;
  let maxDepth = 0;

  for (const key of BRANCH_ORDER) {
    const list = skills.filter((s) => s.branch === key);
    if (list.length === 0) continue;
    const byId = new Map(list.map((s) => [s.id, s]));
    const depthOf = (s: DaoSkillDef, guard = 0): number => {
      const parent = s.requires ? byId.get(s.requires.skillId) : undefined;
      return parent && guard < 20 ? depthOf(parent, guard + 1) + 1 : 0;
    };
    const rows: DaoSkillDef[][] = [];
    list.forEach((s) => {
      const d = depthOf(s);
      (rows[d] ??= []).push(s);
    });
    // Order each row by its parent's position to avoid crossing lines.
    const orderIndex = new Map<string, number>();
    rows.forEach((row, d) => {
      if (d > 0) {
        row.sort((a, b) => {
          const pa = orderIndex.get(a.requires?.skillId ?? "") ?? 0;
          const pb = orderIndex.get(b.requires?.skillId ?? "") ?? 0;
          return pa - pb;
        });
      }
      row.forEach((s, i) => orderIndex.set(s.id, i));
    });
    const widest = Math.max(...rows.map((r) => r?.length ?? 0), 1);
    const width = widest * COL_W;
    rows.forEach((row, d) => {
      if (!row) return;
      const offset = (width - row.length * COL_W) / 2;
      row.forEach((s, i) => {
        nodes.push({
          skill: s,
          x: cursorX + offset + i * COL_W + COL_W / 2,
          y: TOP + d * ROW_H + NODE / 2,
        });
      });
      maxDepth = Math.max(maxDepth, d);
    });
    branches.push({ key, x: cursorX, width });
    cursorX += width + BRANCH_GAP;
  }

  return {
    nodes,
    branches,
    width: cursorX - BRANCH_GAP + PAD,
    height: TOP + maxDepth * ROW_H + NODE + 62 + PAD,
  };
}

export function getSkillNodeState(skill: DaoSkillDef, skills: Record<string, number>): SkillNodeState {
  const rank = skills[skill.id] ?? 0;
  if (rank >= skill.maxRank) return "maxed";
  if (rank > 0) return "learned";
  const reqMet = !skill.requires || (skills[skill.requires.skillId] ?? 0) >= skill.requires.rank;
  return reqMet ? "available" : "locked";
}

const STATE_LABEL: Record<SkillNodeState, string> = {
  locked: "Locked",
  available: "Available",
  learned: "Learned",
  maxed: "Maxed",
};

interface SkillTreeCanvasProps {
  skills: Record<string, number>;
  allSkills: DaoSkillDef[];
  insightPoints: number;
  onUpgradeSkill: (skillId: string) => void;
}

interface View {
  x: number;
  y: number;
  s: number;
}

export const SkillTreeCanvas: React.FC<SkillTreeCanvasProps> = ({
  skills,
  allSkills,
  insightPoints,
  onUpgradeSkill,
}) => {
  const layout = useMemo(() => layoutTree(allSkills), [allSkills]);
  const nodeById = useMemo(
    () => new Map(layout.nodes.map((n) => [n.skill.id, n])),
    [layout]
  );

  const containerRef = useRef<HTMLDivElement | null>(null);
  const [view, setViewState] = useState<View>({ x: 0, y: 0, s: 1 });
  const viewRef = useRef(view);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [animate, setAnimate] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [justLearnedId, setJustLearnedId] = useState<string | null>(null);

  const clampView = useCallback(
    (v: View): View => {
      const el = containerRef.current;
      const s = Math.min(MAX_SCALE, Math.max(MIN_SCALE, v.s));
      if (!el) return { ...v, s };
      const cw = el.clientWidth;
      const ch = el.clientHeight;
      const w = layout.width * s;
      const h = layout.height * s;
      const margin = 140;
      const clampAxis = (pos: number, content: number, box: number) => {
        if (content + margin * 2 <= box) return (box - content) / 2;
        return Math.min(margin, Math.max(box - content - margin, pos));
      };
      return { s, x: clampAxis(v.x, w, cw), y: clampAxis(v.y, h, ch) };
    },
    [layout]
  );

  const setView = useCallback(
    (v: View, smooth = false) => {
      const next = clampView(v);
      viewRef.current = next;
      setAnimate(smooth);
      setViewState(next);
    },
    [clampView]
  );

  const focusBranch = useCallback(
    (key: BranchKey, smooth = true) => {
      const el = containerRef.current;
      const box = layout.branches.find((b) => b.key === key);
      if (!el || !box) return;
      const cw = el.clientWidth;
      const s = Math.min(1.1, Math.max(MIN_SCALE, (cw - 24) / (box.width + 40)));
      setView({ s, x: cw / 2 - (box.x + box.width / 2) * s, y: 8 }, smooth);
    },
    [layout, setView]
  );

  const fitAll = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    const s = Math.min(1, (el.clientWidth - 16) / layout.width, (el.clientHeight - 16) / layout.height);
    setView({ s, x: (el.clientWidth - layout.width * s) / 2, y: 8 }, true);
  }, [layout, setView]);

  // Start focused on the first branch that has something to do.
  useEffect(() => {
    const firstOpen =
      BRANCH_ORDER.find((b) =>
        allSkills.some((s) => s.branch === b && getSkillNodeState(s, skills) === "available")
      ) ?? "qi";
    focusBranch(firstOpen, false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Re-clamp view when toggling fullscreen so the canvas fills cleanly.
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setView(viewRef.current, false);
    });
    return () => cancelAnimationFrame(id);
  }, [isFullscreen, setView]);

  // Allow Escape to leave fullscreen skill tree.
  useEffect(() => {
    if (!isFullscreen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsFullscreen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isFullscreen]);

  // Clear rank-up burst animation after 700ms.
  useEffect(() => {
    if (!justLearnedId) return;
    const t = window.setTimeout(() => setJustLearnedId(null), 700);
    return () => window.clearTimeout(t);
  }, [justLearnedId]);

  const zoomAt = useCallback(
    (factor: number, cx?: number, cy?: number) => {
      const el = containerRef.current;
      if (!el) return;
      const v = viewRef.current;
      const px = cx ?? el.clientWidth / 2;
      const py = cy ?? el.clientHeight / 2;
      const s = Math.min(MAX_SCALE, Math.max(MIN_SCALE, v.s * factor));
      const wx = (px - v.x) / v.s;
      const wy = (py - v.y) / v.s;
      setView({ s, x: px - wx * s, y: py - wy * s }, cx === undefined);
    },
    [setView]
  );

  // Mouse wheel zoom (desktop). Needs a non-passive listener to block page scroll.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const rect = el.getBoundingClientRect();
      zoomAt(e.deltaY < 0 ? 1.12 : 1 / 1.12, e.clientX - rect.left, e.clientY - rect.top);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [zoomAt]);

  // ---- Drag to pan + two-finger pinch to zoom (pointer events) ----
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const gesture = useRef<{
    startView: View;
    startX: number;
    startY: number;
    startDist: number;
    worldX: number;
    worldY: number;
  } | null>(null);
  const movedRef = useRef(false);

  const localPoint = (e: React.PointerEvent) => {
    const rect = containerRef.current!.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const beginGesture = () => {
    const pts = [...pointers.current.values()];
    const v = viewRef.current;
    if (pts.length === 1) {
      gesture.current = { startView: v, startX: pts[0].x, startY: pts[0].y, startDist: 0, worldX: 0, worldY: 0 };
    } else if (pts.length >= 2) {
      const [a, b] = pts;
      const mx = (a.x + b.x) / 2;
      const my = (a.y + b.y) / 2;
      gesture.current = {
        startView: v,
        startX: mx,
        startY: my,
        startDist: Math.hypot(a.x - b.x, a.y - b.y) || 1,
        worldX: (mx - v.x) / v.s,
        worldY: (my - v.y) / v.s,
      };
    }
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    if (pointers.current.size === 0) movedRef.current = false;
    pointers.current.set(e.pointerId, localPoint(e));
    beginGesture();
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!pointers.current.has(e.pointerId) || !gesture.current) return;
    pointers.current.set(e.pointerId, localPoint(e));
    const pts = [...pointers.current.values()];
    const g = gesture.current;
    if (pts.length === 1) {
      const dx = pts[0].x - g.startX;
      const dy = pts[0].y - g.startY;
      if (!movedRef.current && Math.hypot(dx, dy) < 6) return;
      movedRef.current = true;
      setView({ s: g.startView.s, x: g.startView.x + dx, y: g.startView.y + dy });
    } else if (pts.length >= 2) {
      movedRef.current = true;
      const [a, b] = pts;
      const mx = (a.x + b.x) / 2;
      const my = (a.y + b.y) / 2;
      const dist = Math.hypot(a.x - b.x, a.y - b.y) || 1;
      const s = Math.min(MAX_SCALE, Math.max(MIN_SCALE, g.startView.s * (dist / g.startDist)));
      setView({ s, x: mx - g.worldX * s, y: my - g.worldY * s });
    }
  };

  const onPointerUp = (e: React.PointerEvent) => {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.delete(e.pointerId);
    if (pointers.current.size > 0) beginGesture();
    else gesture.current = null;
  };

  const handleNodeClick = (id: string) => {
    if (movedRef.current) return; // it was a drag, not a tap
    if (selectedId === id) {
      setSelectedId(null);
      return;
    }
    setSelectedId(id);
    // Bring the tapped node into the strip above the detail panel.
    const el = containerRef.current;
    const n = nodeById.get(id);
    if (el && n) {
      const v = viewRef.current;
      setView({ s: v.s, x: el.clientWidth / 2 - n.x * v.s, y: 70 - n.y * v.s }, true);
    }
  };

  const handleUpgrade = (skillId: string) => {
    setJustLearnedId(skillId);
    onUpgradeSkill(skillId);
  };

  const selected = selectedId ? nodeById.get(selectedId)?.skill : undefined;

  return (
    <div
      className={
        isFullscreen
          ? "fixed inset-0 z-50 flex flex-col gap-2 bg-[#efe7d6] p-3"
          : "space-y-2"
      }
      style={
        isFullscreen
          ? { paddingBottom: "calc(env(safe-area-inset-bottom, 0px) + 12px)" }
          : undefined
      }
    >
      {/* Branch jump chips + zoom & fullscreen controls */}
      <div className="flex shrink-0 items-center gap-1.5">
        <div className="flex min-w-0 flex-1 gap-1 overflow-x-auto">
          {BRANCH_ORDER.map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => focusBranch(b)}
              className="min-h-[34px] shrink-0 rounded-lg border px-2.5 text-[11px] font-semibold"
              style={{ borderColor: BRANCH_META[b].color, color: BRANCH_META[b].color, background: BRANCH_META[b].soft }}
            >
              {BRANCH_META[b].short}
            </button>
          ))}
        </div>
        <div className="flex shrink-0 gap-1">
          <button type="button" aria-label="Zoom out" title="Zoom out" onClick={() => zoomAt(1 / 1.25)} className="flex h-[34px] w-[34px] items-center justify-center rounded-lg border border-[#d5c7ad] bg-[#faf5ea] text-[#4a4033]">
            <Minus className="h-4 w-4" />
          </button>
          <button type="button" aria-label="Zoom in" title="Zoom in" onClick={() => zoomAt(1.25)} className="flex h-[34px] w-[34px] items-center justify-center rounded-lg border border-[#d5c7ad] bg-[#faf5ea] text-[#4a4033]">
            <Plus className="h-4 w-4" />
          </button>
          <button type="button" aria-label="Fit whole tree" title="Fit whole tree" onClick={fitAll} className="flex h-[34px] w-[34px] items-center justify-center rounded-lg border border-[#d5c7ad] bg-[#faf5ea] text-[#4a4033]">
            <Scan className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            aria-label={isFullscreen ? "Exit fullscreen" : "Expand skill tree"}
            title={isFullscreen ? "Exit fullscreen" : "Fullscreen view"}
            onClick={() => setIsFullscreen((v) => !v)}
            className="flex h-[34px] w-[34px] items-center justify-center rounded-lg border border-[#a46a10] bg-[#fffaf0] text-[#a46a10]"
          >
            {isFullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>

      {/* Legend + Insight hint */}
      <div className="flex shrink-0 flex-wrap items-center gap-x-3 gap-y-1 text-[10.5px] text-[#5c5243]">
        <LegendDot state="locked" /> <LegendDot state="available" canAfford={insightPoints > 0} /> <LegendDot state="learned" /> <LegendDot state="maxed" />
        <span
          className={`ml-auto font-mono text-[10.5px] font-semibold tabular-nums ${
            insightPoints > 0 ? "text-[#1b7a58]" : "text-[#9e2433]"
          }`}
        >
          {insightPoints > 0
            ? `${insightPoints} Insight ready`
            : "0 Insight · refine above or copy slips"}
        </span>
      </div>

      {/* Canvas */}
      <div
        ref={containerRef}
        data-tutorial="skill-tree"
        className={`relative select-none overflow-hidden rounded-xl border border-[#d5c7ad] bg-[#f4ecdb] ${
          isFullscreen ? "min-h-0 flex-1" : "h-[52dvh] min-h-[380px] max-h-[580px]"
        }`}
        style={{
          touchAction: "none",
          backgroundImage: "radial-gradient(circle, rgba(164,106,16,0.13) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onPointerLeave={(e) => e.pointerType === "mouse" && onPointerUp(e)}
      >
        <div
          className="absolute left-0 top-0 origin-top-left"
          style={{
            width: layout.width,
            height: layout.height,
            transform: `translate(${view.x}px, ${view.y}px) scale(${view.s})`,
            transition: animate ? "transform 260ms ease-out" : undefined,
          }}
        >
          {/* Branch backdrops + titles */}
          {layout.branches.map((b) => (
            <div
              key={b.key}
              className="absolute rounded-2xl border"
              style={{
                left: b.x - 8,
                top: 6,
                width: b.width + 16,
                height: layout.height - 12,
                borderColor: `${BRANCH_META[b.key].color}33`,
                background: `${BRANCH_META[b.key].soft}aa`,
              }}
            >
              <div
                className="px-2 pt-2 text-center text-[11px] font-semibold leading-tight"
                style={{ color: BRANCH_META[b.key].color, fontFamily: "var(--font-display)" }}
              >
                {BRANCH_META[b.key].label}
              </div>
            </div>
          ))}

          {/* Connection lines */}
          <svg className="pointer-events-none absolute left-0 top-0" width={layout.width} height={layout.height}>
            {layout.nodes.map((n) => {
              if (!n.skill.requires) return null;
              const parent = nodeById.get(n.skill.requires.skillId);
              if (!parent) return null;
              const met = (skills[n.skill.requires.skillId] ?? 0) >= n.skill.requires.rank;
              const color = BRANCH_META[n.skill.branch].color;
              const x1 = parent.x;
              const y1 = parent.y + NODE / 2 + 36;
              const x2 = n.x;
              const y2 = n.y - NODE / 2 - 4;
              const midY = (y1 + y2) / 2;
              return (
                <g key={`${parent.skill.id}-${n.skill.id}`}>
                  <path
                    d={`M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`}
                    fill="none"
                    stroke={met ? color : "#b8a888"}
                    strokeWidth={met ? 3.5 : 2.5}
                    strokeDasharray={met ? undefined : "6 5"}
                    strokeLinecap="round"
                  />
                  {!met && (
                    <text x={(x1 + x2) / 2} y={midY + 4} textAnchor="middle" fontSize="10" fontWeight="600" fill="#8a7a5e" stroke="#f4ecdb" strokeWidth="3" paintOrder="stroke">
                      Rank {n.skill.requires.rank}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>

          {/* Nodes */}
          {layout.nodes.map((n, idx) => {
            const state = getSkillNodeState(n.skill, skills);
            const firstAvailable =
              state === "available" &&
              layout.nodes.findIndex((m) => getSkillNodeState(m.skill, skills) === "available") === idx;
            const rank = skills[n.skill.id] ?? 0;
            const isSel = selectedId === n.skill.id;
            const canAfford = insightPoints >= 1;
            const bursting = justLearnedId === n.skill.id;
            return (
              <button
                key={n.skill.id}
                type="button"
                onClick={() => handleNodeClick(n.skill.id)}
                data-tutorial={firstAvailable ? "skill-node-available" : undefined}
                aria-label={`${n.skill.name}, ${STATE_LABEL[state]}, rank ${rank} of ${n.skill.maxRank}`}
                className="absolute flex flex-col items-center"
                style={{ left: n.x - COL_W / 2, top: n.y - NODE / 2, width: COL_W }}
              >
                <SkillNodeBadge
                  state={state}
                  color={BRANCH_META[n.skill.branch].color}
                  rank={rank}
                  maxRank={n.skill.maxRank}
                  selected={isSel}
                  canAfford={canAfford}
                  bursting={bursting}
                  art={NODE_ART[n.skill.id]}
                />
                <span
                  className={`mt-2 px-1 text-center text-[10px] font-semibold leading-tight ${
                    state === "locked" ? "text-[#8a7d68]" : "text-[#221d18]"
                  }`}
                >
                  {n.skill.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Tapped node detail panel */}
        {selected && (
          <SkillDetailPanel
            skill={selected}
            skills={skills}
            allSkills={allSkills}
            insightPoints={insightPoints}
            onClose={() => setSelectedId(null)}
            onUpgrade={() => handleUpgrade(selected.id)}
          />
        )}
      </div>
    </div>
  );
};

const LegendDot: React.FC<{ state: SkillNodeState; canAfford?: boolean }> = ({ state, canAfford = true }) => (
  <span className="flex items-center gap-1">
    <SkillNodeBadge
      state={state}
      color="#1b7a58"
      rank={state === "maxed" ? 5 : state === "learned" ? 2 : 0}
      maxRank={5}
      canAfford={canAfford}
      mini
    />
    {STATE_LABEL[state]}
  </span>
);

interface SkillNodeBadgeProps {
  state: SkillNodeState;
  color: string;
  rank: number;
  maxRank: number;
  selected?: boolean;
  mini?: boolean;
  canAfford?: boolean;
  bursting?: boolean;
  art?: string;
}

/** Placeholder node art: a coloured disc with a state icon. Swap `art` for a real image later. */
const SkillNodeBadge: React.FC<SkillNodeBadgeProps> = ({
  state,
  color,
  rank,
  maxRank,
  selected,
  mini,
  canAfford = true,
  bursting = false,
  art,
}) => {
  const size = mini ? 14 : NODE;
  const icon = mini ? 8 : 22;
  const styles: Record<SkillNodeState, React.CSSProperties> = {
    locked: { background: "#e2d9c6", border: `${mini ? 1.5 : 2.5}px dashed #a89878`, color: "#8a7d68" },
    available: canAfford
      ? { background: "#fffaf0", border: `${mini ? 2 : 3}px solid ${color}`, color, boxShadow: mini ? undefined : `0 0 0 4px ${color}28` }
      : { background: "#f5eedf", border: `${mini ? 2 : 2.5}px solid ${color}88`, color: `${color}aa` },
    learned: { background: color, border: `${mini ? 2 : 3}px solid ${color}`, color: "#fff" },
    maxed: { background: color, border: `${mini ? 2 : 3.5}px solid #e8b954`, color: "#ffe9b0", boxShadow: mini ? undefined : "0 0 0 3px #e8b95455, 0 2px 8px rgba(164,106,16,0.35)" },
  };
  return (
    <span
      className={`relative flex shrink-0 items-center justify-center rounded-full ${bursting ? "anim-skill-learn" : ""}`}
      style={{
        width: size,
        height: size,
        ...styles[state],
        outline: selected ? "3px solid #221d18" : undefined,
        outlineOffset: selected ? 3 : undefined,
      }}
    >
      {art && !mini ? (
        <DaoImg src={art} alt="" className="h-full w-full rounded-full object-cover" />
      ) : state === "locked" ? (
        <Lock style={{ width: icon, height: icon }} />
      ) : state === "available" ? (
        <Plus style={{ width: icon, height: icon }} />
      ) : state === "maxed" ? (
        <Crown style={{ width: icon, height: icon }} />
      ) : (
        <Check style={{ width: icon, height: icon }} />
      )}
      {!mini && (
        <span
          className="absolute -bottom-2 left-1/2 -translate-x-1/2 rounded-full border px-1.5 font-mono text-[10px] font-bold leading-[16px] tabular-nums"
          style={{
            background: state === "locked" ? "#efe7d6" : "#fffaf0",
            borderColor: state === "locked" ? "#c9b99c" : color,
            color: state === "locked" ? "#8a7d68" : "#221d18",
          }}
        >
          {rank}/{maxRank}
        </span>
      )}
    </span>
  );
};

interface SkillDetailPanelProps {
  skill: DaoSkillDef;
  skills: Record<string, number>;
  allSkills: DaoSkillDef[];
  insightPoints: number;
  onClose: () => void;
  onUpgrade: () => void;
}

const SkillDetailPanel: React.FC<SkillDetailPanelProps> = ({ skill, skills, allSkills, insightPoints, onClose, onUpgrade }) => {
  const rank = skills[skill.id] ?? 0;
  const state = getSkillNodeState(skill, skills);
  const color = BRANCH_META[skill.branch].color;
  const reqDef = skill.requires ? allSkills.find((s) => s.id === skill.requires?.skillId) : undefined;
  const reqRank = skill.requires ? skills[skill.requires.skillId] ?? 0 : 0;
  const reqMet = !skill.requires || reqRank >= skill.requires.rank;
  const canUpgrade = state !== "maxed" && reqMet && insightPoints >= 1;
  const unlocks = allSkills.filter((s) => s.requires?.skillId === skill.id);

  return (
    <div
      className="anim-panel-enter absolute inset-x-2 bottom-2 z-10 rounded-xl border bg-[#fffaf0]/97 p-3 shadow-lg"
      style={{ borderColor: color }}
      onPointerDown={(e) => e.stopPropagation()}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="text-[10.5px] font-semibold" style={{ color }}>
            {BRANCH_META[skill.branch].short} · {STATE_LABEL[state]} · Rank {rank}/{skill.maxRank}
          </div>
          <h4 className="text-sm font-semibold text-[#221d18]" style={{ fontFamily: "var(--font-display)" }}>
            {skill.name}
          </h4>
        </div>
        <button type="button" aria-label="Close" onClick={onClose} className="-mr-1 -mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#5c5243] hover:bg-[#efe7d6]">
          <X className="h-4 w-4" />
        </button>
      </div>
      <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-[#4a4033]">{skill.desc}</p>

      <dl className="mt-1.5 grid grid-cols-[auto_1fr] gap-x-2 gap-y-0.5 text-[11px]">
        <dt className="font-semibold text-[#5c5243]">Effect</dt>
        <dd className="font-mono font-medium text-[#1b7a58]">{skill.effectPerRank}</dd>
        <dt className="font-semibold text-[#5c5243]">Cost</dt>
        <dd className="text-[#221d18]">
          1 Insight / rank{" "}
          <span className={insightPoints > 0 ? "text-[#1b7a58]" : "font-medium text-[#9e2433]"}>
            (you have {insightPoints} Insight)
          </span>
        </dd>
        <dt className="font-semibold text-[#5c5243]">Needs</dt>
        <dd className={reqMet ? "text-[#145c42]" : "font-medium text-[#9e2433]"}>
          {reqDef && skill.requires
            ? `${reqDef.name} Rank ${skill.requires.rank} (now ${reqRank})${reqMet ? " ✓" : ""}`
            : "Nothing — root skill"}
        </dd>
        {unlocks.length > 0 && (
          <>
            <dt className="font-semibold text-[#5c5243]">Opens</dt>
            <dd className="text-[#4a4033]">{unlocks.map((u) => u.name).join(", ")}</dd>
          </>
        )}
      </dl>

      <button
        type="button"
        disabled={!canUpgrade}
        data-tutorial="skill-learn"
        onClick={onUpgrade}
        className={`mt-2 flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-colors disabled:cursor-not-allowed ${
          canUpgrade
            ? skill.branch === "qi"
              ? "btn-jade-sheen"
              : skill.branch === "guile"
              ? "btn-fate-mystic"
              : skill.branch === "craft"
              ? "btn-cinnabar-sheen"
              : "btn-amber-sheen"
            : ""
        }`}
        style={
          state === "maxed"
            ? { borderColor: "#9ecdb9", background: "#e4f2eb", color: "#145c42" }
            : canUpgrade
            ? { borderColor: color, background: color, color: "#fffaf0" }
            : { borderColor: "#d5c7ad", background: "#ede4d1", color: "#736654" }
        }
      >
        {state === "maxed" ? (
          <>
            <Crown className="h-3.5 w-3.5" /> Mastered
          </>
        ) : !reqMet ? (
          <>
            <Lock className="h-3.5 w-3.5" /> Locked
          </>
        ) : insightPoints < 1 ? (
          "Need 1 Insight (0 available)"
        ) : (
          <>
            <Sparkles className="h-3.5 w-3.5" /> {rank === 0 ? "Learn" : "Upgrade"} (1 Insight)
          </>
        )}
      </button>
    </div>
  );
};
