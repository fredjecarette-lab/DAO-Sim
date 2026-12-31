import React, { useEffect, useRef, useState } from "react";
import { PHRASES, STRINGS, duetQuality, duetTune, harmony } from "../../../game/tableGames/duet";
import { sound } from "../../../utils/sound";
import { haptic } from "../../minigames/haptics";
import { cx } from "../../ui";
import { Burst, tableArt } from "./art";

/** What they play beside your guqin. */
export type DuetVoice = "qin" | "flute" | "bells";

interface Pluck {
  id: number;
  s: number;
  /** Where along the string, 0..1. */
  x: number;
  theirs: boolean;
  bad?: boolean;
}

/**
 * A duet on the guqin (rules: game/tableGames/duet.ts). They play a phrase, each string lit as it sounds; you play it
 * back; it grows. A wrong string and they play it again. The last note is yours to choose, and the whole tune is played
 * once more with both parts. Everything that moves is a transform or an opacity.
 */
export const DuetGame: React.FC<{
  name: string;
  voice: DuetVoice;
  /** Which tune: a new one each time you play. */
  tune: number;
  onBeat: (what: "phrase" | "slip" | "yours", n: number) => void;
  onDone: (quality: number, line: string) => void;
}> = ({ name, voice, tune: n, onBeat, onDone }) => {
  const tune = duetTune(n);
  const [phrase, setPhrase] = useState(0);
  const [mode, setMode] = useState<"theirs" | "yours" | "last" | "both" | "done">("theirs");
  const [played, setPlayed] = useState(0);
  const [slips, setSlips] = useState(0);
  const [plucks, setPlucks] = useState<Pluck[]>([]);
  const [again, setAgain] = useState(0);
  const [end, setEnd] = useState<number | null>(null);
  const timers = useRef<number[]>([]);
  const seq = useRef(0);
  const cb = useRef({ onBeat, onDone });
  cb.current = { onBeat, onDone };
  const later = (f: () => void, ms: number) => timers.current.push(window.setTimeout(f, ms));
  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  const last = phrase === PHRASES.length - 1;
  /** The notes of this phrase you are shown: the last one of all is left open. */
  const shown = last ? PHRASES[phrase] - 1 : PHRASES[phrase];

  const pluck = (s: number, x: number, theirs: boolean, bad = false) => {
    const id = ++seq.current;
    setPlucks((l) => [...l.slice(-9), { id, s, x, theirs, bad }]);
    if (bad) sound.dull();
    else sound.note(STRINGS[s].freq, theirs ? voice : "qin", theirs && voice !== "qin");
  };

  // Their turn: the phrase, note by note.
  useEffect(() => {
    if (mode !== "theirs") return;
    const gap = 520 - phrase * 35;
    let at = again ? 700 : 900;
    for (let i = 0; i < shown; i++) {
      const s = tune[i];
      const x = 0.24 + 0.52 * (((i * 5 + s * 3) % 9) / 8);
      later(() => {
        pluck(s, x, true);
        haptic.tick();
      }, at);
      at += gap + (i % 4 === 3 ? 160 : 0);
    }
    later(() => {
      setPlayed(0);
      setMode("yours");
    }, at + 120);
  }, [mode, phrase, again]); // eslint-disable-line react-hooks/exhaustive-deps

  const touch = (s: number, x: number) => {
    if (mode === "last") {
      pluck(s, x, false);
      haptic.stamp();
      later(() => pluck(harmony(s), 0.7, true), 160);
      setEnd(s);
      setMode("both");
      cb.current.onBeat("yours", s);
      // Once more, together.
      const whole = [...tune.slice(0, PHRASES[phrase] - 1), s];
      whole.forEach((note, i) => {
        later(() => {
          pluck(note, 0.22 + 0.42 * (i / whole.length), false);
          if (i % 2 === 1 || i === whole.length - 1) later(() => pluck(harmony(note), 0.78 - 0.3 * (i / whole.length), true), 90);
          haptic.tick();
        }, 1500 + i * 330);
      });
      later(() => {
        setMode("done");
        haptic.success();
      }, 1500 + whole.length * 330 + 250);
      later(() => cb.current.onDone(duetQuality(slips), slips === 0 ? "Not a string out of place" : `${slips} ${slips === 1 ? "slip" : "slips"}`), 1500 + whole.length * 330 + 1900);
      return;
    }
    if (mode !== "yours") return;
    if (s !== tune[played]) {
      pluck(s, x, false, true);
      haptic.fail();
      setSlips((k) => k + 1);
      setMode("theirs");
      setPlayed(0);
      setAgain((k) => k + 1);
      cb.current.onBeat("slip", slips + 1);
      return;
    }
    pluck(s, x, false);
    haptic.select();
    const now = played + 1;
    setPlayed(now);
    if (now < shown) return;
    if (last) {
      setMode("last");
      return;
    }
    cb.current.onBeat("phrase", phrase + 1);
    setMode("done");
    later(() => {
      setPhrase((p) => p + 1);
      setAgain(0);
      setPlayed(0);
      setMode("theirs");
    }, 650);
  };

  const yours = mode === "yours" || mode === "last";
  const status = mode === "theirs" ? `${name} plays` : mode === "yours" ? "Play it back" : mode === "last" ? "The last note is yours" : mode === "both" ? "Together" : "";
  return (
    <div className="mx-auto flex h-full w-full flex-col items-center justify-center">
      <p key={status} className={cx("tb-in mb-2 h-6 font-heading text-[17px] leading-6", yours ? "text-[#f3dc9c]" : "text-white/85")} aria-live="polite">
        {status}
      </p>
      <div className="mb-3 flex h-3 items-center gap-1.5" aria-hidden>
        {Array.from({ length: PHRASES[phrase] }, (_, i) => (
          <i key={`${phrase}-${i}`} className={cx("dt-bead", (mode === "both" || (yours && i < played) || (mode === "done" && end !== null)) && "dt-bead-lit", last && i === PHRASES[phrase] - 1 && "dt-bead-yours")} />
        ))}
      </div>
      <div className={cx("dt-qin relative w-full", yours && "dt-qin-yours")}>
        <img src={tableArt("qin")} alt="" draggable={false} decoding="async" className="pointer-events-none absolute inset-0 h-full w-full" />
        <div className="dt-strings absolute">
          {STRINGS.map((st, s) => {
            const on = plucks.filter((p) => p.s === s);
            const cur = on.at(-1);
            return (
              <button
                key={st.name}
                type="button"
                data-haptic="none"
                aria-label={`${st.name} string`}
                disabled={!yours}
                onPointerDown={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  touch(s, Math.max(0.05, Math.min(0.95, (e.clientX - r.left) / r.width)));
                }}
                onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && !e.repeat && touch(s, 0.5)}
                className="dt-string relative block w-full"
              >
                {cur && !cur.bad && <span key={`l${cur.id}`} aria-hidden className={cx("dt-lit absolute", cur.theirs && "dt-lit-theirs")} />}
                <span key={cur ? `s${cur.id}` : "rest"} aria-hidden className={cx("dt-line absolute", cur && (cur.bad ? "dt-line-bad" : "dt-line-on"))} style={{ height: 1.4 + (4 - s) * 0.42 }} />
                <span aria-hidden className="dt-mark absolute font-heading">{st.glyph}</span>
                {on.slice(-3).map((p) => (
                  <span key={p.id} aria-hidden className={cx("dt-ripple absolute", p.theirs && "dt-ripple-theirs", p.bad && "dt-ripple-bad")} style={{ left: `${p.x * 100}%` }}>
                    <i />
                    <i />
                    {!p.bad && <b className="font-heading">♪</b>}
                  </span>
                ))}
              </button>
            );
          })}
        </div>
        {mode === "done" && end !== null && <Burst big gold x="50%" y="50%" />}
      </div>
    </div>
  );
};
