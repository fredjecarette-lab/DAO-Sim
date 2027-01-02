import { scenes } from "./story";
import { type Outfit } from "./performance";
import invitation from "../terrace/invitation.webp";
import valley from "../terrace/valley.webp";
import broom from "../terrace/guardian.webp";
import refuge from "./refuge.webp";
import teacher from "./teacher.webp";
import bathSteps from "./bathSteps.webp";
import secondAutumn from "./secondAutumn.webp";
import letter from "./letter.webp";
import scroll from "./scroll.webp";
import ink from "./ink.webp";
import crane from "./crane.webp";
import unbound from "./unbound.webp";
import rose from "./rose.webp";
import seeds from "./seeds.webp";
import springbath from "./springbath.webp";
import battle from "./battle.webp";
import spring from "./spring.webp";
import autumn from "./autumn.webp";
import winter from "./winter.webp";
import snow from "./snow.webp";
import maple from "./maple.webp";
import study from "./study.webp";
import pool from "./pool.webp";
import ritual from "./ritual.webp";
import sip from "./sip.webp";
import guardianRest from "./guardianRest.webp";
import summerPour from "./summerPour.webp";
import summerSip from "./summerSip.webp";
import summerRest from "./summerRest.webp";
import summerSteps from "./summerSteps.webp";
import moonPour from "./moonPour.webp";
import moonSip from "./moonSip.webp";
import moonRest from "./moonRest.webp";
import moonSteps from "./moonSteps.webp";
import day from "./pavilion.webp";
import evening from "./evening.webp";
import steps from "./steps.webp";
import midnight from "./midnight.webp";
export const sets = {
  guardian: [ritual, sip, invitation, guardianRest],
  summer: [summerPour, summerSip, summerSteps, summerRest],
  moon: [moonPour, moonSip, moonSteps, moonRest],
};

const props = {
  teacher,
  secondAutumn,
  letter,
  scroll,
  ink,
  crane,
  unbound,
  rose,
  seeds,
  springbath,
  battle,
  winter,
};
const landscape = {
  pavilion: day,
  terrace: valley,
  dusk: evening,
  moonlight: midnight,
  snow,
  study,
  autumn: maple,
  spring: pool,
};
const seasons = { spring, summer: summerRest, autumn, winter };
export type Season = keyof typeof seasons;
export function seasonFor(slots: { slot?: string }[]): Season | undefined {
  return (Object.keys(seasons) as Season[]).find((s) =>
    slots.some((p) => p.slot === s),
  );
}

// The four slots share one head registration. Repeated URLs are the same
// texture. Only load a second pose for scenes in which she actually moves.
export function wardrobe(id: string, outfit: Outfit, season?: Season) {
  const scene = scenes[id];
  if (id === "yunxi_t02" || !scene)
    return {
      plates: sets[outfit],
      inside: outfit === "moon" ? evening : day,
      outside: outfit === "moon" ? midnight : steps,
    };
  const inside = landscape[scene.setting];
  const plate = scene.prop
    ? props[scene.prop]
    : scene.seasonal && season
      ? seasons[season]
      : guardianRest;
  const plates = [plate, plate, plate, plate];
  if (id === "yunxi_t01")
    plates.splice(0, 4, broom, guardianRest, invitation, guardianRest);
  // She has set aside the fragments by the next stage.
  if (id === "yunxi_t03") plates.fill(guardianRest);
  if (id === "yunxi_life06") plates[2] = refuge;
  if (id === "yunxi_life03" || id === "yunxi_t10") plates[2] = bathSteps;
  if (id === "yunxi_life08") {
    plates[2] = moonSteps;
    plates[0] = moonRest;
  }
  if (id === "yunxi_life05") plates[2] = letter;
  return { plates, inside, outside: inside };
}
