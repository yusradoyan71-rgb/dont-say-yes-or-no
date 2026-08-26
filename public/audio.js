/**
 * DON'T SAY YES OR NO! - Sound Effects Engine
 * 100% Web Audio API synthesized audio (Zero external audio files, Zero latency, Zero 404s).
 */

class SoundFX {
  constructor() {
    this.ctx = null;
    this.enabled = true;

    // Load saved sound preference
    const saved = localStorage.getItem("dont_say_sound_enabled");
    if (saved !== null) {
      this.enabled = saved === "true";
    }
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  toggle() {
    this.enabled = !this.enabled;
    localStorage.setItem("dont_say_sound_enabled", this.enabled);
    return this.enabled;
  }

  playTone(freq, type, duration, startTime = 0, gainLevel = 0.15) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    try {
      const t = this.ctx.currentTime + startTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, t);

      gain.gain.setValueAtTime(gainLevel, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(t);
      osc.stop(t + duration);
    } catch (e) {
      console.warn("Audio play tone error:", e);
    }
  }

  // Button click / Pop sound
  playPop() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    try {
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(600, t);
      osc.frequency.exponentialRampToValueAtTime(880, t + 0.06);

      gain.gain.setValueAtTime(0.12, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.06);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(t);
      osc.stop(t + 0.06);
    } catch (e) {
      console.warn(e);
    }
  }

  // Next Question / Point Ding
  playNext() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    try {
      const notes = [587.33, 880, 1174.66]; // D5, A5, D6
      notes.forEach((freq, idx) => {
        this.playTone(freq, "sine", 0.25, idx * 0.05, 0.18);
      });
    } catch (e) {
      console.warn(e);
    }
  }

  // Timer Tick (Normal vs Urgent low-time tick)
  playTick(isUrgent = false) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    try {
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = isUrgent ? "triangle" : "sine";
      const startFreq = isUrgent ? 880 : 440;
      osc.frequency.setValueAtTime(startFreq, t);
      osc.frequency.exponentialRampToValueAtTime(isUrgent ? 1200 : 300, t + 0.04);

      const vol = isUrgent ? 0.22 : 0.08;
      gain.gain.setValueAtTime(vol, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.04);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(t);
      osc.stop(t + 0.04);

      // Urgent double tick
      if (isUrgent) {
        setTimeout(() => {
          if (!this.enabled || !this.ctx) return;
          const t2 = this.ctx.currentTime;
          const osc2 = this.ctx.createOscillator();
          const gain2 = this.ctx.createGain();
          osc2.type = "sine";
          osc2.frequency.setValueAtTime(1050, t2);
          gain2.gain.setValueAtTime(0.18, t2);
          gain2.gain.exponentialRampToValueAtTime(0.001, t2 + 0.04);
          osc2.connect(gain2);
          gain2.connect(this.ctx.destination);
          osc2.start(t2);
          osc2.stop(t2 + 0.04);
        }, 120);
      }
    } catch (e) {
      console.warn(e);
    }
  }

  // Caught Buzzer & Cartoon Fail Wobble
  playCaught() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    try {
      const t = this.ctx.currentTime;

      // 1. Harsh Sawtooth Buzzer
      const buzzer = this.ctx.createOscillator();
      const bGain = this.ctx.createGain();
      buzzer.type = "sawtooth";
      buzzer.frequency.setValueAtTime(180, t);
      buzzer.frequency.linearRampToValueAtTime(90, t + 0.4);

      bGain.gain.setValueAtTime(0.35, t);
      bGain.gain.linearRampToValueAtTime(0.01, t + 0.4);

      buzzer.connect(bGain);
      bGain.connect(this.ctx.destination);

      buzzer.start(t);
      buzzer.stop(t + 0.4);

      // 2. Cartoon Wah-Wah descending notes
      const wahNotes = [329.63, 311.13, 293.66, 277.18]; // E4, Eb4, D4, Db4
      wahNotes.forEach((freq, idx) => {
        const wt = t + 0.35 + (idx * 0.18);
        const wOsc = this.ctx.createOscillator();
        const wGain = this.ctx.createGain();

        wOsc.type = "triangle";
        wOsc.frequency.setValueAtTime(freq, wt);
        wOsc.frequency.linearRampToValueAtTime(freq - 20, wt + 0.16);

        wGain.gain.setValueAtTime(0.25, wt);
        wGain.gain.exponentialRampToValueAtTime(0.001, wt + 0.16);

        wOsc.connect(wGain);
        wGain.connect(this.ctx.destination);

        wOsc.start(wt);
        wOsc.stop(wt + 0.16);
      });
    } catch (e) {
      console.warn(e);
    }
  }

  // Victory / Survival Fanfare
  playVictory() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    try {
      const t = this.ctx.currentTime;

      // Fanfare sequence: C4, E4, G4, C5, G4, C5
      const notes = [
        { f: 523.25, d: 0.15, gap: 0.00 },
        { f: 659.25, d: 0.15, gap: 0.14 },
        { f: 783.99, d: 0.15, gap: 0.28 },
        { f: 1046.50, d: 0.45, gap: 0.42 },
        { f: 880.00, d: 0.20, gap: 0.85 },
        { f: 1046.50, d: 0.65, gap: 1.05 }
      ];

      notes.forEach(n => {
        const nt = t + n.gap;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = "triangle";
        osc.frequency.setValueAtTime(n.f, nt);

        gain.gain.setValueAtTime(0.24, nt);
        gain.gain.exponentialRampToValueAtTime(0.001, nt + n.d);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(nt);
        osc.stop(nt + n.d);
      });

      // Cheering / noise burst
      this.playCheerBurst(t + 0.4);
    } catch (e) {
      console.warn(e);
    }
  }

  // Simulated crowd cheer burst using filtered noise
  playCheerBurst(startTime) {
    if (!this.ctx) return;
    try {
      const bufferSize = this.ctx.sampleRate * 1.5;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const output = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = (Math.random() * 2 - 1) * 0.15;
      }

      const whiteNoise = this.ctx.createBufferSource();
      whiteNoise.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1000, startTime);
      filter.Q.setValueAtTime(1.5, startTime);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.01, startTime);
      gain.gain.linearRampToValueAtTime(0.12, startTime + 0.3);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + 1.4);

      whiteNoise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      whiteNoise.start(startTime);
      whiteNoise.stop(startTime + 1.5);
    } catch (e) {
      // Noise buffer optional fallback
    }
  }

  // Start game sequence sound
  playStart() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    try {
      const freqs = [440, 554.37, 659.25, 880];
      freqs.forEach((f, i) => {
        this.playTone(f, "sine", 0.18, i * 0.08, 0.2);
      });
    } catch (e) {
      console.warn(e);
    }
  }
}

// Global sound instance
const soundFX = new SoundFX();

if (typeof module !== "undefined" && module.exports) {
  module.exports = { SoundFX, soundFX };
}
