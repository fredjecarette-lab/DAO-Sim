import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useOpenFeel } from "../../utils/haptics";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { cx } from "./cx";
import { InkIcon } from "./InkIcons";
import { EASE_GLIDE, GLIDE_IN, GLIDE_OUT } from "./Motion";
import { useWindowReady } from "./useWindowReady";
import { backdropCarriesOver, claimEscape, onCloseWindows, registerWindowLayer } from "../../utils/windowNav";

function useEscape(open: boolean, onClose: () => void, z = 50) {
  const ref = useRef(onClose);
  ref.current = onClose;
  useEffect(() => {
    if (!open) return;
    return claimEscape(z, () => ref.current());
  }, [open, z]);
}

export interface SheetProps {
  open: boolean;
  onClose: () => void;
  /** Title in the sheet header (also the dialog's accessible name). */
  title: React.ReactNode;
  /** Optional element left of the title (seal, thumbnail). */
  leading?: React.ReactNode;
  /** Muted line under the title. */
  subtitle?: React.ReactNode;
  children: React.ReactNode;
  /** Sticky footer (action buttons). */
  footer?: React.ReactNode;
  className?: string;
  /** Opened from inside a full-screen scene (z 55+): drawn above it instead of under it. */
  overScene?: boolean;
}

/**
 * Bottom sheet on phones (centred card on wide screens) over a dimmed backdrop.
 * Respects the bottom safe area; closes on backdrop tap, the ✕ button or Escape.
 */
export const Sheet: React.FC<SheetProps> = ({
  open,
  onClose,
  title,
  leading,
  subtitle,
  children,
  footer,
  className,
  overScene,
}) => {
  useEscape(open, onClose, overScene ? 80 : 50);
  useOpenFeel(open);
  const titleId = useRef(`sheet-${Math.random().toString(36).slice(2, 8)}`).current;
  // Portalled to <body> so it always sits above the shell (main is its own stacking context).
  return createPortal(
    <AnimatePresence>
      {open && (
        <SheetLayer
          key="sheet"
          onClose={onClose}
          titleId={titleId}
          title={title}
          leading={leading}
          subtitle={subtitle}
          footer={footer}
          className={className}
          overScene={overScene}
        >
          {children}
        </SheetLayer>
      )}
    </AnimatePresence>,
    document.body
  );
};

/**
 * Pull the sheet down by its handle or header to close it (playtest: "the little line on top can't be
 * dragged down"). The drag moves a wrapper around the panel (its own layer from the start, so the first pull
 * repaints nothing), and the veil behind lightens with the pull. Let go far enough or with a flick and the
 * sheet carries on down at the finger's speed and the veil fades, then the window closes (owner, Dec 2026:
 * the pull felt less smooth than the ✕: it stopped dead and restarted as a fresh slide); a short pull springs
 * back. Only transform and opacity change, written straight to the elements (no React render per move).
 */
export function useDragToClose(onClose: () => void) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: number; y0: number; dy: number; t: number; v: number; h: number } | null>(null);
  const closing = useRef(false);
  const set = (dy: number, ms: number, h = 400, ease = "cubic-bezier(0.22, 1, 0.36, 1)") => {
    const el = wrapRef.current;
    const veil = veilRef.current;
    if (el) {
      el.style.transition = ms ? `transform ${ms}ms ${ease}` : "none";
      el.style.transform = dy > 0 ? `translate3d(0, ${dy}px, 0)` : "";
    }
    if (veil) {
      veil.style.transition = ms ? `opacity ${ms}ms ${ease}` : "none";
      veil.style.opacity = dy > 0 ? String(Math.max(0, 1 - (dy / Math.max(1, h)) * 0.85)) : "";
    }
  };
  const onPointerDown = (e: React.PointerEvent) => {
    if (closing.current || e.button !== 0 || (e.target as HTMLElement).closest("button, a, input, select, textarea")) return;
    drag.current = { id: e.pointerId, y0: e.clientY, dy: 0, t: e.timeStamp, v: 0, h: wrapRef.current?.offsetHeight ?? 400 };
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dy = Math.max(0, e.clientY - d.y0);
    const dt = Math.max(1, e.timeStamp - d.t);
    // Smoothed, so one uneven sample does not decide a flick.
    d.v = d.v * 0.4 + ((dy - d.dy) / dt) * 0.6;
    d.dy = dy;
    d.t = e.timeStamp;
    set(dy, 0, d.h);
  };
  const onPointerEnd = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    const h = d.h;
    // Far enough (a quarter of the sheet, at least 80px) or a quick flick down closes it.
    if (d.dy > Math.max(80, h * 0.25) || (d.v > 0.6 && d.dy > 24)) {
      // Carry on down from the finger's speed (at least a brisk pace), easing out at the bottom.
      const rest = h + 24 - d.dy;
      const ms = Math.round(Math.min(280, Math.max(140, rest / Math.max(1.6, d.v * 1.2))));
      closing.current = true;
      set(h + 24, ms, h, "cubic-bezier(0.3, 0.7, 0.4, 1)");
      window.setTimeout(() => {
        onClose();
        // A window that must stay open (it ignores the close) springs back instead of staying away.
        window.setTimeout(() => {
          closing.current = false;
          if (wrapRef.current?.isConnected) set(0, 260, h);
        }, 420);
      }, ms);
    } else set(0, 220, h);
  };
  const grab = {
    onPointerDown,
    onPointerMove,
    onPointerUp: onPointerEnd,
    onPointerCancel: onPointerEnd,
    style: { touchAction: "none" } as React.CSSProperties,
  };
  return { wrapRef, veilRef, grab };
}

/** The open sheet (mounts with each opening, so it can wait for its pictures: useWindowReady). */
const SheetLayer: React.FC<Omit<SheetProps, "open"> & { titleId: string }> = ({
  onClose,
  titleId,
  title,
  leading,
  subtitle,
  children,
  footer,
  className,
  overScene,
}) => {
  const panelRef = useRef<HTMLDivElement>(null);
  // The page dims at once (the tap is felt); the sheet slides up when its pictures and lettering are
  // ready, so it never arrives with blanks that pop in.
  const ready = useWindowReady(panelRef);
  // Opened over (or straight after) another window: the dim carries over instead of fading in again.
  const [carry] = useState(backdropCarriesOver);
  useLayoutEffect(registerWindowLayer, []);
  // The top bar stays usable above it; tapping it closes the sheet (utils/windowNav.ts).
  useEffect(() => onCloseWindows(onClose), [onClose]);
  const { wrapRef, veilRef, grab } = useDragToClose(onClose);
  return (
    <motion.div
      className={`fixed inset-0 ${overScene ? "z-[80]" : "z-50"} flex items-end justify-center sm:items-center`}
      initial={{ opacity: 1 }}
      // Reopened while still closing, it must take touches again (see ParchmentDialog).
      animate={{ opacity: 1, pointerEvents: "auto" }}
      exit={{ opacity: 1, pointerEvents: "none" }}
    >
      {/* The veil's own wrapper lightens as the sheet is pulled down (useDragToClose). */}
      <div ref={veilRef} className="absolute inset-0" style={{ willChange: "opacity" }}>
      <motion.div
        aria-hidden="true"
        // A warm ink veil that darkens together with the slide (it used to go dark at once while the
        // sheet was still on its way: on a phone a near-full-height sheet then read as a black flash).
        className="absolute inset-0 bg-[rgba(22,16,10,0.42)]"
        onClick={onClose}
        initial={{ opacity: carry ? 1 : 0 }}
        animate={{ opacity: ready || carry ? 1 : 0 }}
        exit={{ opacity: 0, transition: { duration: GLIDE_OUT, ease: EASE_GLIDE } }}
        transition={{ duration: GLIDE_IN, ease: EASE_GLIDE }}
      />
      </div>
      <div ref={wrapRef} className="relative flex w-full max-w-[520px] justify-center" style={{ willChange: "transform" }}>
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={cx(
          "ui-sheet relative flex w-full max-w-[520px] flex-col overflow-hidden rounded-t-2xl shadow-[0_-8px_30px_rgba(10,10,16,0.35)] sm:rounded-2xl",
          className
        )}
        style={{
          maxHeight: "min(88dvh, calc(100dvh - var(--topbar-bottom, 0px) - 10px))",
          // Solid paper under the textures, and its own layer from the start: on Android a sliding
          // panel not yet painted showed the app's near-black background for a frame, text on black.
          backgroundColor: "var(--paper)",
          willChange: "transform",
          backfaceVisibility: "hidden",
        }}
        // Solid from the first frame and slides up from below (a fading sheet over the page
        // reads as a flicker).
        // A whole transform string (not x/y), so the slide runs on the compositor and stays
        // smooth even while the phone is busy building the sheet (x/y are driven frame by
        // frame from JavaScript and drop frames then: the sheet jumped in half-way up).
        initial={{ transform: "translateY(100%)" }}
        animate={{ transform: ready ? "translateY(0%)" : "translateY(100%)" }}
        exit={{ transform: "translateY(100%)", transition: { duration: GLIDE_OUT, ease: EASE_GLIDE } }}
        transition={{ duration: GLIDE_IN, ease: EASE_GLIDE }}
      >
        {/* The handle and the header are the grip: pull down to close. */}
        <div {...grab} className="shrink-0 cursor-grab select-none active:cursor-grabbing">
        <div aria-hidden="true" className="mx-auto mt-2 h-1 w-10 shrink-0 rounded-full bg-ink-3/40 sm:hidden" />
        <div className="ui-sheet-head relative flex shrink-0 items-center gap-3 px-5 pb-3.5 pt-3">
          {leading}
          <div className="min-w-0 flex-1">
            <h2 id={titleId} className="line-clamp-2 font-heading text-[17px] font-extrabold leading-snug text-ink">
              {title}
            </h2>
            {subtitle && <p className="mt-0.5 line-clamp-2 text-[12px] leading-snug text-ink-3">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="pressable -mr-1.5 grid h-11 w-11 shrink-0 place-items-center rounded-lg text-ink-2 hover:bg-ink/5"
          >
            <InkIcon name="close" size={20} />
          </button>
        </div>
        </div>
        <div className="smooth-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-5 pt-4">{children}</div>
        {footer && (
          <div className="ui-sheet-foot shrink-0 px-5 pt-3" style={{ paddingBottom: "calc(12px + var(--safe-bottom-ui))" }}>
            {footer}
          </div>
        )}
        {!footer && <div className="shrink-0" style={{ height: "var(--safe-bottom-ui)" }} />}
      </motion.div>
      </div>
    </motion.div>
  );
};

export interface FullScreenPageProps {
  open: boolean;
  onClose: () => void;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  /** Content pinned under the header (e.g. RibbonTabs). */
  toolbar?: React.ReactNode;
  children: React.ReactNode;
  /** Ref to the scrolling body (e.g. to reset scroll on tab change). */
  bodyRef?: React.Ref<HTMLDivElement>;
  /** The page's own dress (a book's parchment: index.css .book-paper) and its variables. */
  className?: string;
  style?: React.CSSProperties;
  /** A frame round the page (a themed book's: bookThemes.tsx ThemeFrame). The body then scrolls inside it, inset
   *  from the frame and fading out at its head and foot, so the text never runs under the frame. */
  frame?: React.ReactNode;
}

/** Full-screen paper page with a lacquer header (Journal etc.). Safe-area aware. */
export const FullScreenPage: React.FC<FullScreenPageProps> = ({
  open,
  onClose,
  title,
  subtitle,
  toolbar,
  children,
  bodyRef,
  className,
  style,
  frame,
}) => {
  useEscape(open, onClose);
  useOpenFeel(open);
  return createPortal(
    <AnimatePresence>
      {open && (
        <PageLayer key="page" onClose={onClose} title={title} subtitle={subtitle} toolbar={toolbar} bodyRef={bodyRef} className={className} style={style} frame={frame}>
          {children}
        </PageLayer>
      )}
    </AnimatePresence>,
    document.body
  );
};

/** The open page (mounts with each opening, so it can wait for its pictures: useWindowReady). */
const PageLayer: React.FC<Omit<FullScreenPageProps, "open">> = ({ onClose, title, subtitle, toolbar, children, bodyRef, className, style, frame }) => {
  const pageRef = useRef<HTMLDivElement>(null);
  const ready = useWindowReady(pageRef);
  // A page opens under the top bar, which stays usable; tapping it closes the page (utils/windowNav.ts).
  useEffect(() => onCloseWindows(onClose), [onClose]);
  return (
    <motion.div
      ref={pageRef}
      role="dialog"
      aria-modal="true"
      aria-label={typeof title === "string" ? title : undefined}
      className={`fixed inset-x-0 bottom-0 z-40 flex flex-col ${className ?? ""}`}
      // A full page: opaque from its first visible frame, rising a little into place. It waits (unseen)
      // until its pictures and lettering are ready, so it never rises half-drawn.
      initial={{ opacity: 0, transform: "translateY(28px)" }}
      animate={
        ready
          ? { opacity: 1, transform: "translateY(0px)", pointerEvents: "auto", transition: { duration: GLIDE_IN, ease: EASE_GLIDE, opacity: { duration: 0 } } }
          : { opacity: 0, transform: "translateY(28px)", pointerEvents: "auto" }
      }
      exit={{ opacity: 0, transform: "translateY(20px)", pointerEvents: "none", transition: { duration: 0.3, ease: EASE_GLIDE } }}
      transition={{ duration: GLIDE_IN, ease: EASE_GLIDE }}
      style={{
        top: "var(--topbar-bottom, 0px)",
        backgroundColor: "var(--paper)",
        willChange: "transform, opacity",
        backfaceVisibility: "hidden",
        backgroundImage:
          "var(--paper-noise), radial-gradient(120% 60% at 50% 0%, var(--paper-4) 0%, var(--paper) 55%, var(--paper-3) 100%)",
        ...style,
      }}
    >
      {/* The page's own title strip, in paper under the lacquer top bar (like a sheet's header). */}
      <header data-app-topbar="" className="ui-sheet-head relative shrink-0 bg-paper-2/80">
        <div className="mx-auto flex w-full max-w-3xl items-center gap-2 py-1.5 pl-4 pr-2">
          <div className="min-w-0 flex-1 leading-tight">
            <h2 className="line-clamp-2 font-heading text-[17px] font-extrabold leading-snug text-ink">{title}</h2>
            {subtitle && <div className="line-clamp-2 text-[11.5px] leading-snug text-ink-3">{subtitle}</div>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="pressable grid h-11 w-11 shrink-0 place-items-center rounded-lg text-ink-2 hover:bg-ink/5"
          >
            <InkIcon name="close" size={20} />
          </button>
        </div>
      </header>
      {frame ? (
        <div className="relative min-h-0 flex-1" style={{ marginBottom: "var(--safe-bottom)" }}>
          <div ref={bodyRef} className="page-framed-body smooth-scroll absolute overflow-y-auto overflow-x-hidden overscroll-contain">
            <div className="relative mx-auto w-full max-w-3xl px-4 pt-5 pb-8">
              {toolbar}
              {children}
            </div>
          </div>
          {frame}
        </div>
      ) : (
        <div ref={bodyRef} className="smooth-scroll relative min-h-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-contain">
          <div aria-hidden="true" className="ink-mountains pointer-events-none absolute inset-x-0 top-0 aspect-[20/9] opacity-70" />
          <div
            className="relative mx-auto w-full max-w-3xl px-4 pt-3"
            style={{ paddingBottom: "calc(24px + var(--safe-bottom))" }}
          >
            {toolbar}
            {children}
          </div>
        </div>
      )}
    </motion.div>
  );
};
