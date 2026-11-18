import React, { useEffect, useMemo, useRef, useState } from "react";
import { capturePointer, haptic } from "./haptics";
import { CraftIngredient, MinigameProps } from "./types";

const TIME_LIMIT_MS = 9000;
const MAX_MISTAKES = 2;

const FALLBACK_SEQUENCE: CraftIngredient[] = [
  { id: "a", name: "Spirit Grass", icon: "🌱" },
  { id: "b", name: "Spirit Water", icon: "💧" },
  { id: "c", name: "Spirit Flame", icon: "🔥" },
];

/**
 * Crafting: drag (or tap) ingredients into the cauldron in the order shown.
 */
export const CauldronGame: React.FC<MinigameProps> = ({ params, onComplete }) => {
  const sequence = params?.sequence?.length ? params.sequence : FALLBACK_SEQUENCE;
  const decoys = params?.decoys ?? [];
  const tokens = useMemo(() => {
    const all = [...sequence, ...decoys];
    for (let i = all.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [all[i], all[j]] = [all[j], all[i]];
    }
    return all;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [step, setStep] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [used, setUsed] = useState<string[]>([]);
  const [flash, setFlash] = useState<"good" | "bad" | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const [drag, setDrag] = useState<{ id: string; x: number; y: number } | null>(null);
  const cauldronRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef(false);
  const startRef = useRef(performance.now());
  const dragStart = useRef<{ x: number; y: number } | null>(null);

  const finish = (success: boolean, finalMistakes: number) => {
    if (doneRef.current) return;
    doneRef.current = true;
    const timeLeft = Math.max(0, 1 - (performance.now() - startRef.current) / TIME_LIMIT_MS);
    const quality = success
      ? Math.min(1, 0.55 + timeLeft * 0.45 - finalMistakes * 0.15)
      : 0;
    if (success) haptic.success();
    else haptic.fail();
    onComplete({
      success,
      quality,
      detail: success
        ? finalMistakes === 0
          ? "Flawless order. The cauldron sings."
          : "Correct order, with a wobble."
        : finalMistakes >= MAX_MISTAKES
        ? "Wrong ingredients spoiled the mix."
        : "The fire cooled before you finished.",
    });
  };

  useEffect(() => {
    const id = window.setInterval(() => {
      const e = performance.now() - startRef.current;
      setElapsed(e);
      if (e >= TIME_LIMIT_MS) finish(false, mistakes);
    }, 100);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mistakes]);

  const drop = (ing: CraftIngredient) => {
    if (doneRef.current || used.includes(ing.id)) return;
    const expected = sequence[step];
    if (expected && expected.id === ing.id) {
      haptic.tap();
      setFlash("good");
      setUsed((u) => [...u, ing.id]);
      const next = step + 1;
      setStep(next);
      if (next >= sequence.length) finish(true, mistakes);
    } else {
      haptic.fail();
      setFlash("bad");
      const m = mistakes + 1;
      setMistakes(m);
      if (m >= MAX_MISTAKES) finish(false, m);
    }
    window.setTimeout(() => setFlash(null), 250);
  };

  const onDown = (e: React.PointerEvent, ing: CraftIngredient) => {
    e.preventDefault();
    capturePointer(e);
    dragStart.current = { x: e.clientX, y: e.clientY };
    setDrag({ id: ing.id, x: e.clientX, y: e.clientY });
  };
  const onMove = (e: React.PointerEvent) => {
    if (!drag) return;
    setDrag({ ...drag, x: e.clientX, y: e.clientY });
  };
  const onUp = (e: React.PointerEvent, ing: CraftIngredient) => {
    if (!drag) return;
    const start = dragStart.current;
    const moved = start ? Math.hypot(e.clientX - start.x, e.clientY - start.y) : 0;
    const rect = cauldronRef.current?.getBoundingClientRect();
    const overCauldron =
      rect &&
      e.clientX >= rect.left - 20 &&
      e.clientX <= rect.right + 20 &&
      e.clientY >= rect.top - 20 &&
      e.clientY <= rect.bottom + 20;
    setDrag(null);
    dragStart.current = null;
    // A short tap also throws the ingredient in (one-hand friendly).
    if (overCauldron || moved < 10) drop(ing);
  };

  const timePct = Math.max(0, 100 - (elapsed / TIME_LIMIT_MS) * 100);
  const dragged = drag ? tokens.find((t) => t.id === drag.id) : null;

  return (
    <div className="flex select-none flex-col items-center gap-4" onPointerMove={onMove}>
      <p className="text-center text-sm text-[#e3dfd4]">
        Drag or tap the ingredients into the cauldron <span className="font-semibold text-[#e8b954]">in this order</span>:
      </p>
      <ol className="flex flex-wrap justify-center gap-2">
        {sequence.map((ing, i) => (
          <li
            key={ing.id}
            className={`flex items-center gap-1 rounded-lg border px-2 py-1 text-xs ${
              i < step
                ? "border-[#36a67d] bg-[#1b7a58]/30 text-[#7ee3bc] line-through"
                : i === step
                ? "border-[#e8b954] bg-[#e8b954]/15 text-[#fbfaf6]"
                : "border-[#4a4a52] text-[#cbc7be]"
            }`}
          >
            <span className="tabular-nums">{i + 1}.</span> <span>{ing.icon}</span> {ing.name}
          </li>
        ))}
      </ol>

      <div className="h-1.5 w-full max-w-xs overflow-hidden rounded-full bg-[#0f1014]">
        <div className="h-full bg-[#e8b954] transition-[width] duration-100" style={{ width: `${timePct}%` }} />
      </div>

      <div
        ref={cauldronRef}
        className={`flex h-28 w-40 items-center justify-center rounded-b-[60px] rounded-t-xl border-4 text-5xl transition-colors ${
          flash === "good"
            ? "border-[#36a67d] bg-[#1b7a58]/40"
            : flash === "bad"
            ? "border-[#c2414f] bg-[#9e2433]/40"
            : "border-[#4a4a52] bg-[#212228]"
        }`}
      >
        <span aria-hidden>⚱️</span>
      </div>
      <p className="text-[11px] text-[#cbc7be]">
        Mistakes: {mistakes}/{MAX_MISTAKES}
      </p>

      <div className="grid w-full max-w-xs grid-cols-3 gap-2">
        {tokens.map((ing) => {
          const isUsed = used.includes(ing.id);
          return (
            <button
              key={ing.id}
              type="button"
              disabled={isUsed}
              onPointerDown={(e) => onDown(e, ing)}
              onPointerUp={(e) => onUp(e, ing)}
              style={{ touchAction: "none", opacity: drag?.id === ing.id ? 0.3 : undefined }}
              className="flex min-h-[64px] flex-col items-center justify-center rounded-xl border border-[#4a4a52] bg-[#212228] p-1 text-[10px] text-[#e3dfd4] disabled:opacity-20"
            >
              <span className="text-2xl">{ing.icon}</span>
              <span className="leading-tight">{ing.name}</span>
            </button>
          );
        })}
      </div>

      {drag && dragged && (
        <div
          className="pointer-events-none fixed z-[80] -translate-x-1/2 -translate-y-1/2 text-4xl"
          style={{ left: drag.x, top: drag.y }}
        >
          {dragged.icon}
        </div>
      )}
    </div>
  );
};
