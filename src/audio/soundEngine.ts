/**
 * Zero-dependency Web Audio API Soundscape for Zoha's Storybook.
 * - Strictly opt-in (starts muted until Zoha clicks the sound pill).
 * - iOS/Safari resilient: synchronous unlock + silent warm-up buffer + visibility pause.
 */

const PENTATONIC_HZ = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];

class CozySoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private dryGain: GainNode | null = null;
  private wetGain: GainNode | null = null;
  private reverbNode: ConvolverNode | null = null;
  private noteIndex = 0;
  private enabled = false;

  constructor() {
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', () => {
        if (!this.ctx) return;
        if (document.hidden && this.ctx.state === 'running') {
          this.ctx.suspend().catch(() => {});
        } else if (!document.hidden && this.enabled && this.ctx.state !== 'running') {
          this.ctx.resume().catch(() => {});
        }
      });
    }
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  private ensureGraph(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;

      this.ctx = new AudioCtx();
      const compressor = this.ctx.createDynamicsCompressor();
      compressor.threshold.value = -16;
      compressor.knee.value = 18;
      compressor.ratio.value = 4;

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.72;

      this.dryGain = this.ctx.createGain();
      this.dryGain.gain.value = 0.72;

      this.wetGain = this.ctx.createGain();
      this.wetGain.gain.value = 0.28;

      this.reverbNode = this.ctx.createConvolver();
      this.reverbNode.buffer = this.buildWarmImpulseResponse(this.ctx, 1.6);

      this.dryGain.connect(this.masterGain);
      this.reverbNode.connect(this.wetGain);
      this.wetGain.connect(this.masterGain);
      this.masterGain.connect(compressor);
      compressor.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  private buildWarmImpulseResponse(ctx: AudioContext, seconds: number): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * seconds);
    const buffer = ctx.createBuffer(2, length, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch += 1) {
      const data = buffer.getChannelData(ch);
      for (let i = 0; i < length; i += 1) {
        const decay = Math.exp(-3.4 * (i / ctx.sampleRate));
        data[i] = (Math.random() * 2 - 1) * decay;
      }
    }
    return buffer;
  }

  private routeSource(node: AudioNode): void {
    if (this.dryGain) node.connect(this.dryGain);
    if (this.reverbNode) node.connect(this.reverbNode);
  }

  public async toggle(): Promise<boolean> {
    this.enabled = !this.enabled;
    if (this.enabled) {
      const ctx = this.ensureGraph();
      if (ctx) {
        if (ctx.state === 'suspended' || (ctx.state as string) === 'interrupted') {
          await ctx.resume().catch(() => {});
        }
        // 1-sample silent warmup for iOS WebKit
        try {
          const silent = ctx.createBuffer(1, 1, ctx.sampleRate);
          const src = ctx.createBufferSource();
          src.buffer = silent;
          src.connect(ctx.destination);
          src.start();
        } catch {
          // ignore
        }
        this.playMusicBoxNote(659.25);
      }
    }
    return this.enabled;
  }

  public playMusicBoxNote(explicitFreq?: number): void {
    if (!this.enabled) return;
    const ctx = this.ensureGraph();
    if (!ctx || ctx.state !== 'running') return;

    const freq = explicitFreq ?? PENTATONIC_HZ[this.noteIndex % PENTATONIC_HZ.length];
    this.noteIndex += 1;

    const now = ctx.currentTime;
    const fund = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const g1 = ctx.createGain();
    const g2 = ctx.createGain();

    fund.type = 'sine';
    fund.frequency.setValueAtTime(freq, now);

    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(freq * 2.01, now);

    g1.gain.setValueAtTime(0.0001, now);
    g1.gain.linearRampToValueAtTime(0.16, now + 0.008);
    g1.gain.exponentialRampToValueAtTime(0.0001, now + 1.5);

    g2.gain.setValueAtTime(0.0001, now);
    g2.gain.linearRampToValueAtTime(0.045, now + 0.006);
    g2.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);

    fund.connect(g1);
    overtone.connect(g2);
    this.routeSource(g1);
    this.routeSource(g2);

    fund.start(now);
    overtone.start(now);
    fund.stop(now + 1.55);
    overtone.stop(now + 0.6);
  }

  public playStickerPop(): void {
    if (!this.enabled) return;
    const ctx = this.ensureGraph();
    if (!ctx || ctx.state !== 'running') return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(300, now);
    osc.frequency.exponentialRampToValueAtTime(620, now + 0.045);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.13, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.075);

    osc.connect(gain);
    if (this.dryGain) gain.connect(this.dryGain);
    osc.start(now);
    osc.stop(now + 0.08);
  }

  public playPaperRustle(): void {
    if (!this.enabled) return;
    const ctx = this.ensureGraph();
    if (!ctx || ctx.state !== 'running') return;

    const now = ctx.currentTime;
    const length = Math.floor(ctx.sampleRate * 0.24);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i += 1) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = 1.6;
    filter.frequency.setValueAtTime(2200, now);
    filter.frequency.exponentialRampToValueAtTime(1050, now + 0.24);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.1, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);

    noise.connect(filter);
    filter.connect(gain);
    this.routeSource(gain);

    noise.start(now);
    noise.stop(now + 0.25);
  }

  public playKintsugiChord(): void {
    if (!this.enabled) return;
    const ctx = this.ensureGraph();
    if (!ctx || ctx.state !== 'running') return;

    const notes = [349.23, 440.0, 523.25, 659.25, 783.99]; // Fmaj9 warm hug chord
    notes.forEach((freq, idx) => {
      const start = ctx.currentTime + idx * 0.055;
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1850, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.11, start + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 2.4);

      osc.connect(filter);
      filter.connect(gain);
      this.routeSource(gain);

      osc.start(start);
      osc.stop(start + 2.45);
    });
  }
}

export const soundEngine = new CozySoundEngine();
