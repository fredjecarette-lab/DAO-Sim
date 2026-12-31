import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { capturePointer, haptic } from "./haptics";
import { CraftIngredient, MinigameProps } from "./types";
import { artFor } from "../../data/artRegistry";
import { BronzeCauldron, CauldronFx, CauldronFxEvent, CRAFT_CSS, DRAWN_MOUTH, IngredientArt } from "./craftPieces";

const TIME_LIMIT_MS = 9000;
const MAX_MISTAKES = 2;

const FALLBACK_SEQUENCE: CraftIngredient[] = [
  { id: "a", name: "Spirit Grass", icon: "草", art: { kind: "crop", key: "grass" } },
  { id: "b", name: "Spirit Water", icon: "水" },
  { id: "c", name: "Spirit Flame", icon: "火" },
];

/**
 * The cauldron in the alchemy hall painting (src/art/gemini/minigames/craft.webp, 900 x 1200):
 * its box in image pixels, and its mouth as fractions of that box. When the painting's cauldron
 * sits clear below the ingredients, it is the drop target itself; otherwise a drawn ding stands in.
 */
const PAINTING = { w: 900, h: 1200 };
const PAINTED_BOX = { x: 382, y: 948, w: 143, h: 152 };
const PAINTED_MOUTH = { x: 0.476, y: 0.19, w: 0.66 };
/** Width of the drawn ding, px. */
const DRAWN_W = 140;

interface Box {
  left: number;
  top: number;
  width: number;
  height: number;
}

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

  // Visual only: the last drop's splash, a wrong tile's shake, the cauldron lit while dragging over it.
  const [fx, setFx] = useState<CauldronFxEvent | null>(null);
  const [badTile, setBadTile] = useState<{ id: string; n: number } | null>(null);
  const [hover, setHover] = useState(false);
  const fxCount = useRef(0);

  // Visual only: whether the painting's own cauldron can be the target, and where it sits.
  const hasPainting = useMemo(() => Boolean(artFor("minigames", "craft")), []);
  const rootRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [layout, setLayout] = useState<{ inner: number; painted: Box } | null>(null);

  useLayoutEffect(() => {
    if (!hasPainting) return;
    const measure = () => {
      const root = rootRef.current;
      const content = contentRef.current;
      const scroller = root?.parentElement?.parentElement;
      const dialog = root?.closest('[role="dialog"]');
      if (!root || !content || !scroller || !dialog) return;
      const cs = getComputedStyle(scroller);
      const padT = parseFloat(cs.paddingTop) || 0;
      const padB = parseFloat(cs.paddingBottom) || 0;
      const inner = scroller.clientHeight - padT - padB;
      const sr = scroller.getBoundingClientRect();
      const originX = root.getBoundingClientRect().left;
      const originY = sr.top + padT;
      const d = dialog.getBoundingClientRect();
      const s = Math.max(d.width / PAINTING.w, d.height / PAINTING.h);
      const imgLeft = d.left + (d.width - PAINTING.w * s) / 2;
      const imgTop = d.top + (d.height - PAINTING.h * s) / 2;
      const box: Box = {
        left: imgLeft + PAINTED_BOX.x * s - originX,
        top: imgTop + PAINTED_BOX.y * s - originY,
        width: PAINTED_BOX.w * s,
        height: PAINTED_BOX.h * s,
      };
      const fits =
        box.width >= 72 &&
        box.top >= content.offsetHeight + 12 &&
        box.top + box.height <= inner + padB &&
        box.left >= 0 &&
        box.left + box.width <= root.clientWidth;
      const next = fits ? { inner, painted: box } : null;
      setLayout((prev) =>
        prev && next &&
        Math.abs(prev.inner - next.inner) < 1 &&
        Math.abs(prev.painted.top - next.painted.top) < 1 &&
        Math.abs(prev.painted.left - next.painted.left) < 1 &&
        Math.abs(prev.painted.width - next.painted.width) < 1
          ? prev
          : next
      );
    };
    measure();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    if (ro) {
      if (contentRef.current) ro.observe(contentRef.current);
      const scroller = rootRef.current?.parentElement?.parentElement;
      if (scroller) ro.observe(scroller);
    }
    window.addEventListener("resize", measure);
    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [hasPainting]);

  const painted = layout?.painted ?? null;
  const mouth = painted ? PAINTED_MOUTH : DRAWN_MOUTH;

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
          ? params?.vessel ? "Flawless order" : "Flawless order. The cauldron sings."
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

  /** Visual only: start the splash (and the flight from where the ingredient left, in screen px). */
  const showDrop = (ing: CraftIngredient, kind: "good" | "bad", from?: { x: number; y: number }) => {
    const rect = cauldronRef.current?.getBoundingClientRect();
    const n = ++fxCount.current;
    let rel: { x: number; y: number } | undefined;
    if (rect && from) {
      const mx = rect.left + rect.width * mouth.x;
      const my = rect.top + rect.height * mouth.y;
      rel = { x: from.x - mx, y: from.y - my };
    }
    setFx({ n, kind, ing, from: rel });
    if (kind === "bad") {
      setBadTile({ id: ing.id, n });
      window.setTimeout(() => setBadTile((b) => (b?.n === n ? null : b)), 460);
    }
  };

  const drop = (ing: CraftIngredient, from?: { x: number; y: number }) => {
    if (doneRef.current || used.includes(ing.id)) return;
    const expected = sequence[step];
    if (expected && expected.id === ing.id) {
      haptic.tap();
      setFlash("good");
      showDrop(ing, "good", from);
      setUsed((u) => [...u, ing.id]);
      const next = step + 1;
      setStep(next);
      if (next >= sequence.length) finish(true, mistakes);
    } else {
      haptic.fail();
      setFlash("bad");
      showDrop(ing, "bad", from);
      const m = mistakes + 1;
      setMistakes(m);
      if (m >= MAX_MISTAKES) finish(false, m);
    }
    window.setTimeout(() => setFlash(null), 250);
  };

  const overCauldron = (x: number, y: number) => {
    const rect = cauldronRef.current?.getBoundingClientRect();
    return Boolean(
      rect && x >= rect.left - 20 && x <= rect.right + 20 && y >= rect.top - 20 && y <= rect.bottom + 20
    );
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
    const start = dragStart.current;
    const moved = start ? Math.hypot(e.clientX - start.x, e.clientY - start.y) : 0;
    const over = moved >= 10 && overCauldron(e.clientX, e.clientY);
    if (over !== hover) setHover(over);
  };
  const onUp = (e: React.PointerEvent, ing: CraftIngredient) => {
    if (!drag) return;
    const start = dragStart.current;
    const moved = start ? Math.hypot(e.clientX - start.x, e.clientY - start.y) : 0;
    const isOver = overCauldron(e.clientX, e.clientY);
    setDrag(null);
    setHover(false);
    dragStart.current = null;
    // A short tap also throws the ingredient in (one-hand friendly).
    if (isOver || moved < 10) {
      // The flight starts from the finger after a drag, or from the tile after a tap.
      const tile = (e.currentTarget as HTMLElement).getBoundingClientRect();
      const from = moved < 10 ? { x: tile.left + tile.width / 2, y: tile.top + tile.height * 0.4 } : { x: e.clientX, y: e.clientY };
      drop(ing, from);
    }
  };

  const timePct = Math.max(0, 100 - (elapsed / TIME_LIMIT_MS) * 100);
  const dragged = drag ? tokens.find((t) => t.id === drag.id) : null;
  const cols = tokens.length <= 3 ? tokens.length : tokens.length === 5 || tokens.length === 6 ? 3 : 4;
  const nextIng = sequence[step];

  const fxLayer = (
    <span
      className="cg-origin"
      style={{ left: `${mouth.x * 100}%`, top: `${mouth.y * 100}%`, ["--mw" as string]: painted ? `${painted.width * mouth.w}px` : `${DRAWN_W * mouth.w}px` } as React.CSSProperties}
    >
      <span className="cg-glow" />
      <CauldronFx fx={fx} />
    </span>
  );

  return (
    <div
      ref={rootRef}
      className="relative flex select-none flex-col items-center"
      style={painted && layout ? { minHeight: layout.inner } : undefined}
      onPointerMove={onMove}
    >
      <style>{CRAFT_CSS}</style>
      <div
        className="flex w-full flex-col items-center justify-center"
        style={painted ? { height: Math.max(0, painted.top - 8) } : undefined}
      >
        <div ref={contentRef} className="flex w-full flex-col items-center gap-3.5">
          <p className="mg-prompt">
            Drag or tap the ingredients into {params?.vessel ?? "the cauldron"} <span className="mg-em">in this order</span>:
          </p>
          <ol className="cg-recipe" aria-label="Order">
            {sequence.map((ing, i) => {
              const state = i < step ? "done" : i === step ? "now" : "todo";
              return (
                <li key={ing.id} className="cg-step" data-state={state}>
                  <span className="cg-medal">
                    <IngredientArt ing={ing} size={34} />
                    {state === "done" ? (
                      <span className="cg-num cg-check" aria-hidden="true">
                        <svg viewBox="0 0 12 12" width="10" height="10">
                          <path d="M2.5 6.4 L5 8.8 L9.6 3.4" fill="none" stroke="#1a1712" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                    ) : (
                      <span className="cg-num" aria-hidden="true">{i + 1}</span>
                    )}
                  </span>
                  <span className="cg-step-name">
                    <span className="sr-only">{i + 1}. </span>
                    {ing.name}
                  </span>
                </li>
              );
            })}
          </ol>

          <div className="flex w-full max-w-[340px] flex-col gap-1.5">
            <div className="mg-hud">
              <span>The fire</span>
              <span className="inline-flex items-center gap-2" aria-label={`Mistakes: ${mistakes}/${MAX_MISTAKES}`}>
                <span aria-hidden="true">Mistakes</span>
                <span className="mg-pips" aria-hidden="true">
                  {Array.from({ length: MAX_MISTAKES }, (_, i) => (
                    <span key={i} className="mg-pip" data-state={i < mistakes ? "miss" : undefined} />
                  ))}
                </span>
              </span>
            </div>
            <div className="mg-meter">
              <div className="mg-meter-fill" data-tone="fire" style={{ width: "100%", transform: `scaleX(${Math.max(0, Math.min(1, timePct / 100))})` }} />
            </div>
          </div>

          <div className="mg-stage w-full max-w-[360px]">
            <div className="cg-tray" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
              {tokens.map((ing) => {
                const isUsed = used.includes(ing.id);
                const bad = badTile?.id === ing.id;
                return (
                  <button
                    key={ing.id}
                    type="button"
                    disabled={isUsed}
                    onPointerDown={(e) => onDown(e, ing)}
                    onPointerUp={(e) => onUp(e, ing)}
                    style={{ touchAction: "none" }}
                    data-state={bad ? "bad" : !isUsed && drag?.id === ing.id ? "lit" : undefined}
                    data-lift={drag?.id === ing.id ? "" : undefined}
                    className="mg-tile cg-tile"
                  >
                    <IngredientArt ing={ing} size={38} />
                    <span className="cg-tile-name">{ing.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
          <p className="mg-caption">
            {nextIng ? (
              <>
                Next: <span className="mg-em">{nextIng.name}</span>
              </>
            ) : (
              params?.vessel ? "All in." : "The brew is set."
            )}
          </p>
        </div>
      </div>

      {painted ? (
        <div
          ref={cauldronRef}
          className="cg-target"
          data-painted=""
          data-hover={hover ? "" : undefined}
          style={{ position: "absolute", left: painted.left, top: painted.top, width: painted.width, height: painted.height }}
          aria-hidden="true"
        >
          {fxLayer}
        </div>
      ) : (
        <div
          ref={cauldronRef}
          className="cg-target mt-3"
          data-flash={flash ?? undefined}
          data-hover={hover ? "" : undefined}
          data-shake={badTile ? "" : undefined}
          style={{ position: "relative", width: DRAWN_W, height: (DRAWN_W * 150) / 160 }}
          aria-hidden="true"
        >
          <BronzeCauldron width={DRAWN_W} />
          {fxLayer}
        </div>
      )}

      {drag && dragged && (
        <div className="cg-ghost pointer-events-none fixed z-[80]" style={{ left: drag.x, top: drag.y }}>
          <IngredientArt ing={dragged} size={56} />
        </div>
      )}
    </div>
  );
};
