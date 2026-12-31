// A bride's great moments as full-screen pages over the phone's top bar: one painting per page (weddingArt), the
// prose beneath, and a button to turn to the next. Shared by the household wedding and the realm sovereigns' pact
// and wedding (DomainCourtPanel).
import React, { useState } from "react";
import type { Companion } from "../../types/game";
import { ParchmentDialog } from "../cultivate/ParchmentDialog";
import { Button, InkIcon, Seal } from "../ui";
import { sceneText } from "../ui/SceneText";
import { DaoImg } from "../DaoImg";
import { weddingArt, type WeddingStage } from "./weddingArt";
import { maidenLook } from "./maidenLook";
import { MaidenProse, MaidenWindow } from "./MaidenScene";

export interface WeddingPage {
  title: string;
  stage: WeddingStage;
  text: string;
  /** A painting other than the stage's (dream scenes). */
  art?: string;
  glyph?: string;
  /** Shown under the prose (e.g. the court's toasts). */
  extra?: React.ReactNode;
}

export const WeddingProse: React.FC<{ text: string }> = ({ text }) => (
  <div className="space-y-2.5">
    {text.split(/\n\n+/).map((p, i) => (
      <p key={i} className="text-[14px] leading-relaxed text-ink">
        {sceneText(p, "text-ink-3")}
      </p>
    ))}
  </div>
);

/** The full-screen frame: the painting for `stage` on top, `children` beneath, `footer` pinned. */
export const WeddingFrame: React.FC<{
  /** The companion whose painting stands in when `art` is missing (none: the dark frame alone). */
  c?: Companion;
  stage: WeddingStage;
  title: string;
  onClose: () => void;
  footer?: React.ReactNode;
  children: React.ReactNode;
  art?: string;
  glyph?: string;
  /** Crop and tint for the painting (object-position, filter), e.g. a venture painting's focus. */
  artStyle?: React.CSSProperties;
  /** A landscape painting (16:9, e.g. a venture's): shown whole across the width, the title beneath it. */
  wide?: boolean;
}> = ({ c, stage, title, onClose, footer, children, art, glyph, artStyle, wide }) => (
  <ParchmentDialog
    open
    onClose={onClose}
    fullscreen
    z={60}
    bare
    title={title}
    hero={
      <div className={`relative w-full overflow-hidden bg-[#17181d] ${wide ? "pt-[var(--hero-top,0px)]" : "h-[calc(46dvh+var(--hero-top,0px))]"}`}>
        {wide ? (
          <div className="relative aspect-[16/9] w-full overflow-hidden">
            <DaoImg key={art ?? stage} src={art ?? (c ? weddingArt(c.id, stage, c.portraitUrl) ?? c.portraitUrl : "")} alt={c?.name ?? title} className="h-full w-full object-cover" style={artStyle} />
          </div>
        ) : (
          <>
            <DaoImg key={art ?? stage} src={art ?? (c ? weddingArt(c.id, stage, c.portraitUrl) ?? c.portraitUrl : "")} alt={c?.name ?? title} className="h-full w-full object-cover object-top" style={artStyle} />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14151a]/90 via-transparent to-[#14151a]/40" />
          </>
        )}
        <div className={`pointer-events-none flex items-end gap-2.5 px-4 pb-3 ${wide ? "pt-3" : "absolute inset-x-0 bottom-0"}`}>
          <Seal glyph={glyph ?? (stage === "proposal" ? "緣" : "囍")} tone="vermilion" size={36} />
          <h2 className="font-heading text-[22px] leading-tight text-[#fbfaf6]">{title}</h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="pressable absolute right-2.5 top-[calc(var(--hero-top,0px)+10px)] grid h-11 w-11 place-items-center rounded-full round-lacquer"
        >
          <InkIcon name="close" size={18} />
        </button>
      </div>
    }
    footer={footer}
  >
    {children}
  </ParchmentDialog>
);

/** Several pages in a row; the last button closes. */
export const WeddingPages: React.FC<{ c: Companion; pages: WeddingPage[]; onClose: () => void; doneLabel?: string }> = ({
  c,
  pages,
  onClose,
  doneLabel = "Begin your life together",
}) => {
  const [i, setI] = useState(0);
  const page = pages[Math.min(i, pages.length - 1)];
  if (!page) return null;
  const last = i >= pages.length - 1;
  const next = (
    <Button variant="gold" fx={last ? "shimmer" : undefined} block onClick={() => (last ? onClose() : setI(i + 1))}>
      {last ? doneLabel : pages[i + 1].title}
    </Button>
  );
  // A realm sovereign's pact and wedding play in her colours, a window to each page, like her campaign.
  const look = maidenLook(c.id);
  if (look)
    return (
      <MaidenWindow
        look={look}
        momentKey={`${c.id}_${i}_${page.title}`}
        art={page.art ?? weddingArt(c.id, page.stage, c.portraitUrl) ?? c.portraitUrl}
        plate="tall"
        title={page.title}
        eyebrow={c.name}
        portrait={c.portraitUrl}
        portraitAlt={c.name}
        onClose={onClose}
        footer={next}
      >
        <MaidenProse text={page.text} />
        {page.extra}
      </MaidenWindow>
    );
  return (
    <WeddingFrame
      c={c}
      stage={page.stage}
      art={page.art}
      glyph={page.glyph}
      title={page.title}
      onClose={onClose}
      footer={
        <Button variant="gold" fx={last ? "shimmer" : undefined} block onClick={() => (last ? onClose() : setI(i + 1))}>
          {last ? doneLabel : pages[i + 1].title}
        </Button>
      }
    >
      <WeddingProse key={i} text={page.text} />
      {page.extra}
    </WeddingFrame>
  );
};
