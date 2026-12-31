/** Fully procedural WebAudio: no assets. Starts on the first user gesture, M toggles mute. */
export class GameAudio {
  private ctx: AudioContext | null = null;
  private master!: GainNode;
  private noise!: AudioBuffer;
  private engGain!: GainNode;
  private engA!: OscillatorNode;
  private engB!: OscillatorNode;
  private engLp!: BiquadFilterNode;
  private skidGain!: GainNode;
  private sirenGain!: GainNode;
  private sirenOsc!: OscillatorNode;
  private seaGain!: GainNode;
  muted = false;
  private lastShot = 0;
  private lastThud = 0;

  constructor() {
    const start = (): void => {
      this.init();
      this.ctx?.resume();
    };
    for (const ev of ['pointerdown', 'keydown', 'touchstart'] as const) window.addEventListener(ev, start, { passive: true });
    window.addEventListener('keydown', (e) => {
      if (e.code === 'KeyK' && !e.repeat) this.setMuted(!this.muted);
    });
    document.addEventListener('visibilitychange', () => {
      if (!this.ctx) return;
      if (document.hidden) this.ctx.suspend();
      else this.ctx.resume();
    });
  }

  setMuted(m: boolean): void {
    this.muted = m;
    if (this.master) this.master.gain.value = m ? 0 : 0.55;
  }

  private init(): void {
    if (this.ctx) return;
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    const c = new AC();
    this.ctx = c;
    this.master = c.createGain();
    this.master.gain.value = this.muted ? 0 : 0.55;
    const comp = c.createDynamicsCompressor();
    this.master.connect(comp).connect(c.destination);

    const len = c.sampleRate;
    this.noise = c.createBuffer(1, len, c.sampleRate);
    const d = this.noise.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;

    // engine: two detuned saws through a low-pass
    this.engGain = c.createGain();
    this.engGain.gain.value = 0;
    this.engLp = c.createBiquadFilter();
    this.engLp.type = 'lowpass';
    this.engLp.frequency.value = 500;
    this.engA = c.createOscillator();
    this.engB = c.createOscillator();
    this.engA.type = 'sawtooth';
    this.engB.type = 'square';
    this.engA.connect(this.engLp);
    this.engB.connect(this.engLp);
    this.engLp.connect(this.engGain).connect(this.master);
    this.engA.start();
    this.engB.start();

    // tyre screech: band-passed noise
    this.skidGain = c.createGain();
    this.skidGain.gain.value = 0;
    const sk = c.createBufferSource();
    sk.buffer = this.noise;
    sk.loop = true;
    const sbp = c.createBiquadFilter();
    sbp.type = 'bandpass';
    sbp.frequency.value = 1900;
    sbp.Q.value = 6;
    sk.connect(sbp).connect(this.skidGain).connect(this.master);
    sk.start();

    // police siren: square wobbling between two pitches
    this.sirenGain = c.createGain();
    this.sirenGain.gain.value = 0;
    this.sirenOsc = c.createOscillator();
    this.sirenOsc.type = 'square';
    const sl = c.createBiquadFilter();
    sl.type = 'lowpass';
    sl.frequency.value = 1400;
    this.sirenOsc.connect(sl).connect(this.sirenGain).connect(this.master);
    this.sirenOsc.start();

    // distant sea wash
    this.seaGain = c.createGain();
    this.seaGain.gain.value = 0.05;
    const sea = c.createBufferSource();
    sea.buffer = this.noise;
    sea.loop = true;
    const slp = c.createBiquadFilter();
    slp.type = 'lowpass';
    slp.frequency.value = 420;
    const lfo = c.createOscillator();
    lfo.frequency.value = 0.11;
    const lg = c.createGain();
    lg.gain.value = 0.035;
    lfo.connect(lg).connect(this.seaGain.gain);
    lfo.start();
    sea.connect(slp).connect(this.seaGain).connect(this.master);
    sea.start();
  }

  /** per-frame mix: speed 0..~45 world units/s, gas 0..1 */
  update(driving: boolean, speed: number, gas: number, skid: number, wanted: number, time: number): void {
    const c = this.ctx;
    if (!c || c.state !== 'running') return;
    const t = c.currentTime;
    const sp = Math.min(1, Math.abs(speed) / 42);
    const f = 34 + sp * 95 + gas * 14;
    this.engA.frequency.setTargetAtTime(f, t, 0.06);
    this.engB.frequency.setTargetAtTime(f * 0.5, t, 0.06);
    this.engLp.frequency.setTargetAtTime(260 + sp * 900 + gas * 380, t, 0.08);
    this.engGain.gain.setTargetAtTime(driving ? 0.07 + 0.07 * gas + 0.05 * sp : 0, t, 0.1);
    this.skidGain.gain.setTargetAtTime(driving ? Math.min(0.16, skid * 0.16) : 0, t, 0.04);
    this.sirenGain.gain.setTargetAtTime(wanted > 0 ? 0.018 + wanted * 0.004 : 0, t, 0.3);
    this.sirenOsc.frequency.setTargetAtTime(Math.floor(time * 2.2) % 2 ? 960 : 720, t, 0.05);
  }

  private burst(dur: number, f0: number, f1: number, gain: number, type: BiquadFilterType = 'lowpass', q = 0.7): void {
    const c = this.ctx;
    if (!c || c.state !== 'running') return;
    const t = c.currentTime;
    const s = c.createBufferSource();
    s.buffer = this.noise;
    s.loop = true;
    const f = c.createBiquadFilter();
    f.type = type;
    f.Q.value = q;
    f.frequency.setValueAtTime(f0, t);
    f.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + dur);
    const g = c.createGain();
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    s.connect(f).connect(g).connect(this.master);
    s.start(t, Math.random() * 0.5);
    s.stop(t + dur + 0.05);
  }

  private tone(freq: number, freq2: number, dur: number, gain: number, type: OscillatorType = 'sine'): void {
    const c = this.ctx;
    if (!c || c.state !== 'running') return;
    const t = c.currentTime;
    const o = c.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    o.frequency.exponentialRampToValueAtTime(Math.max(20, freq2), t + dur);
    const g = c.createGain();
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    o.connect(g).connect(this.master);
    o.start(t);
    o.stop(t + dur + 0.05);
  }

  /** weapon ids: 1 pistol, 2 smg, 3 rocket */
  shot(weapon: number): void {
    const now = performance.now();
    if (now - this.lastShot < 40) return;
    this.lastShot = now;
    if (weapon === 3) {
      this.burst(0.5, 1800, 120, 0.5);
      this.tone(160, 40, 0.35, 0.4, 'triangle');
    } else if (weapon === 4) {
      this.burst(0.28, 3000, 250, 0.6, 'bandpass', 0.7);
      this.tone(140, 40, 0.18, 0.4, 'sawtooth');
    } else if (weapon === 2) {
      this.burst(0.09, 5200, 900, 0.32, 'bandpass', 1.2);
      this.tone(220, 70, 0.06, 0.22, 'square');
    } else if (weapon === 1) {
      this.burst(0.16, 4200, 500, 0.45, 'bandpass', 0.9);
      this.tone(300, 60, 0.1, 0.28, 'square');
    } else {
      this.burst(0.07, 900, 300, 0.25); // punch whoosh
    }
  }

  explosion(): void {
    this.burst(1.3, 2200, 60, 0.9);
    this.tone(110, 28, 0.9, 0.7, 'sine');
  }

  /** impact 0..1 */
  thud(impact: number): void {
    const now = performance.now();
    if (now - this.lastThud < 90) return;
    this.lastThud = now;
    this.burst(0.18 + impact * 0.2, 1500 + impact * 1500, 120, 0.25 + impact * 0.5);
    this.tone(140, 45, 0.16, 0.2 + impact * 0.35, 'triangle');
  }

  hurt(): void {
    this.tone(260, 110, 0.14, 0.22, 'square');
  }

  cash(): void {
    this.tone(880, 880, 0.07, 0.12, 'square');
    setTimeout(() => this.tone(1320, 1320, 0.12, 0.12, 'square'), 70);
  }

  ui(): void {
    this.tone(600, 900, 0.06, 0.1, 'square');
  }
}
