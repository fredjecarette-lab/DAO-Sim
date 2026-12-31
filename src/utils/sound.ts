class SoundEngine {
  private ctx: AudioContext | null = null;
  public muted = false;

  private getContext(): AudioContext | null {
    if (this.muted || typeof window === "undefined") return null;
    try {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
        }
      }
      if (this.ctx && this.ctx.state === "suspended") {
        void this.ctx.resume();
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  private tone(freq: number, duration: number, type: OscillatorType = "sine", gainVal = 0.04, delay = 0) {
    const ctx = this.getContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch {
      // Ignore audio failures
    }
  }

  /** A stone, a tile or a piece set down on a board. */
  stone(high = false) {
    this.tone(high ? 620 : 470, 0.07, "triangle", 0.05);
    this.tone(high ? 1240 : 940, 0.04, "sine", 0.02, 0.005);
  }

  /** A round won at the game table: three plucked notes. */
  pluck() {
    [523.25, 659.25, 880].forEach((f, i) => this.tone(f, 0.28, "triangle", 0.035, i * 0.09));
  }

  /** One note of the duet (components/table/games/DuetGame.tsx): a guqin's string, a flute, or a row of spirit bells. */
  note(freq: number, voice: "qin" | "flute" | "bells" = "qin", soft = false) {
    const g = soft ? 0.55 : 1;
    if (voice === "flute") {
      this.tone(freq * 2, 0.7, "sine", 0.05 * g);
      this.tone(freq * 4, 0.45, "sine", 0.008 * g, 0.02);
      return;
    }
    if (voice === "bells") {
      [[2, 1.6, 0.04], [5.4, 0.8, 0.014], [8.9, 0.4, 0.006]].forEach(([m, d, v]) => this.tone(freq * m, d, "sine", v * g));
      return;
    }
    [[1, 1.7, 0.075], [2, 1.0, 0.03], [3, 0.6, 0.014], [5, 0.25, 0.006]].forEach(([m, d, v]) => this.tone(freq * m, d, m === 1 ? "triangle" : "sine", v * g));
  }

  /** The wrong string, touched. */
  dull() {
    this.tone(98, 0.16, "triangle", 0.05);
  }

  meditate() {
    this.tone(440, 0.14, "sine", 0.03);
    this.tone(660, 0.18, "triangle", 0.025, 0.05);
  }

  harvest() {
    this.tone(523.25, 0.12, "sine", 0.035);
    this.tone(659.25, 0.16, "sine", 0.035, 0.06);
  }

  breakthrough() {
    this.tone(392, 0.18, "triangle", 0.045, 0);
    this.tone(523.25, 0.18, "triangle", 0.045, 0.09);
    this.tone(783.99, 0.35, "sine", 0.05, 0.18);
  }

  backlash() {
    this.tone(210, 0.2, "sawtooth", 0.03, 0);
    this.tone(155, 0.25, "sawtooth", 0.03, 0.1);
  }

  message() {
    this.tone(587.33, 0.12, "sine", 0.025);
  }
}

export const sound = new SoundEngine();
