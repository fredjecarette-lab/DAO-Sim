import React, { useEffect, useLayoutEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { DaoImg } from "../DaoImg";
import { ZoomPane } from "../ZoomPane";
import { AnimatePresence, EASE_INK, InkIcon, motion } from "../ui";
import { claimEscape, holdSceneCover, registerWindowLayer } from "../../utils/windowNav";

export interface LightboxPlate {
  title: string;
  subtitle: string;
  imageUrl: string;
  imageFilter?: string;
}

interface LightboxProps {
  plates: LightboxPlate[] | null;
  index: number;
  onIndex: (index: number) => void;
  onClose: () => void;
}

/**
 * Full-screen artwork viewer (portalled above sheets). Swipe or use the arrows / keys to
 * flip between plates; each flip slides the plate in from the side it came from. Pinch or double-tap to zoom (ZoomPane).
 */
export const Lightbox: React.FC<LightboxProps> = ({ plates, index, onIndex, onClose }) => {
  const open = Boolean(plates && plates[index]);
  const count = plates?.length ?? 0;
  const dir = useRef(0);
  const startX = useRef<number | null>(null);
  const swiped = useRef(false);
  const shown = useRef<{ plates: LightboxPlate[]; index: number } | null>(null);
  if (plates && plates[index]) shown.current = { plates, index };
  const plate = shown.current ? shown.current.plates[shown.current.index] : null;

  const go = (step: number) => {
    if (count < 2) return;
    dir.current = step;
    onIndex((index + step + count) % count);
  };

  // A scene: it counts as a layer and the page beneath rests while it is open (utils/windowNav.ts).
  useLayoutEffect(() => (open ? registerWindowLayer() : undefined), [open]);
  useLayoutEffect(() => (open ? holdSceneCover() : undefined), [open]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  });
  // Escape and the back button close only the viewer, not the sheet or scene underneath (utils/windowNav.ts).
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => (open ? claimEscape(90, () => closeRef.current(), true) : undefined), [open]);

  return createPortal(
    <AnimatePresence>
      {open && plate && (
        <motion.div
          key="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={plate.title}
          className="fixed inset-0 z-[80] flex flex-col bg-[#120e0b]/[0.97]"
          // The one scene entrance and exit (ui/useSceneLayer): rises 26 px into place, leaves with a fade and drop.
          // Opened again while leaving, it must show and take touches again (see ParchmentDialog).
          initial={{ opacity: 1, transform: "translateY(26px)" }}
          animate={{ opacity: 1, transform: "translateY(0px)", pointerEvents: "auto" }}
          exit={{ opacity: 0, transform: "translateY(12px)", pointerEvents: "none", transition: { duration: 0.2, ease: EASE_INK } }}
          transition={{ duration: 0.26, ease: EASE_INK }}
          onClick={onClose}
        >
          <div
            className="flex shrink-0 items-center gap-3 px-4 pb-2"
            style={{ paddingTop: "calc(10px + var(--safe-top, 0px))" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0 flex-1">
              <h4 className="line-clamp-2 leading-snug font-heading text-[16px] font-bold text-[#fbfaf6]">{plate.title}</h4>
              <p className="truncate text-[12px] text-[#cbc7be]">{plate.subtitle}</p>
            </div>
            {count > 1 && (
              <span className="shrink-0 text-[12px] font-semibold tabular-nums text-gold-2">
                {index + 1} / {count}
              </span>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close artwork viewer"
              className="pressable grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-gold-2/40 text-[#fbfaf6]"
            >
              <InkIcon name="close" size={18} />
            </button>
          </div>

          <div
            className="relative flex min-h-0 flex-1 touch-pan-y items-center justify-center overflow-hidden px-3 pb-6"
            onPointerDown={(e) => {
              startX.current = e.clientX;
            }}
            onPointerUp={(e) => {
              if (startX.current == null) return;
              const dx = e.clientX - startX.current;
              startX.current = null;
              swiped.current = Math.abs(dx) > 48;
              if (swiped.current) go(dx < 0 ? 1 : -1);
            }}
            onClick={(e) => {
              // A swipe ends in a click; don't let it close the viewer.
              if (swiped.current) {
                swiped.current = false;
                e.stopPropagation();
              }
            }}
          >
            <ZoomPane resetKey={`${index}-${plate.imageUrl}`}>
            <div className="flex h-full w-full items-center justify-center px-3 pb-6">
            <AnimatePresence initial={false} mode="popLayout">
              <motion.div
                key={`${index}-${plate.imageUrl}`}
                className="flex max-h-full max-w-full items-center justify-center"
                initial={{ opacity: 0, x: dir.current * 60, scale: 0.98 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: dir.current * -60 }}
                transition={{ duration: 0.26, ease: EASE_INK }}
                onClick={(e) => e.stopPropagation()}
              >
                <DaoImg
                  src={plate.imageUrl}
                  alt={plate.title}
                  draggable={false}
                  style={plate.imageFilter ? { filter: plate.imageFilter } : undefined}
                  className="max-h-[78dvh] w-auto max-w-full select-none rounded-lg object-contain shadow-2xl"
                />
              </motion.div>
            </AnimatePresence>
            </div>
            </ZoomPane>

            {count > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    go(-1);
                  }}
                  aria-label="Previous illustration"
                  className="pressable absolute left-2 top-1/2 z-[1] grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-gold-2/40 bg-[#17181d]/85 text-[#fbfaf6]"
                >
                  <InkIcon name="back" size={20} />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    go(1);
                  }}
                  aria-label="Next illustration"
                  className="pressable absolute right-2 top-1/2 z-[1] grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-gold-2/40 bg-[#17181d]/85 text-[#fbfaf6]"
                >
                  <InkIcon name="chevronRight" size={20} />
                </button>
              </>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};
