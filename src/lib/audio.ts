/**
 * Procedural Web Audio Engine for Heirloom Wedding Invitations
 * Synthesizes a traditional subcontinental ceremonial melody (Shehnai/Flute & Tanpura Drone),
 * wax crack physics, and golden chimes with zero external audio file latency.
 */

class WeddingAudioManager {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private isPlaying: boolean = false;
  private isMuted: boolean = false;
  private sequenceTimer: number | null = null;
  private droneOscillators: OscillatorNode[] = [];
  private bgAudio: HTMLAudioElement | null = null;
  private trackSrc: string = '/assets/audio/wedding-song-opt.mp3';
  private trackStartAt: number = 0;
  private startOffsetApplied: boolean = false;

  constructor() {
    // Context will initialize on first user gesture
  }

  private initContext() {
    if (this.ctx) return;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.65, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);

      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.setValueAtTime(0.55, this.ctx.currentTime);
      this.musicGain.connect(this.masterGain);

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.setValueAtTime(0.7, this.ctx.currentTime);
      this.sfxGain.connect(this.masterGain);
    } catch (e) {
      console.warn('Web Audio not supported', e);
    }
  }

  public async unlockAudio(): Promise<boolean> {
    this.initContext();
    if (!this.ctx) return false;
    if (this.ctx.state === 'suspended') {
      try {
        await this.ctx.resume();
      } catch (err) {
        console.warn('Failed to resume audio context', err);
      }
    }
    return this.ctx.state === 'running';
  }

  /**
   * Wax Seal Crack SFX
   */
  public playWaxSealCrack(): void {
    if (this.isMuted) return;
    this.unlockAudio();
    if (!this.ctx || !this.sfxGain) return;

    const t = this.ctx.currentTime;

    // High frequency brittle snap
    const snapOsc = this.ctx.createOscillator();
    const snapGain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    snapOsc.type = 'sawtooth';
    snapOsc.frequency.setValueAtTime(1400, t);
    snapOsc.frequency.exponentialRampToValueAtTime(160, t + 0.12);

    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(2600, t);
    filter.Q.setValueAtTime(4, t);

    snapGain.gain.setValueAtTime(0.7, t);
    snapGain.gain.exponentialRampToValueAtTime(0.001, t + 0.14);

    snapOsc.connect(filter);
    filter.connect(snapGain);
    snapGain.connect(this.sfxGain);

    snapOsc.start(t);
    snapOsc.stop(t + 0.15);

    // Deep resonant thump
    const subOsc = this.ctx.createOscillator();
    const subGain = this.ctx.createGain();

    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(150, t + 0.02);
    subOsc.frequency.exponentialRampToValueAtTime(40, t + 0.25);

    subGain.gain.setValueAtTime(0.6, t + 0.02);
    subGain.gain.exponentialRampToValueAtTime(0.001, t + 0.28);

    subOsc.connect(subGain);
    subGain.connect(this.sfxGain);

    subOsc.start(t + 0.02);
    subOsc.stop(t + 0.3);
  }

  /**
   * Sacred Celestial Resonant Tone (for Bismillah and Verse interactions)
   */
  public playSacredChime(freq: number = 528): void {
    if (this.isMuted) return;
    this.unlockAudio();
    if (!this.ctx || !this.sfxGain) return;

    const t = this.ctx.currentTime;

    // Warm pure sinusoidal fundamental (528 Hz Love/Blessing Solfeggio or harmonic)
    const osc = this.ctx.createOscillator();
    const subOsc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, t);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.002, t + 1.2);

    subOsc.type = 'triangle';
    subOsc.frequency.setValueAtTime(freq * 1.5, t); // Perfect fifth harmonic shimmer

    gain.gain.setValueAtTime(0.001, t);
    gain.gain.linearRampToValueAtTime(0.25, t + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.8);

    osc.connect(gain);
    subOsc.connect(gain);
    gain.connect(this.sfxGain);

    osc.start(t);
    subOsc.start(t);
    osc.stop(t + 1.9);
    subOsc.stop(t + 1.9);
  }

  /**
   * Delicate Soft Harp / Tactile Pluck (for Timeline interactions)
   */
  public playTactilePluck(noteIndex: number = 0): void {
    if (this.isMuted) return;
    this.unlockAudio();
    if (!this.ctx || !this.sfxGain) return;

    // Pentatonic scale degrees: D4, F#4, A4, B4, D5, E5, F#5
    const pentatonic = [293.66, 369.99, 440.0, 493.88, 587.33, 659.25, 739.99];
    const freq = pentatonic[noteIndex % pentatonic.length];

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, t);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1600, t);
    filter.frequency.exponentialRampToValueAtTime(300, t + 0.4);

    gain.gain.setValueAtTime(0.2, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.45);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);

    osc.start(t);
    osc.stop(t + 0.5);
  }

  /**
   * Plays a single traditional Shehnai/Flute note with vibrato and wooden warmth
   */
  private playShehnaiNote(freq: number, startTime: number, duration: number) {
    if (!this.ctx || !this.musicGain) return;

    const osc = this.ctx.createOscillator();
    const subOsc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const noteGain = this.ctx.createGain();

    // Primary reed / pipe timbre
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, startTime);

    // Harmonic overtone
    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(freq * 2, startTime);

    // Subtle breath vibrato
    const vibrato = this.ctx.createOscillator();
    const vibratoGain = this.ctx.createGain();
    vibrato.frequency.setValueAtTime(5.5, startTime); // 5.5 Hz vibrato rate
    vibratoGain.gain.setValueAtTime(freq * 0.015, startTime);
    vibrato.connect(osc.frequency);
    vibrato.connect(subOsc.frequency);
    vibrato.start(startTime);
    vibrato.stop(startTime + duration);

    // Warm formant filter
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1200, startTime);
    filter.frequency.linearRampToValueAtTime(800, startTime + duration);

    // Gentle shehnai envelope (soft attack, sustained breath, gentle release)
    noteGain.gain.setValueAtTime(0.001, startTime);
    noteGain.gain.linearRampToValueAtTime(0.3, startTime + 0.08);
    noteGain.gain.setValueAtTime(0.28, startTime + duration - 0.08);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(filter);
    subOsc.connect(filter);
    filter.connect(noteGain);
    noteGain.connect(this.musicGain);

    osc.start(startTime);
    subOsc.start(startTime);
    osc.stop(startTime + duration);
    subOsc.stop(startTime + duration);
  }

  /**
   * Golden chime on downbeat
   */
  private playGoldenBell(startTime: number) {
    if (!this.ctx || !this.musicGain) return;
    const bellOsc = this.ctx.createOscillator();
    const bellGain = this.ctx.createGain();

    bellOsc.type = 'sine';
    bellOsc.frequency.setValueAtTime(1046.5, startTime); // C6 bell

    bellGain.gain.setValueAtTime(0.15, startTime);
    bellGain.gain.exponentialRampToValueAtTime(0.0001, startTime + 1.6);

    bellOsc.connect(bellGain);
    bellGain.connect(this.musicGain);

    bellOsc.start(startTime);
    bellOsc.stop(startTime + 1.8);
  }

  /**
   * Starts Tanpura drone (D & A strings)
   */
  private startTanpuraDrone() {
    if (!this.ctx || !this.musicGain) return;
    this.stopTanpuraDrone();

    // Tanpura frequencies: D3 (146.83 Hz), A3 (220 Hz), D4 (293.66 Hz)
    const droneFreqs = [146.83, 220.0, 293.66];
    const t = this.ctx.currentTime;

    this.droneOscillators = droneFreqs.map((f, i) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();
      const filter = this.ctx!.createBiquadFilter();

      osc.type = i === 0 ? 'sawtooth' : 'sine';
      osc.frequency.setValueAtTime(f, t);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(350 + i * 100, t);

      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.12, t + 2.0); // Slow fade-in

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.musicGain!);

      osc.start(t);
      return osc;
    });
  }

  private stopTanpuraDrone() {
    this.droneOscillators.forEach((osc) => {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // already stopped
      }
    });
    this.droneOscillators = [];
  }

  /**
   * Configures which music track is used and the initial start offset.
   * Defaults remain the original wedding song at 0 seconds.
   */
  public setTrack(src: string, startAtSeconds: number = 0): void {
    if (this.trackSrc === src && this.trackStartAt === startAtSeconds) return;

    const wasPlaying = this.isPlaying;
    this.trackSrc = src;
    this.trackStartAt = Math.max(0, startAtSeconds);
    this.startOffsetApplied = false;

    if (this.bgAudio) {
      try {
        this.bgAudio.pause();
      } catch {
        // ignore
      }
      this.bgAudio = null;
    }

    if (wasPlaying) {
      this.isPlaying = false;
      this.startTraditionalMusic();
    }
  }

  /**
   * Starts the celebratory wedding music track
   */
  public startTraditionalMusic(): void {
    if (this.isPlaying || this.isMuted) return;
    this.unlockAudio();
    this.isPlaying = true;

    if (typeof window !== 'undefined') {
      try {
        if (!this.bgAudio) {
          this.bgAudio = new Audio(this.trackSrc);
          this.bgAudio.loop = true;
          this.bgAudio.preload = 'auto';
        }
        this.bgAudio.volume = this.isMuted ? 0 : 0.65;

        const playNow = () => {
          if (!this.bgAudio || !this.isPlaying) return;
          const playPromise = this.bgAudio.play();
          if (playPromise !== undefined) {
            playPromise.catch((err) => {
              console.warn('Audio play restricted by browser autoplay policy:', err);
            });
          }
        };

        if (this.trackStartAt > 0 && !this.startOffsetApplied) {
          const audio = this.bgAudio;
          const applyOffsetAndPlay = () => {
            if (!this.isPlaying) return;
            try {
              audio.currentTime = this.trackStartAt;
            } catch {
              // ignore seek failure
            }
            this.startOffsetApplied = true;
            playNow();
          };

          if (audio.readyState >= 1) {
            applyOffsetAndPlay();
          } else {
            audio.addEventListener('loadedmetadata', applyOffsetAndPlay, { once: true });
            audio.load();
          }
        } else {
          playNow();
        }
      } catch (e) {
        console.warn('Failed to start wedding audio:', e);
      }
    }
  }

  public stopTraditionalMusic(): void {
    this.isPlaying = false;
    if (this.bgAudio) {
      try {
        this.bgAudio.pause();
      } catch (e) {
        console.warn('Error pausing audio:', e);
      }
    }
    if (this.sequenceTimer) {
      clearTimeout(this.sequenceTimer);
      this.sequenceTimer = null;
    }
    this.stopTanpuraDrone();
  }

  public toggleMusic(): boolean {
    if (this.isPlaying) {
      this.stopTraditionalMusic();
      return false;
    } else {
      this.unlockAudio();
      this.startTraditionalMusic();
      return true;
    }
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    if (this.bgAudio) {
      this.bgAudio.muted = this.isMuted;
      this.bgAudio.volume = this.isMuted ? 0 : 0.65;
    }
    if (this.ctx && this.masterGain) {
      const t = this.ctx.currentTime;
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : 0.65, t);
    }
    if (this.isMuted) {
      this.stopTraditionalMusic();
    } else {
      this.startTraditionalMusic();
    }
    return this.isMuted;
  }

  public getState() {
    return {
      isPlaying: this.isPlaying,
      isMuted: this.isMuted,
    };
  }

  public isMusicPlaying(): boolean {
    return this.isPlaying;
  }
}

export const weddingAudio = typeof window !== 'undefined' ? new WeddingAudioManager() : ({} as WeddingAudioManager);
