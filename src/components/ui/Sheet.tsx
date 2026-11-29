import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { cx } from "./cx";
import { InkIcon } from "./InkIcons";
import { EASE_INK } from "./Motion";
import { useWindowReady } from "./useWindowReady";
import { backdropCarriesOver, onCloseWindows, registerWindowLayer } from "../../utils/windowNav";

function useEscape(open: boolean, onClose: () => void) {
  const ref = useRef(onClose);
  ref.current = onClose;
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") ref.current();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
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
}) => {
  useEscape(open, onClose);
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
 * dragged down"). The drag moves a wrapper around the panel, so on release the panel's own exit slide
 * carries on from where the finger left it; a short pull springs back.
 */
export function useDragToClose(onClose: () => void) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: number; y0: number; dy: number; t: number; v: number } | null>(null);
  const set = (dy: number, animate: boolean) => {
    const el = wrapRef.current;
    if (!el) return;
    el.style.transition = animate ? "transform 0.22s cubic-bezier(0.22, 1, 0.36, 1)" : "none";
    el.style.transform = dy > 0 ? `translateY(${dy}px)` : "";
  };
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0 || (e.target as HTMLElement).closest("button, a, input, select, textarea")) return;
    drag.current = { id: e.pointerId, y0: e.clientY, dy: 0, t: e.timeStamp, v: 0 };
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dy = Math.max(0, e.clientY - d.y0);
    const dt = Math.max(1, e.timeStamp - d.t);
    d.v = (dy - d.dy) / dt;
    d.dy = dy;
    d.t = e.timeStamp;
    set(dy, false);
  };
  const onPointerEnd = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    const h = wrapRef.current?.offsetHeight ?? 400;
    // Far enough (a quarter of the sheet, at least 80px) or a quick flick down closes it.
    if (d.dy > Math.max(80, h * 0.25) || (d.v > 0.6 && d.dy > 24)) {
      onClose();
      // A window that must stay open (it ignores the close) springs back instead of hanging half-way.
      window.setTimeout(() => set(0, true), 420);
    } else set(0, true);
  };
  const grab = {
    onPointerDown,
    onPointerMove,
    onPointerUp: onPointerEnd,
    onPointerCancel: onPointerEnd,
    style: { touchAction: "none" } as React.CSSProperties,
  };
  return { wrapRef, grab };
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
  const { wrapRef, grab } = useDragToClose(onClose);
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 1, pointerEvents: "none" }}
    >
      <motion.div
        aria-hidden="true"
        // A warm ink veil that darkens together with the slide (it used to go dark at once while the
        // sheet was still on its way: on a phone a near-full-height sheet then read as a black flash).
        className="absolute inset-0 bg-[rgba(22,16,10,0.42)]"
        onClick={onClose}
        initial={{ opacity: carry ? 1 : 0 }}
        animate={{ opacity: ready || carry ? 1 : 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.26, ease: EASE_INK }}
      />
      <div ref={wrapRef} className="relative flex w-full max-w-[520px] justify-center">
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
        exit={{ transform: "translateY(100%)" }}
        transition={{ duration: 0.26, ease: EASE_INK }}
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
  /**
   * Keep the interactive tutorial visible while this page is open (it normally steps
   * aside for dialogs). Use for pages the tutorial itself navigates into.
   */
  tutorialHost?: boolean;
  /** Ref to the scrolling body (e.g. to reset scroll on tab change). */
  bodyRef?: React.Ref<HTMLDivElement>;
}

/** Full-screen paper page with a lacquer header (Journal etc.). Safe-area aware. */
export const FullScreenPage: React.FC<FullScreenPageProps> = ({
  open,
  onClose,
  title,
  subtitle,
  toolbar,
  children,
  tutorialHost = false,
  bodyRef,
}) => {
  useEscape(open, onClose);
  return createPortal(
    <AnimatePresence>
      {open && (
        <PageLayer key="page" onClose={onClose} title={title} subtitle={subtitle} toolbar={toolbar} tutorialHost={tutorialHost} bodyRef={bodyRef}>
          {children}
        </PageLayer>
      )}
    </AnimatePresence>,
    document.body
  );
};

/** The open page (mounts with each opening, so it can wait for its pictures: useWindowReady). */
const PageLayer: React.FC<Omit<FullScreenPageProps, "open">> = ({ onClose, title, subtitle, toolbar, children, tutorialHost = false, bodyRef }) => {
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
      data-tutorial-host={tutorialHost ? "" : undefined}
      className="fixed inset-x-0 bottom-0 z-40 flex flex-col"
      // A full page: opaque from its first visible frame, rising a little into place. It waits (unseen)
      // until its pictures and lettering are ready, so it never rises half-drawn.
      initial={{ opacity: 0, transform: "translateY(28px)" }}
      animate={
        ready
          ? { opacity: 1, transform: "translateY(0px)", transition: { duration: 0.26, ease: EASE_INK, opacity: { duration: 0 } } }
          : { opacity: 0, transform: "translateY(28px)" }
      }
      exit={{ opacity: 0, transform: "translateY(16px)", pointerEvents: "none" }}
      transition={{ duration: 0.26, ease: EASE_INK }}
      style={{
        top: "var(--topbar-bottom, 0px)",
        backgroundColor: "var(--paper)",
        willChange: "transform, opacity",
        backfaceVisibility: "hidden",
        backgroundImage:
          "var(--paper-noise), radial-gradient(120% 60% at 50% 0%, var(--paper-4) 0%, var(--paper) 55%, var(--paper-3) 100%)",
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
    </motion.div>
  );
};
