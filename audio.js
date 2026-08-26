/**
 * KEEP OR PASS 🎲 - Audio Engine
 * 100% Web Audio API synthesized audio (Zero external audio files, Zero latency, Zero 404s).
 * Provides game show sound effects and ambient tension audio.
 */

class SoundFX {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.bgmPlaying = false;
    this.bgmInterval = null;
    this.suspenseOscs = [];

    // Load saved sound preference
    if (typeof localStorage !== "undefined") {
      const saved = localStorage.getItem("keep_or_pass_sound_enabled");
      if (saved !== null) {
        this.enabled = saved === "true";
      }
    }
  }

  init() {
    if (typeof window === "undefined") return;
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
    if (typeof localStorage !== "undefined") {
      localStorage.setItem("keep_or_pass_sound_enabled", this.enabled);
    }
    if (!this.enabled) {
      this.stopSuspense();
      this.stopBgm();
    }
    return this.enabled;
  }

  playTone(freq, type = "sine", duration = 0.2, startTime = 0, gainLevel = 0.15) {
    if (!this.enabled || typeof window === "undefined") return;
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
      console.warn("Audio error:", e);
    }
  }

  // Interactive button click / pop
  playPop() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    try {
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(520, t);
      osc.frequency.exponentialRampToValueAtTime(900, t + 0.05);

      gain.gain.setValueAtTime(0.12, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.05);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(t);
      osc.stop(t + 0.05);
    } catch (e) {
      console.warn(e);
    }
  }

  // Question appears / Whoosh
  playWhoosh() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    try {
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(180, t);
      osc.frequency.exponentialRampToValueAtTime(620, t + 0.18);

      gain.gain.setValueAtTime(0.08, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.18);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(t);
      osc.stop(t + 0.18);
    } catch (e) {
      console.warn(e);
    }
  }

  // Correct answer - uplifting classroom chime
  playCorrect() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    try {
      // Arpeggio: C5 -> E5 -> G5 -> C6
      const notes = [523.25, 659.25, 783.99, 1046.50];
      notes.forEach((freq, idx) => {
        this.playTone(freq, "triangle", 0.35, idx * 0.08, 0.22);
      });
    } catch (e) {
      console.warn(e);
    }
  }

  // Incorrect answer - Game show buzzer
  playIncorrect() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    try {
      const t = this.ctx.currentTime;
      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc1.type = "sawtooth";
      osc2.type = "sawtooth";

      osc1.frequency.setValueAtTime(130, t);
      osc2.frequency.setValueAtTime(138, t); // Dissonant beating
      osc1.frequency.exponentialRampToValueAtTime(80, t + 0.4);
      osc2.frequency.exponentialRampToValueAtTime(85, t + 0.4);

      gain.gain.setValueAtTime(0.2, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.45);

      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(this.ctx.destination);

      osc1.start(t);
      osc2.start(t);
      osc1.stop(t + 0.45);
      osc2.stop(t + 0.45);
    } catch (e) {
      console.warn(e);
    }
  }

  // Suspense Drumroll / Heartbeat when mystery card is about to be revealed
  startSuspense() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    this.stopSuspense();

    try {
      const beat = () => {
        if (!this.enabled) return;
        const t = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = "sine";
        osc.frequency.setValueAtTime(90, t);
        osc.frequency.exponentialRampToValueAtTime(45, t + 0.12);

        gain.gain.setValueAtTime(0.3, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.12);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(t);
        osc.stop(t + 0.12);
      };

      beat();
      this.suspenseTimer = setInterval(beat, 240);
    } catch (e) {
      console.warn(e);
    }
  }

  stopSuspense() {
    if (this.suspenseTimer) {
      clearInterval(this.suspenseTimer);
      this.suspenseTimer = null;
    }
  }

  // Positive Keep Reveal - Fanfare & celebration
  playPositiveReveal() {
    this.stopSuspense();
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    try {
      // Fanfare: G4, C5, E5, G5 (extended)
      const chord = [392.00, 523.25, 659.25, 783.99, 1046.50];
      chord.forEach((freq, idx) => {
        this.playTone(freq, "triangle", 0.5, idx * 0.07, 0.2);
        // Sparkle overtone
        this.playTone(freq * 2, "sine", 0.4, idx * 0.07 + 0.05, 0.08);
      });
    } catch (e) {
      console.warn(e);
    }
  }

  // Negative Keep Reveal - Sad trombone / Doom sound
  playNegativeReveal() {
    this.stopSuspense();
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    try {
      // Sad trombone sequence: F4, E4, Eb4, D4 (slide down)
      const notes = [
        { f: 349.23, d: 0.22, delay: 0.0 },
        { f: 329.63, d: 0.22, delay: 0.22 },
        { f: 311.13, d: 0.22, delay: 0.44 },
        { f: 293.66, d: 0.65, delay: 0.66 }
      ];

      notes.forEach(n => {
        const t = this.ctx.currentTime + n.delay;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(n.f, t);
        if (n.d > 0.4) {
          // Slide downwards on last note
          osc.frequency.linearRampToValueAtTime(n.f * 0.75, t + n.d);
        }

        gain.gain.setValueAtTime(0.18, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + n.d);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(t);
        osc.stop(t + n.d);
      });
    } catch (e) {
      console.warn(e);
    }
  }

  // Special Jackpot (+1000)
  playJackpot() {
    this.stopSuspense();
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    try {
      const melody = [523.25, 659.25, 783.99, 1046.50, 1318.51, 1567.98];
      melody.forEach((freq, idx) => {
        this.playTone(freq, "triangle", 0.6, idx * 0.09, 0.25);
        this.playTone(freq * 1.5, "sine", 0.4, idx * 0.09, 0.1);
      });
    } catch (e) {
      console.warn(e);
    }
  }

  // Special Disaster (-1000)
  playDisaster() {
    this.stopSuspense();
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    try {
      const t = this.ctx.currentTime;
      // Low boom
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(160, t);
      osc.frequency.exponentialRampToValueAtTime(30, t + 0.8);
      gain.gain.setValueAtTime(0.35, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.8);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(t);
      osc.stop(t + 0.8);
    } catch (e) {
      console.warn(e);
    }
  }

  // Pass action sound (Swoosh / Dodge)
  playPass() {
    this.stopSuspense();
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    try {
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(700, t);
      osc.frequency.exponentialRampToValueAtTime(250, t + 0.2);

      gain.gain.setValueAtTime(0.18, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.2);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(t);
      osc.stop(t + 0.2);
    } catch (e) {
      console.warn(e);
    }
  }

  // Victory game fanfare
  playVictory() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    try {
      const victoryNotes = [
        { f: 523.25, d: 0.15, delay: 0.0 },
        { f: 523.25, d: 0.15, delay: 0.16 },
        { f: 523.25, d: 0.15, delay: 0.32 },
        { f: 659.25, d: 0.35, delay: 0.48 },
        { f: 587.33, d: 0.2, delay: 0.85 },
        { f: 659.25, d: 0.2, delay: 1.05 },
        { f: 783.99, d: 0.7, delay: 1.25 }
      ];

      victoryNotes.forEach(n => {
        this.playTone(n.f, "triangle", n.d, n.delay, 0.25);
        this.playTone(n.f * 1.5, "sine", n.d * 0.8, n.delay, 0.1);
      });
    } catch (e) {
      console.warn(e);
    }
  }

  // Timer Tick
  playTimerTick() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    try {
      this.playTone(800, "sine", 0.04, 0, 0.08);
    } catch (e) {
      console.warn(e);
    }
  }

  // Timer Alert (final 5 seconds)
  playTimerWarning() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    try {
      this.playTone(1100, "square", 0.08, 0, 0.15);
    } catch (e) {
      console.warn(e);
    }
  }

  // Stop background music
  stopBgm() {
    if (this.bgmInterval) {
      clearInterval(this.bgmInterval);
      this.bgmInterval = null;
    }
    this.bgmPlaying = false;
  }
}

// Global Sound Instance
const soundEngine = new SoundFX();

if (typeof module !== "undefined" && module.exports) {
  module.exports = { SoundFX, soundEngine };
}
