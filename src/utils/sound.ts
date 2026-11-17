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
