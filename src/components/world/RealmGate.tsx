// Entering a realm: its own gate opens onto the hall (owner, 31 Dec 2026: “a unique transition per realm … I like sleek
// and elegant”). One composition for all ten: the gate above, the realm's name and a line below, one quiet gesture, then the
// gate opens and you stand in the hall that already lies behind it. The pieces are carved in 3D (src/art/gates,
// scripts/table-art/gates.py); everything moves by transform and opacity alone, on one clock (realmGate.css).
import React, { useEffect, useRef, useState } from "react";
import { ThemeDivider, type PageTheme } from "../companions/bookThemes";
import { tableArt } from "../table/games/art";
import { cx } from "../ui";
import { holdHeavyWork } from "../../utils/motionBusy";
import "./realmGate.css";

const ART = import.meta.glob("../../art/gates/*.webp", { eager: true, query: "?url", import: "default" }) as Record<string, string>;
const BY_ID = new Map(Object.entries(ART).map(([p, url]) => [p.split("/").pop()!.replace(".webp", ""), url]));
const art = (id: string) => BY_ID.get(id);

const Img: React.FC<{ id: string; className?: string; style?: React.CSSProperties }> = ({ id, className, style }) => (
  <img src={art(id)} alt="" draggable={false} className={cx("max-w-none select-none", className)} style={style} />
);
const Pair: React.FC<{ id: string; className: string }> = ({ id, className }) => (
  <>
    <Img id={id} className={cx(className, "rg-l")} />
    <span className={cx(className, "rg-r")}>
      <Img id={id} className="rg-flip h-full w-full object-cover" />
    </span>
  </>
);

type GateKind = "mist" | "lotus" | "bamboo" | "frost" | "blade" | "doors" | "scroll" | "stars" | "eclipse" | "velvet";
const GATE: Record<string, GateKind> = {
  azure_mist_valley: "mist",
  crimson_lotus_gorge: "lotus",
  emerald_bamboo_sanctuary: "bamboo",
  frostveil_domain: "frost",
  ashen_blade_wastes: "blade",
  jade_merchant_city: "doors",
  immortal_citadel: "scroll",
  starfall_celestial_court: "stars",
  crimson_eclipse_abyss: "eclipse",
  velvet_abyss_citadel: "velvet",
};

/** The bamboo: where each stem stands (% of the width), which one, how wide, and how far back. */
const STEMS = [
  { x: 6, s: 2, w: 15, far: 1 }, { x: 25, s: 0, w: 14, far: 1 }, { x: 44, s: 2, w: 13, far: 1 }, { x: 62, s: 0, w: 14, far: 1 }, { x: 80, s: 2, w: 15, far: 1 }, { x: 96, s: 0, w: 14, far: 1 },
  { x: 0, s: 1, w: 21, far: 0 }, { x: 19, s: 0, w: 19, far: 0 }, { x: 36, s: 1, w: 18, far: 0 }, { x: 68, s: 2, w: 18, far: 0 }, { x: 85, s: 1, w: 20, far: 0 }, { x: 101, s: 0, w: 21, far: 0 },
];

const Pieces: React.FC<{ kind: GateKind }> = ({ kind }) => {
  switch (kind) {
    case "mist":
      return (
        <>
          <Img id="ridge0" className="rg-ridge rg-ridge-0" />
          <Img id="bank" className="rg-bank rg-bank-l" />
          <Img id="ridge1" className="rg-ridge rg-ridge-1" />
          <span className="rg-crane-way">
            <span className="rg-crane">
              <img src={tableArt("crane")} alt="" draggable={false} className="max-w-none" />
            </span>
          </span>
          <Img id="bank" className="rg-bank rg-bank-r" />
          <Img id="ridge2" className="rg-ridge rg-ridge-2" />
          <Img id="veil" className="rg-veil" />
        </>
      );
    case "lotus":
      return (
        <span className="rg-centre rg-lotus">
          <span className="rg-glow" />
          {[0, 1, 2].map((i) => (
            <span key={i} className={`rg-petals rg-petals-${i}`}>
              <Img id={`lotus${i}`} className="h-full w-full" />
            </span>
          ))}
        </span>
      );
    case "bamboo":
      return (
        <>
          {STEMS.map((s, i) => (
            <span key={i} className={cx("rg-stem", s.far ? "rg-stem-far" : "", s.x < 50 ? "rg-stem-l" : "rg-stem-r")} style={{ left: `${s.x - s.w / 2}%`, width: `${s.w}%`, "--n": Math.abs(s.x - 50) / 50 } as React.CSSProperties}>
              <Img id={`stem${s.s}${s.far ? "_far" : ""}`} className="h-full w-full object-cover" style={{ objectPosition: `50% ${(i * 37) % 100}%` }} />
            </span>
          ))}
          <Pair id="leaves" className="rg-leaves" />
        </>
      );
    case "frost":
      return (
        <>
          <span className="rg-centre rg-crystal">
            <span className="rg-glow" />
            <Img id="crystal" className="rg-crystal-ice h-full w-full" />
          </span>
          <Img id="frost" className="rg-frost" />
        </>
      );
    case "blade":
      return (
        <>
          <span className="rg-half rg-half-a">
            <Img id="glass" className="h-full w-full object-cover" />
          </span>
          <span className="rg-half rg-half-b">
            <Img id="glass" className="h-full w-full object-cover" />
          </span>
          <span className="rg-cut">
            <span className="rg-cut-glow" />
            <span className="rg-cut-line" />
          </span>
        </>
      );
    case "doors":
      return (
        <span className="rg-doors">
          <span className="rg-door rg-door-l">
            <Img id="door" className="h-full w-full object-cover" />
          </span>
          <span className="rg-door rg-door-r">
            <Img id="door" className="rg-flip h-full w-full object-cover" />
          </span>
          <span className="rg-seam" />
        </span>
      );
    case "scroll":
      return (
        <>
          {(["a", "b"] as const).map((k) => (
            <span key={k} className={`rg-silk rg-silk-${k}`} style={{ backgroundImage: `var(--silk-lit), url(${art("silk")})` }}>
              <span className="rg-silk-edge" />
              <Img id="roller" className="rg-roller" />
            </span>
          ))}
          <span className="rg-between" />
        </>
      );
    case "stars":
      return (
        <>
          <span className="rg-sky" />
          <span className="rg-centre rg-orrery">
            <span className="rg-glow" />
            {[0, 1, 2].map((i) => (
              <span key={i} className={`rg-ring rg-ring-${i}`}>
                <Img id={`ring${i}`} className="h-full w-full" />
              </span>
            ))}
          </span>
        </>
      );
    case "eclipse":
      return (
        <span className="rg-centre rg-eclipse">
          <Img id="corona" className="rg-corona" />
          <Img id="sun" className="rg-sun" />
          <Img id="moon" className="rg-moon" />
        </span>
      );
    case "velvet":
      return (
        <>
          <Pair id="curtain" className="rg-curtain" />
          {[18, 74, 46].map((x, i) => (
            <span key={x} className="rg-wisp" style={{ left: `${x}%`, top: `${[24, 38, 14][i]}%`, animationDelay: `${0.4 + i * 0.35}s` }} />
          ))}
        </>
      );
  }
};

/** How long the gate stands before it opens (a longer line a little longer), and how long it takes to open. */
const standMs = (line = "") => Math.min(4800, Math.max(3000, 2200 + line.length * 14));
const OPEN_MS = 1300;

export const RealmGate: React.FC<{
  realmId: string;
  eyebrow: string;
  title: string;
  line?: string;
  theme: PageTheme;
  /** The hall's painting: the gate waits for it (at most a second and a half more). */
  behind?: string;
  /** The gate begins to open: the hall comes forward. */
  onOpening: () => void;
  onDone: () => void;
}> = ({ realmId, eyebrow, title, line, theme, behind, onOpening, onDone }) => {
  const kind = GATE[realmId] ?? "mist";
  const [ready, setReady] = useState(false);
  const [opening, setOpening] = useState(false);
  const root = useRef<HTMLButtonElement>(null);
  const cb = useRef({ onOpening, onDone });
  cb.current = { onOpening, onDone };
  // The pieces come in together, once they are decoded.
  useEffect(() => {
    let live = true;
    const all = [...(root.current?.querySelectorAll("img") ?? [])].map((i) => i.decode().catch(() => undefined));
    const go = () => live && setReady(true);
    void Promise.all(all).then(go);
    const t = window.setTimeout(go, 900);
    return () => {
      live = false;
      window.clearTimeout(t);
    };
  }, []);
  useEffect(() => {
    if (!ready || opening) return;
    let live = true;
    const open = () => live && setOpening(true);
    const t = window.setTimeout(() => {
      if (!behind) return open();
      const img = new Image();
      img.src = behind;
      void Promise.race([img.decode().catch(() => undefined), new Promise((r) => window.setTimeout(r, 1500))]).then(open);
    }, standMs(line));
    return () => {
      live = false;
      window.clearTimeout(t);
    };
  }, [ready, opening, behind, line]);
  useEffect(() => {
    if (!opening) return;
    holdHeavyWork(OPEN_MS);
    cb.current.onOpening();
    const t = window.setTimeout(() => cb.current.onDone(), OPEN_MS);
    return () => window.clearTimeout(t);
  }, [opening]);

  return (
    <button ref={root} type="button" data-haptic="none" onClick={() => ready && setOpening(true)} aria-label="Go on" className={cx("rg cs-dark", `rgk-${kind}`, ready && "rg-in", opening && "rg-open")}>
      <span aria-hidden className="rg-ground" />
      <span aria-hidden className="rg-pieces">
        <Pieces kind={kind} />
      </span>
      <span aria-hidden className="rg-dusk" />
      <span className="rg-words">
        <span className="rg-word text-[11.5px] font-bold uppercase tracking-[0.32em] text-[color:var(--book-ink)]">{eyebrow}</span>
        <span className="rg-word mt-2 font-heading text-[28px] leading-tight text-white">{title}</span>
        <ThemeDivider theme={theme} className="rg-word mt-3" />
        {line && <span className="rg-word mt-3 max-w-[22rem] text-[14.5px] italic leading-[1.65] text-white/90">{line}</span>}
      </span>
    </button>
  );
};
