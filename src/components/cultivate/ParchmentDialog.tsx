import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useOpenFeel } from "../../utils/haptics";
import { createPortal } from "react-dom";
import { AnimatePresence, InkIcon, cx, motion } from "../ui";
import { useWindowReady } from "../ui/useWindowReady";
import { useDragToClose } from "../ui/Sheet";
import { EASE_GLIDE, GLIDE_IN, GLIDE_OUT } from "../ui/Motion";
import { useIsPresent } from "motion/react";
import { backdropCarriesOver, claimEscape, holdSceneCover, onCloseWindows, registerWindowLayer } from "../../utils/windowNav";

export interface ParchmentDialogProps {
  open: boolean;
  onClose: () => void;
  /** Title in the header (also the accessible name). */
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  /** Optional element left of the title (seal, portrait). */
  leading?: React.ReactNode;
  /** Accessible label of the ✕ button (kept stable for tests and screen readers). */
  closeLabel?: string;
  /** Edge-to-edge art above the header (scene illustration). Rendered inside the scroll body. */
  hero?: React.ReactNode;
  /** Hide the text header (the hero carries the title + its own close button). */
  bare?: boolean;
  /** Sticky footer (action buttons). */
  footer?: React.ReactNode;
  /** `sheet`: bottom sheet on phones (default). `center`: centred card on every width. */
  placement?: "sheet" | "center";
  /** Max width of the card. */
  width?: "md" | "lg";
  /** Stack above other dialogs (e.g. a scene that opens over the Journal). */
  z?: number;
  /** A story scene filling the whole phone, its art running up under the status bar like the dialogue
   *  screen; a dark band now clears the status bar above the painting, so `--hero-top` is 0 and heroes keep
   *  using `top: calc(var(--hero-top) + 8px)` unchanged). */
  fullscreen?: boolean;
  className?: string;
  bodyClassName?: string;
  children: React.ReactNode;
}

/**
 * Paper/scroll dialog shared by the Cultivate-area modals (settings, guide, creator,
 * dispatch, pivotal scene, Samsara). Same look and motion as the ui Sheet, plus a
 * configurable close label, an optional hero illustration and a centred placement.
 * Portalled to <body>; closes on backdrop tap, ✕ or Escape.
 */
export const ParchmentDialog: React.FC<ParchmentDialogProps> = (props) => {
  const { open, onClose } = props;
  useOpenFeel(open);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    if (!open) return;
    return claimEscape(props.z ?? 50, () => closeRef.current(), Boolean(props.fullscreen));
  }, [open, props.z, props.fullscreen]);
  const titleId = useRef(`pd-${Math.random().toString(36).slice(2, 8)}`).current;

  return createPortal(
    <AnimatePresence>
      {open && (
        <DialogLayer key="pd" {...props} titleId={titleId} />
      )}
    </AnimatePresence>,
    document.body
  );
};

/** The open dialog (mounts with each opening, so it can wait for its pictures: useWindowReady). */
const DialogLayer: React.FC<ParchmentDialogProps & { titleId: string }> = ({
  onClose,
  title,
  subtitle,
  leading,
  closeLabel = "Close",
  hero,
  bare = false,
  footer,
  placement = "sheet",
  width = "md",
  z = 50,
  fullscreen = false,
  className,
  bodyClassName,
  children,
  titleId,
}) => {
  const center = placement === "center" || fullscreen;
  const panelRef = useRef<HTMLDivElement>(null);
  // The page dims at once (the tap is felt); the card arrives when its pictures and lettering are ready.
  const ready = useWindowReady(panelRef);
  // A bottom sheet (with its handle) closes when pulled down by the handle or header, like Sheet.
  const { wrapRef, veilRef, grab } = useDragToClose(onClose);
  // Opened over (or straight after) another window: the dim carries over instead of fading in again.
  const [carry] = useState(backdropCarriesOver);
  useLayoutEffect(registerWindowLayer, []);
  // A window (the default layer) sits under the top bar, which stays usable and closes it when tapped;
  // a story moment (z above 50) covers the whole screen instead (utils/windowNav.ts).
  const windowed = z <= 50;
  // A full-screen scene covers the page (its loops pause and it stops drawing); a card above the scenes' line
  // only pauses them. Lifted as it starts to leave, so its exit shows the page.
  const present = useIsPresent();
  const scene = fullscreen ? "cover" : windowed ? null : "still";
  useLayoutEffect(() => (scene && present ? holdSceneCover(scene) : undefined), [scene, present]);
  // A bottom sheet looks like ui/Sheet (same paper, gutters, header and body), whoever opens it.
  const sheet = !center;
  useEffect(() => (windowed && onClose ? onCloseWindows(onClose) : undefined), [windowed, onClose]);
  return (
    <motion.div
      className={cx(
        "fixed inset-0 flex justify-center",
        fullscreen ? "items-stretch" : center ? "items-center p-3" : "items-end sm:items-center sm:p-4"
      )}
      style={{
        zIndex: z,
        // A window opens under the top bar; a scene covers it but keeps clear of the camera cutout and the
        // gesture bar (it used to reach the status bar on tall phones).
        paddingTop: fullscreen ? 0 : windowed ? `calc(var(--topbar-bottom, 0px) + ${center ? 10 : 0}px)` : `calc(var(--safe-top) + ${center ? 10 : 0}px)`,
        // A centred window sits midway between the top bar and the bottom menu, clear of both (owner, Dec 2026:
        // the card overlapped the menu when centred on the whole screen).
        paddingBottom: fullscreen
          ? 0
          : center
          ? windowed
            ? "calc(var(--nav-h) + max(var(--safe-bottom), 8px) + 12px)"
            : "calc(var(--safe-bottom-ui) + 6px)"
          : undefined,
      }}
      initial={{ opacity: 1 }}
      // Touch comes back by name: reopened while still closing (the Walk's next moment, on Auto), the window kept the
      // exit's "none" and could not be tapped at all, ✕ included.
      animate={{ opacity: 1, pointerEvents: "auto" }}
      exit={{ opacity: 1, pointerEvents: "none" }}
    >
      <div ref={veilRef} className="absolute inset-0" style={{ willChange: "opacity" }}>
      <motion.div
        aria-hidden="true"
        // A warm ink veil that darkens together with the card (it used to go dark at once while the
        // card was still on its way, which read as a black flash on a phone). Story moments, which
        // cover the whole screen, keep a deeper veil.
        className={cx("absolute inset-0", windowed ? "bg-[rgba(22,16,10,0.42)]" : "bg-[#0f1013]/60")}
        onClick={onClose}
        initial={{ opacity: carry ? 1 : 0 }}
        animate={{ opacity: ready || carry ? 1 : 0 }}
        exit={{ opacity: 0, transition: { duration: GLIDE_OUT, ease: EASE_GLIDE } }}
        transition={{ duration: GLIDE_IN, ease: EASE_GLIDE }}
      />
      </div>
      <div ref={wrapRef} className={cx("relative flex w-full justify-center", fullscreen ? "h-full" : width === "lg" ? "max-w-[640px]" : "max-w-[520px]")} style={center ? undefined : { willChange: "transform" }}>
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={cx(
          "relative flex w-full flex-col overflow-hidden shadow-[0_-8px_30px_rgba(10,10,16,0.35)]",
          sheet ? "ui-sheet" : "bg-paper-2",
          fullscreen ? "h-full" : center ? "max-h-[92dvh] rounded-2xl" : "rounded-t-2xl sm:rounded-2xl",
          fullscreen ? "" : width === "lg" ? "max-w-[640px]" : "max-w-[520px]",
          className
        )}
        style={{
          ...(sheet ? { backgroundColor: "var(--paper)" } : { backgroundImage: "var(--paper-noise)" }),
          // Its own layer from the start (see Sheet): painted before it moves, never black for a frame.
          willChange: center ? "transform, opacity" : "transform",
          backfaceVisibility: "hidden",
          // The band (or the paper header's strip) already clears the status bar, so heroes start at 0.
          ["--hero-top" as string]: "0px",
          maxHeight: fullscreen
            ? "none"
            : windowed
            ? `min(${center ? 92 : 88}dvh, calc(100dvh - var(--topbar-bottom, 0px) - ${center ? "22px - var(--nav-h) - max(var(--safe-bottom), 8px)" : "10px"}))`
            : `calc(100dvh - var(--safe-top) - ${center ? "var(--safe-bottom-ui) - 26px" : "10px"})`,
        }}
        // Solid from its first visible frame: a half-transparent card over the page reads as a flicker
        // (text on text). Sheets slide up from below; centred cards grow slightly into place. Both
        // wait (unseen) until the pictures and lettering are ready.
        // Whole transform strings (not x/y/scale), so it runs on the compositor and stays smooth
        // while the phone is busy building the content.
        // A full-screen scene rises 26 px into place and leaves with a short fade and drop, like every scene
        // (ui/useSceneLayer: .anim-window-rise, .anim-scene-out).
        initial={fullscreen ? { opacity: 0, transform: "translateY(26px)" } : center ? { opacity: 0, transform: "translateY(10px) scale(0.96)" } : { transform: "translateY(100%)" }}
        animate={
          !ready
            ? fullscreen
              ? { opacity: 0, transform: "translateY(26px)" }
              : center
              ? { opacity: 0, transform: "translateY(10px) scale(0.96)" }
              : { transform: "translateY(100%)" }
            : fullscreen
            ? { opacity: 1, transform: "translateY(0px)", transition: { duration: GLIDE_IN, ease: EASE_GLIDE, opacity: { duration: 0 } } }
            : center
            ? // Turns solid quickly (a half-transparent card over the page reads as text on text).
              { opacity: 1, transform: "translateY(0px) scale(1)", transition: { duration: GLIDE_IN, ease: EASE_GLIDE, opacity: { duration: 0.1 } } }
            : { transform: "translateY(0%)" }
        }
        exit={
          fullscreen
            ? { opacity: 0, transform: "translateY(12px)", transition: { duration: GLIDE_OUT, ease: EASE_GLIDE } }
            : center
            ? { opacity: 0, transform: "translateY(8px) scale(0.97)", transition: { duration: 0.28, ease: EASE_GLIDE } }
            : { transform: "translateY(100%)", transition: { duration: GLIDE_OUT, ease: EASE_GLIDE } }
        }
        transition={{ duration: GLIDE_IN, ease: EASE_GLIDE }}
      >
        <div {...(!center && !hero ? grab : {})} className={cx("shrink-0", !center && !hero && "cursor-grab select-none active:cursor-grabbing")}>
        {!center && !hero && (
          <div aria-hidden="true" className="mx-auto mt-2 h-1 w-10 shrink-0 rounded-full bg-ink-3/40 sm:hidden" />
        )}
        {/* Full screen with a paper header: a lacquer strip behind the status bar keeps its light icons legible. */}
        {fullscreen && !bare && <div aria-hidden="true" className="ui-lacquer shrink-0" style={{ height: "var(--safe-top)" }} />}
        {/* Full screen with a painting: it starts below the status bar and the camera, on a dark band, so the
            phone's icons never sit on a face and the whole picture shows (playtest); the top bar's lacquer and gold
            stardust, so it matches the app's header and the start-up screen. */}
        {fullscreen && bare && <div aria-hidden="true" data-loot-top="" className="ui-lacquer shrink-0" style={{ height: "var(--safe-top)" }} />}
        {!bare && (
          <div
            className={cx(
              "flex shrink-0 items-center gap-3",
              sheet ? "ui-sheet-head relative px-5 pb-3.5 pt-3" : "border-b border-[color:var(--hairline)] px-4 pb-2.5 pt-2.5"
            )}
            // A full-screen scene covers the bottom bar: the loot feed sits under this header, over the painting,
            // instead of over the scene's last lines and its button (RewardFlyOverlay feedBase).
            data-loot-top={fullscreen ? "" : undefined}
          >
            {leading}
            <div className="min-w-0 flex-1">
              <h2 id={titleId} className={cx("font-heading text-[17px] font-extrabold text-ink", sheet ? "line-clamp-2 leading-snug" : "leading-tight")}>
                {title}
              </h2>
              {subtitle && <p className={cx("mt-0.5 text-[12px] text-ink-3", sheet ? "line-clamp-2 leading-snug" : "truncate")}>{subtitle}</p>}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={closeLabel}
              className="pressable -mr-1.5 grid h-11 w-11 shrink-0 place-items-center rounded-lg text-ink-2 hover:bg-ink/5"
            >
              <InkIcon name="close" size={20} />
            </button>
          </div>
        )}
        </div>
        <div className="smooth-scroll min-h-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-contain">
          {hero}
          {bare && (
            <h2 id={titleId} className="sr-only">
              {title}
            </h2>
          )}
          <div className={cx(sheet ? "px-5 pb-5 pt-4" : "px-4 py-3", bodyClassName)}>{children}</div>
        </div>
        {footer ? (
          <div
            className={cx("shrink-0 pt-3", sheet ? "ui-sheet-foot px-5" : "border-t border-[color:var(--hairline)] px-4")}
            style={{ paddingBottom: center && !fullscreen ? 12 : "calc(12px + var(--safe-bottom-ui))" }}
          >
            {footer}
          </div>
        ) : (
          (!center || fullscreen) && <div className="shrink-0" style={{ height: "var(--safe-bottom-ui)" }} />
        )}
      </motion.div>
      </div>
    </motion.div>
  );
};
