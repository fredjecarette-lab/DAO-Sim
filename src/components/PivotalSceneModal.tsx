import React, { useState, useEffect } from "react";
import { LoreScope } from "./ui/LoreText";
import { sceneText } from "./ui/SceneText";
import { Moon, Sparkles, Heart, Crown, Eye, EyeOff, Maximize2 } from "lucide-react";
import { Button, InkIcon, ItemIcon } from "./ui";
import { emitGearCelebration } from "./skills/craftLoot";
import { ParchmentDialog } from "./cultivate/ParchmentDialog";
import { PivotalSceneData } from "../data/companionIllustrations";
import { DaoImg } from "./DaoImg";
import { usePref, withoutStatNumbers } from "../game/prefs";
import { Lightbox } from "./world/Lightbox";
import { maidenLook } from "./companions/maidenLook";
import { MaidenScene } from "./companions/MaidenScene";

interface PivotalSceneModalProps {
  scene: PivotalSceneData | null;
  onClose: () => void;
}

export const PivotalSceneModal: React.FC<PivotalSceneModalProps> = ({
  scene,
  onClose,
}) => {
  const [showPortraits, setShowPortraits] = useState(() => !Boolean(scene?.isFullEventCg));

  useEffect(() => {
    setShowPortraits(!Boolean(scene?.isFullEventCg));
  }, [scene?.id, scene?.isFullEventCg]);

  // Keep the last scene while the dialog animates out.
  const lastRef = React.useRef<PivotalSceneData | null>(scene);
  if (scene) lastRef.current = scene;
  const sc = scene ?? lastRef.current;
  if (!sc) return null;
  // A realm maiden's own scene (her tale, her court, her bond scenes) is played in her colours, as her campaign is;
  // a scene shared with another companion keeps the house look.
  const look = sc.secondCompanionId || sc.kind === "joint" ? undefined : maidenLook(sc.companionId);
  if (look) return scene ? <MaidenScene scene={scene} look={look} onClose={onClose} /> : null;
  return <PivotalSceneBody scene={sc} open={Boolean(scene)} onClose={onClose} showPortraits={showPortraits} setShowPortraits={setShowPortraits} />;
};

const PivotalSceneBody: React.FC<{
  scene: PivotalSceneData;
  open: boolean;
  onClose: () => void;
  showPortraits: boolean;
  setShowPortraits: React.Dispatch<React.SetStateAction<boolean>>;
}> = ({ scene, open, onClose, showPortraits, setShowPortraits }) => {
  // Stat numbers only when the player turned on "Show choice effects" (Settings).
  const showChoiceEffects = usePref("showChoiceEffects");
  const shownStatLine = showChoiceEffects ? scene.statLine : withoutStatNumbers(scene.statLine);
  // Tap the picture to see it full screen (the CG is the reward of a pivotal scene: let it shine).
  const [enlarged, setEnlarged] = useState(false);
  // A keepsake the scene leaves gets its grade's moment once the scene has opened.
  useEffect(() => {
    const k = scene.keepsake;
    if (!open || !scene.celebrate || !k) return;
    const t = window.setTimeout(() => emitGearCelebration(k), 700);
    return () => window.clearTimeout(t);
  }, [scene.id, open]);
  const isEventCg = Boolean(scene.isFullEventCg);
  const hasPortraits = Boolean(
    scene.protagonistPortrait || scene.companionPortrait || scene.secondCompanionPortrait
  );
  const hasThreePortraits = Boolean(
    scene.protagonistPortrait && scene.companionPortrait && scene.secondCompanionPortrait
  );

  const KindIcon =
    scene.kind === "tryst" || scene.kind === "joint"
      ? Moon
      : scene.kind === "kiss"
      ? Heart
      : scene.kind === "elevation"
      ? Crown
      : Sparkles;

  return (
    <LoreScope>
    <ParchmentDialog
      open={open}
      onClose={onClose}
      placement="center"
      width="lg"
      z={60}
      fullscreen
      bare
      title={scene.title}
      hero={
        <div
          className={`relative w-full overflow-hidden bg-[#17181d] ${
            // Full screen: the art runs up under the status bar, so it gets that much more height.
            isEventCg ? "h-[calc(56.25vw+var(--hero-top,0px))] max-h-[62dvh]" : "h-[calc(46dvh+var(--hero-top,0px))]"
          }`}
        >
          <DaoImg
            src={scene.backdropUrl}
            alt={scene.title}
            onClick={() => setEnlarged(true)}
            className={`h-full w-full cursor-zoom-in object-cover ${isEventCg ? "opacity-100" : "opacity-85"}`}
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
                ? "pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14151a]/80 via-transparent to-[#14151a]/20"
                : "pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14151a] via-[#14151a]/45 to-[#14151a]/20"
            }
          />

          {/* Dual or Triple Character Illustrated Composition */}
          {showPortraits && hasPortraits && (
            <div
              className={`pointer-events-none absolute inset-0 flex items-end ${
                isEventCg
                  ? "justify-between px-4 pb-3 sm:px-6 sm:pb-4"
                  : "justify-center gap-4 px-6 pb-4 sm:gap-8"
              }`}
            >
              {scene.protagonistPortrait && (
                <div
                  className={`relative overflow-hidden rounded-t-xl border-2 border-gold-2 bg-[#17181d] shadow-2xl ${
                    isEventCg
                      ? hasThreePortraits
                        ? "h-24 w-[4.25rem] opacity-95 sm:h-36 sm:w-24"
                        : "h-28 w-20 opacity-95 sm:h-40 sm:w-28"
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
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#14100d]/90 to-transparent px-1.5 py-1 text-center text-[10px] font-semibold text-[#fbfaf6] sm:text-[11px]">
                    {scene.protagonistName ?? "You"}
                  </div>
                </div>
              )}

              {(scene.companionPortrait || scene.secondCompanionPortrait) && (
                <div className="flex items-end gap-2 sm:gap-2.5">
                  {scene.companionPortrait && (
                    <div
                      className={`relative overflow-hidden rounded-t-xl border-2 border-gold-2 bg-[#17181d] shadow-2xl ${
                        isEventCg
                          ? hasThreePortraits
                            ? "h-28 w-20 sm:h-40 sm:w-28"
                            : "h-32 w-24 sm:h-44 sm:w-32"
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

                  {scene.secondCompanionPortrait && (
                    <div
                      className={`relative overflow-hidden rounded-t-xl border-2 border-gold-2 bg-[#17181d] shadow-2xl ${
                        isEventCg
                          ? hasThreePortraits
                            ? "h-28 w-20 sm:h-40 sm:w-28"
                            : "h-32 w-24 sm:h-44 sm:w-32"
                          : "h-56 w-40 sm:h-72 sm:w-52"
                      }`}
                    >
                      <DaoImg
                        src={scene.secondCompanionPortrait}
                        alt={scene.secondCompanionName ?? "Companion"}
                        className="h-full w-full object-cover object-top"
                        style={
                          scene.secondCompanionFilter
                            ? { filter: scene.secondCompanionFilter }
                            : undefined
                        }
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#14100d]/90 to-transparent px-1.5 py-1 text-center text-[10px] font-semibold text-[#f5d58c] sm:text-[11px]">
                        {scene.secondCompanionName}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Only the close button sits on the painting (playtest: the enlarge and portrait buttons covered faces);
              tap the painting to enlarge it, and the portrait toggle lives under it with the title. */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close pivotal scene illustration"
            className="pressable absolute right-1.5 top-[calc(var(--hero-top,0px)+6px)] grid h-10 w-10 place-items-center rounded-full bg-[#14151a]/55 text-[#f1eee6] backdrop-blur-[2px] hover:bg-[#14151a]/80"
          >
            <InkIcon name="close" size={16} />
          </button>

        </div>

      }
      footer={
        <div className="flex items-center justify-between gap-3">
          {shownStatLine ? (
            <span className="min-w-0 text-[12px] font-semibold leading-snug tabular-nums text-jade">{shownStatLine}</span>
          ) : (
            <span />
          )}
          <Button variant="primary" size="md" className="shrink-0" onClick={onClose}>
            Continue Chronicle
          </Button>
        </div>
      }
    >
      <div className="flex items-start gap-2">
        <p className="flex min-w-0 flex-1 items-start gap-1.5 text-[11px] font-bold uppercase leading-snug tracking-[0.1em] text-vermilion">
          <KindIcon className="mt-[1px] h-3.5 w-3.5 shrink-0" />
          <span className="line-clamp-2">
            {scene.sealText && !scene.subtitle?.includes(scene.sealText) ? `${scene.sealText} · ` : ""}
            {scene.subtitle}
          </span>
        </p>
        <div className="-mt-1 flex shrink-0 items-center gap-0.5">
          <button
            type="button"
            onClick={() => setEnlarged(true)}
            aria-label="Enlarge the illustration"
            title="Enlarge"
            className="pressable tap-sq grid h-8 w-8 place-items-center rounded-md text-ink-3 hover:bg-paper-4"
          >
            <Maximize2 className="h-4 w-4" />
          </button>
          {hasPortraits && (
            <button
              type="button"
              onClick={() => setShowPortraits((v) => !v)}
              aria-label={showPortraits ? "View pure event CG" : "Show character portraits"}
              title={showPortraits ? "Hide portraits" : "Show portraits"}
              className="pressable tap-sq grid h-8 w-8 place-items-center rounded-md text-ink-3 hover:bg-paper-4"
            >
              {showPortraits ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          )}
        </div>
      </div>
      <h2 id="pivotal-scene-title" className="mt-0.5 font-heading text-[19px] font-bold leading-snug text-ink">
        {scene.title}
      </h2>
      {scene.narrative && (
        <p className="mt-2 whitespace-pre-wrap text-[13.5px] leading-relaxed text-ink-2">
          {sceneText(scene.narrative, "text-ink-3")}
        </p>
      )}
      {scene.innerThought && (
        <blockquote className="mt-3 border-l-[3px] border-gold pl-3 font-heading text-[13px] italic leading-relaxed text-[#593b8b]">
          &ldquo;{scene.innerThought}&rdquo;
        </blockquote>
      )}
      {scene.keepsake && (
        <div className="mt-4 flex items-center gap-3 rounded-xl border border-gold/50 bg-gold/10 p-3">
          <ItemIcon kind="gear" itemKey={scene.keepsake.slot} artKey={scene.keepsake.recipeId} rarity={scene.keepsake.rarity} size={52} />
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-gold">Keepsake</p>
            <p className="font-heading text-[15px] leading-snug text-ink">{scene.keepsake.name}</p>
            <p className="mt-0.5 text-[12px] font-semibold text-jade">{scene.keepsake.note}</p>
          </div>
        </div>
      )}
      {scene.action && (
        <Button
          variant="gold"
          block
          className="mt-3"
          onClick={() => {
            const run = scene.action!.run;
            onClose();
            run();
          }}
        >
          {scene.action.label}
        </Button>
      )}
      <Lightbox
        plates={enlarged ? [{ title: scene.title, subtitle: scene.subtitle, imageUrl: scene.backdropUrl }] : null}
        index={0}
        onIndex={() => {}}
        onClose={() => setEnlarged(false)}
      />
    </ParchmentDialog>
    </LoreScope>
  );
};
