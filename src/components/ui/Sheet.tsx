import React, { useEffect, useRef } from "react";
import { cx } from "./cx";
import { InkIcon } from "./InkIcons";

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
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
      <div aria-hidden="true" className="anim-fade absolute inset-0 bg-[#140e09]/55" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={cx(
          "anim-sheet-up relative flex max-h-[88dvh] w-full max-w-[520px] flex-col overflow-hidden rounded-t-2xl bg-paper-2 shadow-[0_-8px_30px_rgba(20,12,6,0.35)] sm:rounded-2xl",
          className
        )}
        style={{ backgroundImage: "var(--paper-noise)" }}
      >
        <div aria-hidden="true" className="mx-auto mt-2 h-1 w-10 shrink-0 rounded-full bg-ink-3/40 sm:hidden" />
        <div className="flex shrink-0 items-center gap-3 border-b border-[color:var(--hairline)] px-4 pb-3 pt-2.5">
          {leading}
          <div className="min-w-0 flex-1">
            <h2 id={titleId} className="truncate font-heading text-[17px] font-extrabold text-ink">
              {title}
            </h2>
            {subtitle && <p className="truncate text-[12px] text-ink-3">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="-mr-1.5 grid h-11 w-11 shrink-0 place-items-center rounded-lg text-ink-2 hover:bg-ink/5"
          >
            <InkIcon name="close" size={20} />
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-3">{children}</div>
        {footer && (
          <div
            className="shrink-0 border-t border-[color:var(--hairline)] px-4 pt-3"
            style={{ paddingBottom: "calc(12px + var(--safe-bottom))" }}
          >
            {footer}
          </div>
        )}
        {!footer && <div className="shrink-0" style={{ height: "var(--safe-bottom)" }} />}
      </div>
    </div>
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
  if (!open) return null;
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={typeof title === "string" ? title : undefined}
      data-tutorial-host={tutorialHost ? "" : undefined}
      className="anim-fade fixed inset-0 z-40 flex flex-col"
      style={{
        backgroundColor: "var(--paper)",
        backgroundImage:
          "var(--paper-noise), radial-gradient(120% 60% at 50% 0%, #f7eedb 0%, var(--paper) 55%, #e4d3ae 100%)",
      }}
    >
      <header
        data-app-topbar=""
        className="ui-lacquer shrink-0 border-b-2 border-gold"
        style={{ paddingTop: "var(--safe-top)" }}
      >
        <div className="mx-auto flex h-[var(--topbar-h)] w-full max-w-3xl items-center gap-2 px-2">
          <button
            type="button"
            onClick={onClose}
            aria-label="Back"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-lg text-[#f3e6c8] hover:bg-white/5"
          >
            <InkIcon name="back" size={22} />
          </button>
          <div className="min-w-0 flex-1 leading-tight">
            <div className="truncate font-heading text-[17px] font-bold tracking-[0.02em]">{title}</div>
            {subtitle && <div className="truncate text-[11px] text-gold-2">{subtitle}</div>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-gold-2/45 text-[#f3e6c8] hover:bg-white/5"
          >
            <InkIcon name="close" size={18} />
          </button>
        </div>
      </header>
      <div ref={bodyRef} className="relative min-h-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-contain">
        <div aria-hidden="true" className="ink-mountains pointer-events-none absolute inset-x-0 top-0 h-56 opacity-[0.12]" />
        <div
          className="relative mx-auto w-full max-w-3xl px-4 pt-3"
          style={{ paddingBottom: "calc(24px + var(--safe-bottom))" }}
        >
          {toolbar}
          {children}
        </div>
      </div>
    </div>
  );
};
