/**
 * English Taboo Game - Sound Effects Engine
 * Built entirely with the Web Audio API for zero-dependency, instant, offline audio playback.
 */

class SoundFX {
  constructor() {
    this.ctx = null;
    this.enabled = true;

    // Load saved sound preference
    const saved = localStorage.getItem("taboo_sound_enabled");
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
    localStorage.setItem("taboo_sound_enabled", this.enabled);
    return this.enabled;
  }

  playTone(freq, type, duration, startTime = 0, gainLevel = 0.2) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    const t = this.ctx.currentTime + startTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);

    gain.gain.setValueAtTime(gainLevel, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(t);
    osc.stop(t + duration);
  }

  // Correct guess: Bright celebratory major chord arpeggio
  playCorrect() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
    notes.forEach((freq, idx) => {
      this.playTone(freq, "triangle", 0.35, idx * 0.07, 0.22);
    });
  }

  // Taboo hit: Deep low buzz
  playTaboo() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(140, t);
    osc.frequency.linearRampToValueAtTime(80, t + 0.35);

    gain.gain.setValueAtTime(0.28, t);
    gain.gain.linearRampToValueAtTime(0.01, t + 0.35);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(t);
    osc.stop(t + 0.35);
  }

  // Pass card: Soft modern slide / whoosh
  playPass() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(320, t);
    osc.frequency.exponentialRampToValueAtTime(580, t + 0.15);

    gain.gain.setValueAtTime(0.18, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.18);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(t);
    osc.stop(t + 0.18);
  }

  // Timer Tick (seconds 10-4)
  playTick() {
    if (!this.enabled) return;
    this.playTone(800, "sine", 0.05, 0, 0.12);
  }

  // Urgent Tick (seconds 3-1)
  playUrgentTick() {
    if (!this.enabled) return;
    this.playTone(1200, "square", 0.06, 0, 0.15);
    this.playTone(1400, "square", 0.06, 0.07, 0.15);
  }

  // Time's Up Buzzer
  playTimeUp() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    [0, 0.18, 0.36].forEach(offset => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(220, t + offset);
      osc.frequency.setValueAtTime(180, t + offset + 0.08);

      gain.gain.setValueAtTime(0.25, t + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, t + offset + 0.14);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(t + offset);
      osc.stop(t + offset + 0.15);
    });
  }

  // Victory fanfare for winner ceremony
  playVictory() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    // Fanfare melody notes: G4, C5, E5, G5, E5, G5
    const melody = [
      { f: 392.0, d: 0.15, o: 0.0 },
      { f: 523.25, d: 0.15, o: 0.16 },
      { f: 659.25, d: 0.15, o: 0.32 },
      { f: 783.99, d: 0.45, o: 0.48 },
      { f: 659.25, d: 0.15, o: 0.95 },
      { f: 783.99, d: 0.7, o: 1.12 }
    ];

    melody.forEach(n => {
      this.playTone(n.f, "triangle", n.d, n.o, 0.28);
      // add harmonic for richness
      this.playTone(n.f * 1.5, "sine", n.d, n.o, 0.12);
    });
  }

  // Subtle UI click
  playClick() {
    if (!this.enabled) return;
    this.playTone(600, "sine", 0.04, 0, 0.08);
  }
}

// Global sound manager instance
const sound = new SoundFX();
