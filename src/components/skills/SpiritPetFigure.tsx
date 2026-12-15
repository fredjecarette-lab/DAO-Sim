// A spirit pet you own, keeping you company where its skill is worked (a hall's scene, the gathering
// spot, the garden, the Abode, the Shrine). Purely a picture: its bonus already applies everywhere.

import React from "react";
import type { GameState, IdleSkillId } from "../../types/game";
import { petForSkill } from "../../data/skills/milestones";
import { artFor } from "../../data/artRegistry";
import "./spiritPet.css";

/** Where each cut-out's creature sits inside its square (left, top, right, bottom as fractions), so the
 *  figure stands on its feet and every pet reads at the same size whatever margin its painting has. */
const PET_BOX: Record<string, [number, number, number, number]> = {
  pet_alchemy: [0.181, 0.269, 0.813, 0.784],
  pet_cooking: [0.169, 0.152, 0.827, 0.798],
  pet_farming: [0.041, 0.076, 0.984, 0.901],
  pet_fishing: [0.106, 0.119, 0.893, 0.903],
  pet_foraging: [0.209, 0.169, 0.714, 0.867],
  pet_forging: [0.077, 0.118, 0.918, 0.878],
  pet_hunting: [0.08, 0.074, 0.939, 0.957],
  pet_logging: [0.139, 0.129, 0.893, 0.904],
  pet_meditation: [0.119, 0.1, 0.882, 0.891],
  pet_mining: [0.164, 0.194, 0.833, 0.854],
  pet_rites: [0.032, 0.12, 0.908, 0.921],
  pet_scribing: [0.122, 0.107, 0.862, 0.957],
  pet_tempering: [0.196, 0.151, 0.823, 0.867],
};

/** The pet of this skill, if you own it and it has a picture. */
export function ownedPet(game: GameState, skill: IdleSkillId): { id: string; name: string; src: string } | undefined {
  const pet = petForSkill(skill);
  if (!pet || !(game.lifeSkills?.pets ?? []).includes(pet.id)) return undefined;
  const src = artFor("items/pet", pet.id, true);
  return src ? { id: pet.id, name: pet.name, src } : undefined;
}

/** Where the pet sits in a work scene: the bottom-right corner, apart from you, as on the meditation card (owner,
 *  Dec 2026: nicer than a clump of you and an animal). */
export const PET_CORNER: React.CSSProperties = { right: 10, bottom: 6 };

export const SpiritPetFigure: React.FC<{
  game: GameState;
  skill: IdleSkillId;
  /** Where its feet stand (absolute: left/right and bottom). */
  style: React.CSSProperties;
  /** The longer side of the creature, in px. */
  size?: number;
  /** Mirror it to face the other way. */
  flip?: boolean;
  /** Keep it still (a painted banner rather than a living scene). */
  still?: boolean;
  /** Draw its ground shadow (off on paintings that already hold one). */
  shadow?: boolean;
  className?: string;
}> = ({ game, skill, style, size = 46, flip, still, shadow = true, className }) => {
  const pet = ownedPet(game, skill);
  if (!pet) return null;
  const [l, t, r, b] = PET_BOX[pet.id] ?? [0, 0, 1, 1];
  const scale = size / Math.max(r - l, b - t);
  const w = (r - l) * scale;
  const h = (b - t) * scale;
  // A steady delay per pet, so two pets on one page never bob in step.
  const delay = -((pet.id.length * 7) % 30) / 10;
  return (
    <div className={`sp-pet pointer-events-none absolute ${className ?? ""}`} style={{ width: w, height: h, ...style }} aria-hidden="true">
      {shadow && <div className="sp-pet-shadow" style={{ width: w * 0.8 }} />}
      <div className={still ? "absolute inset-0" : "sp-pet-live absolute inset-0"} style={{ animationDelay: `${delay}s` }}>
        <div className="absolute inset-0" style={flip ? { transform: "scaleX(-1)" } : undefined}>
          <img
            src={pet.src}
            alt=""
            decoding="async"
            draggable={false}
            className="absolute max-w-none"
            style={{ width: scale, height: scale, left: -l * scale, top: -t * scale }}
          />
        </div>
      </div>
    </div>
  );
};
