// Real-time client-side romantic synthesiser using Web Audio API
export class RomanticSynth {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private isPlaying: boolean = false;
  private intervalId: any = null;
  private currentStep: number = 0;

  // Romantic chord progression (Canon in D inspired / Warm Pop ballad)
  // Chords: Cmaj7 -> G6 -> Am -> Em -> Fmaj7 -> Cmaj7 -> Fmaj7 -> G7
  private chords = [
    { root: 261.63, thirds: [329.63, 392.00, 493.88] }, // Cmaj7 (C4, E4, G4, B4)
    { root: 196.00, thirds: [293.66, 392.00, 493.88] }, // G6 (G3, D4, G4, B4)
    { root: 220.00, thirds: [261.63, 329.63, 392.00] }, // Am7 (A3, C4, E4, G4)
    { root: 164.81, thirds: [246.94, 329.63, 392.00] }, // Em7 (E3, B3, E4, G4)
    { root: 174.61, thirds: [261.63, 349.23, 440.00] }, // Fmaj7 (F3, C4, F4, A4)
    { root: 261.63, thirds: [329.63, 392.00, 523.25] }, // C (C4, E4, G4, C5)
    { root: 174.61, thirds: [261.63, 349.23, 440.00] }, // Fmaj7 (F3, C4, F4, A4)
    { root: 196.00, thirds: [246.94, 293.66, 349.23] }, // G7 (G3, B3, D4, F4)
  ];

  // Sweet melody notes that fit the chords
  private melody = [
    [523.25, 587.33, 659.25, 783.99], // C5, D5, E5, G5
    [587.33, 659.25, 698.46, 783.99], // D5, E5, F5, G5
    [440.00, 523.25, 659.25, 880.00], // A4, C5, E5, A5
    [392.00, 493.88, 587.33, 783.99], // G4, B4, D5, G5
    [349.23, 440.00, 523.25, 698.46], // F4, A4, C5, F5
    [523.25, 659.25, 783.99, 1046.50], // C5, E5, G5, C6
    [698.46, 783.99, 880.00, 1046.50], // F5, G5, A5, C6
    [587.33, 698.46, 783.99, 987.77]  // D5, F5, G5, B5
  ];

  constructor() {}

  public init() {
    if (this.ctx) return;
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      this.ctx = new AudioContextClass();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.08, this.ctx.currentTime); // Soft background level
      this.masterGain.connect(this.ctx.destination);
    } catch (e) {
      console.warn('Web Audio API is not supported in this browser.');
    }
  }

  public start() {
    this.init();
    if (!this.ctx || this.isPlaying) return;

    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    this.isPlaying = true;
    this.currentStep = 0;

    // Tick every 1.8 seconds for a relaxing, slow rhythm
    const stepDuration = 1800;
    this.playStep();
    this.intervalId = setInterval(() => {
      this.playStep();
    }, stepDuration);
  }

  private playStep() {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const chordIdx = this.currentStep % this.chords.length;
    const chord = this.chords[chordIdx];
    const melodyNotes = this.melody[chordIdx];

    // --- 1. Play Soft Bass Root Note ---
    const bassOsc = this.ctx.createOscillator();
    const bassGain = this.ctx.createGain();
    bassOsc.type = 'triangle'; // Smooth, deep
    bassOsc.frequency.setValueAtTime(chord.root / 2, now); // Octave below root
    
    bassGain.gain.setValueAtTime(0, now);
    bassGain.gain.linearRampToValueAtTime(0.2, now + 0.1);
    bassGain.gain.exponentialRampToValueAtTime(0.001, now + 1.5);
    
    bassOsc.connect(bassGain);
    bassGain.connect(this.masterGain);
    bassOsc.start(now);
    bassOsc.stop(now + 1.6);

    // --- 2. Play Arpeggiated Chord Tones ---
    chord.thirds.forEach((freq, idx) => {
      const padOsc = this.ctx.createOscillator();
      const padGain = this.ctx.createGain();
      padOsc.type = 'sine'; // Super warm
      padOsc.frequency.setValueAtTime(freq, now + idx * 0.15); // Staggered arpeggiation
      
      padGain.gain.setValueAtTime(0, now + idx * 0.15);
      padGain.gain.linearRampToValueAtTime(0.12, now + idx * 0.15 + 0.2);
      padGain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.15 + 1.2);
      
      padOsc.connect(padGain);
      padGain.connect(this.masterGain);
      padOsc.start(now + idx * 0.15);
      padOsc.stop(now + idx * 0.15 + 1.3);
    });

    // --- 3. Play Random Dreamy Melody Note ---
    if (Math.random() > 0.15) {
      const melodyFreq = melodyNotes[Math.floor(Math.random() * melodyNotes.length)];
      const melOsc = this.ctx.createOscillator();
      const melGain = this.ctx.createGain();
      melOsc.type = 'sine';
      melOsc.frequency.setValueAtTime(melodyFreq, now + 0.4); // Delay melody slightly
      
      melGain.gain.setValueAtTime(0, now + 0.4);
      melGain.gain.linearRampToValueAtTime(0.15, now + 0.4 + 0.1);
      melGain.gain.exponentialRampToValueAtTime(0.001, now + 0.4 + 0.9);
      
      melOsc.connect(melGain);
      melGain.connect(this.masterGain);
      melOsc.start(now + 0.4);
      melOsc.stop(now + 0.4 + 1.0);
    }

    this.currentStep++;
  }

  public stop() {
    this.isPlaying = false;
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  public toggle() {
    if (this.isPlaying) {
      this.stop();
    } else {
      this.start();
    }
    return this.isPlaying;
  }

  public getIsPlaying() {
    return this.isPlaying;
  }
}

// Export a single global instance for simplicity
export const romanticBackgroundMusic = new RomanticSynth();
