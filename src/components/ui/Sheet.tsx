import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { cx } from "./cx";
import { InkIcon } from "./InkIcons";
import { EASE_INK } from "./Motion";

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
        <motion.div
          key="sheet"
          className="fixed inset-0 z-50 flex items-end justify-center sm:items-center"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 1, pointerEvents: "none" }}
        >
          <motion.div
            aria-hidden="true"
            className="absolute inset-0 bg-[#0f1013]/55"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className={cx(
              "relative flex max-h-[88dvh] w-full max-w-[520px] flex-col overflow-hidden rounded-t-2xl bg-paper-2 shadow-[0_-8px_30px_rgba(10,10,16,0.35)] sm:rounded-2xl",
              className
            )}
            style={{ backgroundImage: "var(--paper-noise)" }}
            // Solid from the first frame and slides up from below (a fading sheet over the page
            // reads as a flicker).
            // A whole transform string (not x/y), so the slide runs on the compositor and stays
            // smooth even while the phone is busy building the sheet (x/y are driven frame by
            // frame from JavaScript and drop frames then: the sheet jumped in half-way up).
            initial={{ transform: "translateY(100%)" }}
            animate={{ transform: "translateY(0%)" }}
            exit={{ transform: "translateY(100%)" }}
            transition={{ duration: 0.26, ease: EASE_INK }}
          >
            <div aria-hidden="true" className="mx-auto mt-2 h-1 w-10 shrink-0 rounded-full bg-ink-3/40 sm:hidden" />
            <div className="flex shrink-0 items-center gap-3 border-b border-[color:var(--hairline)] px-5 pb-3.5 pt-3">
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
            <div className="smooth-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-5 pt-4">{children}</div>
            {footer && (
              <div
                className="shrink-0 border-t border-[color:var(--hairline)] px-5 pt-3"
                style={{ paddingBottom: "calc(12px + var(--safe-bottom))" }}
              >
                {footer}
              </div>
            )}
            {!footer && <div className="shrink-0" style={{ height: "var(--safe-bottom)" }} />}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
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
    <motion.div
      key="page"
      role="dialog"
      aria-modal="true"
      aria-label={typeof title === "string" ? title : undefined}
      data-tutorial-host={tutorialHost ? "" : undefined}
      className="fixed inset-0 z-40 flex flex-col"
      // A full page: opaque from the first frame, rising a little into place.
      initial={{ opacity: 1, transform: "translateY(28px)" }}
      animate={{ opacity: 1, transform: "translateY(0px)" }}
      exit={{ opacity: 0, transform: "translateY(16px)", pointerEvents: "none" }}
      transition={{ duration: 0.26, ease: EASE_INK }}
      style={{
        backgroundColor: "var(--paper)",
        backgroundImage:
          "var(--paper-noise), radial-gradient(120% 60% at 50% 0%, #fbfaf6 0%, var(--paper) 55%, #e4d3ae 100%)",
      }}
    >
      <header
        data-app-topbar=""
        className="ui-lacquer shrink-0 border-b-2 border-gold"
        style={{ paddingTop: "var(--safe-top)" }}
      >
        <div className="mx-auto flex min-h-[var(--topbar-h)] py-1.5 w-full max-w-3xl items-center gap-2 px-2">
          <button
            type="button"
            onClick={onClose}
            aria-label="Back"
            className="pressable grid h-11 w-11 shrink-0 place-items-center rounded-lg text-[#f1eee6] hover:bg-white/5"
          >
            <InkIcon name="back" size={22} />
          </button>
          <div className="min-w-0 flex-1 leading-tight">
            <div className="line-clamp-2 font-heading text-[17px] font-bold leading-snug tracking-[0.02em]">{title}</div>
            {subtitle && <div className="line-clamp-2 text-[11px] leading-snug text-gold-2">{subtitle}</div>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="pressable grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-gold-2/45 text-[#f1eee6] hover:bg-white/5"
          >
            <InkIcon name="close" size={18} />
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
    )}
    </AnimatePresence>,
    document.body
  );
};
