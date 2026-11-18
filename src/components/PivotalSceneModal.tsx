import React, { useState, useEffect } from "react";
import { X, Moon, Sparkles, Heart, Crown, Eye, EyeOff } from "lucide-react";
import { PivotalSceneData } from "../data/companionIllustrations";
import { DaoImg } from "./DaoImg";

interface PivotalSceneModalProps {
  scene: PivotalSceneData | null;
  onClose: () => void;
}

export const PivotalSceneModal: React.FC<PivotalSceneModalProps> = ({
  scene,
  onClose,
}) => {
  const [showPortraits, setShowPortraits] = useState(true);

  useEffect(() => {
    setShowPortraits(true);
  }, [scene?.id]);

  if (!scene) return null;

  const isEventCg = Boolean(scene.isFullEventCg);
  const hasPortraits = Boolean(scene.protagonistPortrait || scene.companionPortrait);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-[#14100d]/90 p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pivotal-scene-title"
    >
      <div className="anim-scroll-unroll relative flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#b69a68] bg-[#faf5ea] shadow-2xl">
        {/* Top Illustrated Scenic Stage */}
        <div
          className={`relative w-full overflow-hidden bg-[#1e1813] ${
            isEventCg ? "aspect-[16/9] max-h-[54dvh]" : "h-72 sm:h-96"
          }`}
        >
          <DaoImg
            src={scene.backdropUrl}
            alt={scene.title}
            className={`h-full w-full object-cover ${isEventCg ? "opacity-100" : "opacity-85"}`}
            style={{
              filter: scene.isFadeToBlack
                ? isEventCg
                  ? "contrast(1.06) saturate(1.04)"
                  : "sepia(0.18) brightness(0.76) contrast(1.08)"
                : "contrast(1.05)",
            }}
          />

          {/* Warm Ink-Wash Vignette Scrim (lighter on dedicated Event CGs so center artwork shines) */}
          <div
            className={
              isEventCg
                ? "absolute inset-0 bg-gradient-to-t from-[#1a1410]/80 via-transparent to-[#1a1410]/20"
                : "absolute inset-0 bg-gradient-to-t from-[#1a1410] via-[#1a1410]/45 to-[#1a1410]/20"
            }
          />

          {/* Dual Character Illustrated Composition */}
          {showPortraits && hasPortraits && (
            <div
              className={`absolute inset-0 flex items-end ${
                isEventCg
                  ? "justify-between px-4 pb-3 sm:px-6 sm:pb-4"
                  : "justify-center gap-4 px-6 pb-4 sm:gap-8"
              }`}
            >
              {scene.protagonistPortrait && (
                <div
                  className={`relative overflow-hidden rounded-t-xl border-2 border-[#d4b475] bg-[#1e1813] shadow-2xl ${
                    isEventCg
                      ? "h-28 w-20 opacity-95 sm:h-40 sm:w-28"
                      : "h-52 w-36 sm:h-68 sm:w-48"
                  }`}
                >
                  <DaoImg
                    src={scene.protagonistPortrait}
                    alt={scene.protagonistName ?? "Protagonist"}
                    className="h-full w-full object-cover object-top"
                    style={
                      scene.protagonistFilter
                        ? { filter: scene.protagonistFilter }
                        : undefined
                    }
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#14100d]/90 to-transparent px-1.5 py-1 text-center text-[10px] font-semibold text-[#faf5ea] sm:text-[11px]">
                    {scene.protagonistName ?? "You"}
                  </div>
                </div>
              )}

              {scene.companionPortrait && (
                <div
                  className={`relative overflow-hidden rounded-t-xl border-2 border-[#e0b86c] bg-[#1e1813] shadow-2xl ${
                    isEventCg
                      ? "h-32 w-24 sm:h-44 sm:w-32"
                      : "h-56 w-40 sm:h-72 sm:w-52"
                  }`}
                >
                  <DaoImg
                    src={scene.companionPortrait}
                    alt={scene.companionName ?? "Companion"}
                    className="h-full w-full object-cover object-top"
                    style={
                      scene.companionFilter
                        ? { filter: scene.companionFilter }
                        : undefined
                    }
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#14100d]/90 to-transparent px-1.5 py-1 text-center text-[10px] font-semibold text-[#f5d58c] sm:text-[11px]">
                    {scene.companionName}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Cinnabar Calligraphic Seal Stamp */}
          <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2">
            <div className="rounded border-2 border-[#c23b4a] bg-[#9e2433]/90 px-2.5 py-1 text-xs font-bold tracking-wider text-[#fff5f7] shadow">
              {scene.sealText}
            </div>
            {scene.sceneBadge && (
              <div className="rounded border border-[#e0b86c]/55 bg-[#1a1410]/90 px-2.5 py-1 text-[11px] font-medium text-[#f5d58c]">
                {scene.sceneBadge}
              </div>
            )}
          </div>

          <div className="absolute right-4 top-4 flex items-center gap-2">
            {hasPortraits && (
              <button
                type="button"
                onClick={() => setShowPortraits((v) => !v)}
                aria-label={showPortraits ? "View pure event CG" : "Show character portraits"}
                title={showPortraits ? "Hide portraits to admire full scene" : "Show portraits"}
                className="flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#d5c7ad]/45 bg-[#1a1410]/90 px-2.5 text-[11px] font-semibold text-[#f5d58c] hover:bg-[#1a1410]"
              >
                {showPortraits ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                <span className="hidden sm:inline">{showPortraits ? "Full CG" : "Portraits"}</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close pivotal scene illustration"
              className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-[#d5c7ad]/40 bg-[#1a1410]/75 text-[#faf5ea] hover:bg-[#1a1410]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {!isEventCg && (
            <div className="pointer-events-none absolute bottom-3 left-5 right-5 hidden sm:block">
              <p className="text-xs font-medium text-[#e8d5b0]">{scene.subtitle}</p>
            </div>
          )}
        </div>

        {/* Rice-Paper Narrative Scroll */}
        <div className="dao-scroll flex-1 overflow-y-auto p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2
              id="pivotal-scene-title"
              className="text-lg font-semibold text-[#221d18] sm:text-xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {scene.title}
            </h2>
            <span className="flex items-center gap-1 text-xs font-semibold text-[#9e2433]">
              {scene.kind === "tryst" ? (
                <Moon className="h-3.5 w-3.5" />
              ) : scene.kind === "kiss" ? (
                <Heart className="h-3.5 w-3.5" />
              ) : scene.kind === "elevation" ? (
                <Crown className="h-3.5 w-3.5 text-[#a46a10]" />
              ) : (
                <Sparkles className="h-3.5 w-3.5 text-[#1b7a58]" />
              )}
              <span>{scene.subtitle}</span>
            </span>
          </div>

          <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-[#2e261f]">
            {scene.narrative}
          </p>

          {scene.innerThought && (
            <div className="mt-3.5 rounded-xl border border-[#dcd0b6] bg-[#f1e9d7] px-4 py-2.5 text-xs italic text-[#593b8b]">
              Inner Thought: &ldquo;{scene.innerThought}&rdquo;
            </div>
          )}

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#e2d6be] pt-3.5">
            {scene.statLine ? (
              <span className="font-mono text-xs font-medium tabular-nums text-[#1b7a58]">
                {scene.statLine}
              </span>
            ) : (
              <span />
            )}

            <button
              type="button"
              onClick={onClose}
              className="btn-amber-sheen min-h-[42px] rounded-lg border border-[#a46a10] bg-[#221d18] px-5 py-2 text-xs font-semibold text-[#faf5ea] transition-colors hover:bg-[#383028]"
            >
              Continue Chronicle
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
