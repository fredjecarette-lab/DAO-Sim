import React, { useEffect } from "react";
import { Minimize2 } from "lucide-react";
import { DaoImg } from "./DaoImg";
import { ZoomPane } from "./ZoomPane";
import { useSceneLayer } from "./ui/useSceneLayer";

export interface ArtViewImage {
  src: string;
  alt?: string;
  filter?: string;
}

/**
 * The illustration on its own, whole and uncropped, with the conversation hidden (the eye button in a
 * chat's header, a picture icon). Several images (group talk) stand side by side. Pinch to look closer (ZoomPane); tap anywhere
 * while zoomed out, the eye, or the phone's back button to return to the conversation.
 */
export const ArtView: React.FC<{ images: ArtViewImage[]; onClose: () => void }> = ({ images, onClose: close }) => {
  // The one scene entrance and exit; the page beneath rests while it is open (ui/useSceneLayer).
  const { sceneClass, leave: onClose } = useSceneLayer(close);
  // Back / Escape closes only this view, not the conversation underneath.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      e.stopImmediatePropagation();
      e.preventDefault();
      onClose();
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [onClose]);
  return (
    <div
      className={`${sceneClass} fixed inset-0 z-[80] bg-[#0e0f13]`}
      role="dialog"
      aria-modal="true"
      aria-label="Illustration"
      onClick={onClose}
    >
      <div className="absolute inset-0" style={{ top: "var(--safe-top)", bottom: "var(--safe-bottom)" }}>
        <ZoomPane doubleTap={false}>
        <div className="flex h-full w-full">
        {images.map((img, i) => (
          <DaoImg
            key={`${img.src}_${i}`}
            src={img.src}
            alt={img.alt ?? ""}
            className="h-full min-w-0 flex-1 object-contain"
            style={img.filter ? { filter: img.filter } : undefined}
          />
        ))}
        </div>
        </ZoomPane>
      </div>
      <button
        type="button"
        onClick={onClose}
        aria-label="Show the conversation"
        className="pressable absolute right-3 grid h-11 w-11 place-items-center rounded-full border border-gold-2/35 bg-[#18191e]/86 text-[#f1eee6] shadow-[0_2px_8px_rgba(0,0,0,0.35)]"
        style={{ top: "calc(var(--safe-top) + 8px)" }}
      >
        <Minimize2 className="h-5 w-5" />
      </button>
    </div>
  );
};
