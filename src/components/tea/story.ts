import type { Face } from "../terrace/acting";
import type { DialogueTone } from "../../types/game";
import { ease, teaCue } from "./performance";

const expression = {
  W: "watch",
  S: "smile",
  D: "sad",
  C: "cold",
  R: "surprise",
  Y: "wry",
} as const;
type Reaction = keyof typeof expression;
type Scene = {
  opening: Reaction;
  replies: [string, string, string];
  setting:
    | "pavilion"
    | "terrace"
    | "dusk"
    | "moonlight"
    | "snow"
    | "study"
    | "autumn"
    | "spring";
  prop?:
    | "teacher"
    | "secondAutumn"
    | "letter"
    | "rose"
    | "ink"
    | "scroll"
    | "battle"
    | "springbath"
    | "unbound"
    | "seeds"
    | "crane"
    | "winter"
    | "sip";
  seasonal?: boolean;
  private?: boolean;
};
// Rows follow the three beats. Columns follow the stable a–e suffixes on
// authored choices. In particular two "noble" replies can land differently.
export const scenes: Record<string, Scene> = {
  yunxi_t01: {
    setting: "terrace",
    opening: "W",
    replies: ["DYC", "DCD", "RSC"],
  },
  yunxi_t02: {
    setting: "pavilion",
    opening: "W",
    replies: ["YSR", "DSC", "DSC"],
  },
  yunxi_t03: {
    setting: "pavilion",
    opening: "C",
    prop: "letter",
    replies: ["CYR", "YCY", "SWY"],
  },
  yunxi_t04: {
    setting: "moonlight",
    opening: "D",
    seasonal: true,
    replies: ["DCCD", "DDR", "WCW"],
  },
  yunxi_t05: {
    setting: "spring",
    opening: "W",
    seasonal: true,
    replies: ["RYW", "WSC", "RDY"],
  },
  yunxi_t06: {
    setting: "pavilion",
    opening: "Y",
    prop: "sip",
    replies: ["RYWW", "CCW", "YDY"],
  },
  yunxi_t07: {
    setting: "snow",
    opening: "D",
    prop: "winter",
    replies: ["DYC", "DYR", "WRS"],
  },
  yunxi_t08: {
    setting: "autumn",
    opening: "W",
    prop: "seeds",
    replies: ["WYR", "WRD", "SSY"],
  },
  yunxi_t09: {
    setting: "study",
    opening: "W",
    prop: "scroll",
    replies: ["CCY", "WCW", "SSR"],
  },
  yunxi_t10: {
    setting: "moonlight",
    opening: "S",
    prop: "springbath",
    private: true,
    replies: ["SYY", "SYS", "SDDS"],
  },
  yunxi_life01: {
    setting: "pavilion",
    opening: "R",
    prop: "unbound",
    private: true,
    replies: ["SSY", "WSCC", "WSY"],
  },
  yunxi_life02: {
    setting: "snow",
    opening: "Y",
    prop: "rose",
    replies: ["YWC", "YSCS", "WYSR"],
  },
  yunxi_life03: {
    setting: "dusk",
    opening: "W",
    prop: "springbath",
    private: true,
    replies: ["WYR", "WYC", "SSR"],
  },
  yunxi_life04: {
    setting: "moonlight",
    opening: "W",
    seasonal: true,
    replies: ["WYCR", "DSCW", "WSC"],
  },
  yunxi_life05: {
    setting: "terrace",
    opening: "D",
    prop: "ink",
    replies: ["DCD", "DYSDC", "WDR"],
  },
  yunxi_life06: {
    prop: "teacher",
    setting: "dusk",
    opening: "D",
    replies: ["DWS", "DCCDW", "DYW"],
  },
  yunxi_life07: {
    setting: "snow",
    opening: "C",
    prop: "winter",
    replies: ["RCDC", "DDRW", "DYC"],
  },
  yunxi_life08: {
    setting: "autumn",
    opening: "S",
    prop: "secondAutumn",
    private: true,
    replies: ["YDS", "WSY", "SSDS"],
  },
  yunxi_life09: {
    setting: "moonlight",
    opening: "D",
    prop: "crane",
    replies: ["DYC", "DSWD", "WDR"],
  },
  yunxi_life10: {
    setting: "terrace",
    opening: "C",
    prop: "battle",
    replies: ["WCYD", "CCC", "DDW"],
  },
};

export function reaction(id: string, option?: string): Face {
  const scene = scenes[id];
  if (!scene) return "watch";
  const suffix = option?.startsWith(id + "_")
    ? option.slice(id.length + 1)
    : "";
  const letter = /^[123][a-e]$/.test(suffix)
    ? scene.replies[Number(suffix[0]) - 1][suffix.charCodeAt(1) - 97]
    : undefined;
  return expression[(letter || scene.opening) as Reaction] ?? "watch";
}

export function storyCue(
  id: string,
  step: number,
  tone: DialogueTone | null,
  seconds: number,
  option?: string,
) {
  const cue = teaCue(step, tone, seconds);
  if (!scenes[id]) return cue;
  if (id === "yunxi_t02") {
    if (option) cue.face = reaction(id, option);
    return cue;
  }
  const face = reaction(id, option);
  const nod = step
    ? ease(seconds / 0.68) * (1 - ease((seconds - 0.75) / 0.95))
    : 0;
  const angle = {
    watch: 0,
    smile: 1.05,
    sad: 1.25,
    cold: -0.8,
    surprise: -1.15,
    wry: -1,
    closed: 0,
  }[face];
  if (id === "yunxi_t01") {
    const pose =
      step === 0
        ? ("pour" as const)
        : step === 1
          ? ("rest" as const)
          : ("steps" as const);
    return { face, angle, hand: angle * 0.8, pose, pour: 0, raise: 0 };
  }
  // She lifts Mei’er only when the child returns. In the pavilion,
  // wait for the narrated change of posture before the dissolve.
  const stand =
    (id === "yunxi_life06" && step >= 2) ||
    (id === "yunxi_life05" && step >= 2) ||
    (id === "yunxi_life03" && step >= 1) ||
    (id === "yunxi_t10" && step === 0) ||
    (id === "yunxi_life08" && step === 1);
  const settle = id === "yunxi_life08" && step >= 2;
  const cup = scenes[id].prop === "sip" && step < 2;
  const raise =
    cup && step === 1
      ? 0.52 * ease((seconds - 0.6) / 1.3) * (1 - ease((seconds - 3) / 1.4))
      : 0;
  return {
    face,
    angle: angle + 0.6 * nod,
    hand: angle * 0.72,
    pose: stand
      ? ("steps" as const)
      : settle
        ? ("pour" as const)
        : cup
          ? ("cup" as const)
          : ("rest" as const),
    pour: 0,
    raise,
  };
}
