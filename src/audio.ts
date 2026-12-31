import { clamp, rand } from './util';

type Shot = 'pistol' | 'smg' | 'shotgun' | 'rifle' | 'rpg';
const N = (m: number): number => 440 * Math.pow(2, (m - 69) / 12);

interface Song { bpm: number; prog: number[][]; bass: number[]; arp: number[]; lead: number[][]; lp: number; drums: 'four' | 'half' | 'break' }
export const STATIONS = ['RADIO OFF', 'NOVA 98.4', 'MIDNIGHT FM', 'VOLT RADIO'];
const SONGS: Song[] = [
  { bpm: 104, prog: [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]], bass: [0, 0, 12, 0, 0, 12, 0, 7], arp: [0, 1, 2, 1, 0, 2, 1, 2], lead: [[76, 0, 74, 72, 0, 69, 0, 72], [72, 0, 69, 0, 65, 0, 67, 69], [67, 0, 72, 0, 76, 0, 74, 72], [74, 0, 0, 71, 0, 67, 0, 0]], lp: 2600, drums: 'four' },
  { bpm: 82, prog: [[50, 53, 57], [46, 50, 53], [43, 46, 50], [45, 49, 52]], bass: [0, 0, 0, 12, 0, 0, 7, 0], arp: [0, 2, 1, 2, 0, 1, 2, 1], lead: [[69, 0, 0, 65, 0, 64, 62, 0], [0, 0, 65, 0, 62, 0, 0, 0], [70, 0, 69, 0, 67, 0, 65, 0], [64, 0, 0, 0, 61, 0, 64, 0]], lp: 1500, drums: 'half' },
  { bpm: 128, prog: [[52, 55, 59], [48, 52, 55], [50, 54, 57], [47, 50, 54]], bass: [0, 12, 0, 12, 0, 12, 0, 12], arp: [2, 1, 0, 1, 2, 0, 1, 0], lead: [[71, 71, 0, 74, 0, 71, 0, 67], [67, 0, 64, 0, 67, 0, 71, 0], [69, 69, 0, 74, 0, 78, 0, 74], [71, 0, 0, 66, 0, 62, 0, 0]], lp: 3600, drums: 'break' },
];

/** everything synthesised: no audio files */
export class Audio {
  ac: AudioContext | null = null;
  master = 0.8; music = 0.6;
  station = 1;
  private out!: GainNode; private sfx!: GainNode; private mus!: GainNode; private lim!: DynamicsCompressorNode; private noise!: AudioBuffer; private brown!: AudioBuffer;
  private eng: { a: OscillatorNode; b: OscillatorNode; c: OscillatorNode; f: BiquadFilterNode; g: GainNode } | null = null;
  private loops: Record<string, { g: GainNode; f?: BiquadFilterNode }> = {};
  private sir: { o: OscillatorNode; g: GainNode; p: StereoPannerNode } | null = null;
  private horn: GainNode | null = null;
  private next = 0; private step = 0; private lastShot = 0;
  lx = 0; lz = 0; lyaw = 0;
  private duck = 1;

  start(): void {
    if (this.ac) { if (this.ac.state === 'suspended') void this.ac.resume(); return; }
    const C = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!C) return;
    const ac = (this.ac = new C());
    void ac.resume();
    this.out = ac.createGain(); this.lim = ac.createDynamicsCompressor(); this.sfx = ac.createGain(); this.mus = ac.createGain();
    this.lim.threshold.value = -12; this.lim.ratio.value = 8; this.lim.attack.value = 0.002; this.lim.release.value = 0.14;
    this.sfx.connect(this.lim); this.mus.connect(this.lim); this.lim.connect(this.out); this.out.connect(ac.destination);
    const mk = (br: boolean): AudioBuffer => { const b = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate), d = b.getChannelData(0); let l = 0; for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; if (br) { l = (l + 0.02 * w) / 1.02; d[i] = l * 3.5; } else d[i] = w; } return b; };
    this.noise = mk(false); this.brown = mk(true);
    const loop = (n: string, buf: AudioBuffer, type: BiquadFilterType, f: number, q = 0.7): void => { const s = ac.createBufferSource(), fl = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = buf; s.loop = true; fl.type = type; fl.frequency.value = f; fl.Q.value = q; g.gain.value = 0; s.connect(fl).connect(g).connect(this.sfx); s.start(); this.loops[n] = { g, f: fl }; };
    loop('skid', this.noise, 'bandpass', 1150, 3); loop('rain', this.noise, 'highpass', 2600); loop('sea', this.brown, 'lowpass', 520); loop('city', this.brown, 'lowpass', 210); loop('wind', this.noise, 'bandpass', 480, 0.5); loop('heli', this.brown, 'lowpass', 160); loop('fire', this.brown, 'bandpass', 700, 0.6);
    const a = ac.createOscillator(), b = ac.createOscillator(), c = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain();
    a.type = 'sawtooth'; b.type = 'square'; c.type = 'sine'; f.type = 'lowpass'; f.frequency.value = 400; g.gain.value = 0;
    const bg = ac.createGain(); bg.gain.value = 0.4; a.connect(f); b.connect(bg).connect(f); c.connect(f); f.connect(g).connect(this.sfx); a.start(); b.start(); c.start();
    this.eng = { a, b, c, f, g };
    const so = ac.createOscillator(), sg = ac.createGain(), sp = ac.createStereoPanner(), sf = ac.createBiquadFilter(); so.type = 'triangle'; sf.type = 'lowpass'; sf.frequency.value = 1700; sg.gain.value = 0; so.connect(sf).connect(sg).connect(sp).connect(this.sfx); so.start(); this.sir = { o: so, g: sg, p: sp };
    const h1 = ac.createOscillator(), h2 = ac.createOscillator(), hg = ac.createGain(); h1.type = h2.type = 'square'; h1.frequency.value = 370; h2.frequency.value = 466; hg.gain.value = 0; h1.connect(hg); h2.connect(hg); hg.connect(this.sfx); h1.start(); h2.start(); this.horn = hg;
    this.next = ac.currentTime + 0.1;
  }
  get stationName(): string { return STATIONS[this.station]; }
  private at(x?: number, z?: number): { g: number; p: number } {
    if (x === undefined || z === undefined) return { g: 1, p: 0 };
    const dx = x - this.lx, dz = z - this.lz, d = Math.hypot(dx, dz);
    return { g: 1 / (1 + (d / 14) * (d / 14)), p: d < 1 ? 0 : clamp((-dx * Math.cos(this.lyaw) + dz * Math.sin(this.lyaw)) / d, -1, 1) * 0.8 };
  }
  /** filtered noise burst */
  private burst(t: number, dur: number, f0: number, f1: number, vol: number, pan = 0, type: BiquadFilterType = 'lowpass', q = 0.8): void {
    const ac = this.ac!, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), p = ac.createStereoPanner();
    s.buffer = this.noise; f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0008, t + dur); p.pan.value = pan;
    s.connect(f).connect(g).connect(p).connect(this.sfx); s.start(t, Math.random()); s.stop(t + dur + 0.02);
  }
  private tone(t: number, dur: number, f0: number, f1: number, vol: number, type: OscillatorType = 'sine', pan = 0, dst: AudioNode = this.sfx): void {
    const ac = this.ac!, o = ac.createOscillator(), g = ac.createGain(), p = ac.createStereoPanner();
    o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0008, t + dur); p.pan.value = pan;
    o.connect(g).connect(p).connect(dst); o.start(t); o.stop(t + dur + 0.02);
  }
  shot(k: Shot, x?: number, z?: number): void {
    if (!this.ac) return;
    const { g, p } = this.at(x, z), t = this.ac.currentTime, v = g * 0.9;
    if (v < 0.02) return;
    if (x !== undefined) { if (t - this.lastShot < 0.03) return; this.lastShot = t; }
    const far = 0.35 + g * 0.65, r = rand(0.93, 1.07);
    const S = { pistol: [0.16, 5200, 0.8, 190], smg: [0.11, 6400, 0.6, 230], shotgun: [0.34, 3600, 1.15, 120], rifle: [0.2, 5600, 0.95, 150], rpg: [0.6, 1800, 0.9, 80] }[k];
    this.burst(t, 0.022, 9000 * far, 3000, v * S[2] * 0.9, p, 'highpass');
    this.burst(t, S[0] * r, S[1] * far, 260, v * S[2], p);
    this.tone(t, S[0] * 0.8, S[3] * r, 42, v * S[2] * 0.95, 'sine', p);
    // slap-back off the buildings
    this.burst(t + 0.09, S[0] * 1.8, 1300, 180, v * 0.16 * S[2], -p, 'bandpass');
  }
  boom(x: number, z: number): void {
    if (!this.ac) return;
    const { g, p } = this.at(x, z), t = this.ac.currentTime, v = Math.min(1.3, g * 1.8 + 0.12);
    this.burst(t, 0.06, 8000, 1500, v * 0.8, p); this.burst(t, 1.5, 1600, 50, v * 1.1, p); this.tone(t, 0.9, 110, 24, v * 1.2, 'sine', p); this.burst(t + 0.16, 2.2, 500, 60, v * 0.45, -p * 0.5);
    this.duck = 0.4;
  }
  crash(v: number, x?: number, z?: number): void {
    if (!this.ac) return;
    const { g, p } = this.at(x, z), t = this.ac.currentTime, k = clamp(v / 18, 0.12, 1) * g;
    if (k < 0.02) return;
    this.burst(t, 0.16 + k * 0.3, 2600, 160, k * 0.9, p); this.tone(t, 0.2, 130, 40, k * 0.9, 'triangle', p);
    if (v > 6) for (let i = 0; i < 4; i++) this.burst(t + 0.04 + i * rand(0.03, 0.07), 0.1, rand(4000, 8000), 2500, k * 0.24, p, 'bandpass', 6);
  }
  thud(x?: number, z?: number, hard = false): void { if (!this.ac) return; const { g, p } = this.at(x, z), t = this.ac.currentTime; this.burst(t, 0.09, hard ? 1800 : 900, 120, 0.6 * g, p); this.tone(t, 0.12, hard ? 170 : 120, 45, 0.8 * g, 'sine', p); }
  whoosh(): void { if (this.ac) this.burst(this.ac.currentTime, 0.16, 500, 1600, 0.16, 0, 'bandpass', 1.5); }
  tick(head: boolean, kill: boolean): void { if (!this.ac) return; const t = this.ac.currentTime; this.tone(t, 0.05, head ? 2100 : 1400, head ? 1900 : 1100, 0.16, 'square'); if (kill) { this.tone(t + 0.05, 0.12, 700, 220, 0.22, 'square'); } }
  click(): void { if (this.ac) this.burst(this.ac.currentTime, 0.03, 3500, 2000, 0.3, 0, 'bandpass', 4); }
  reload(): void { if (!this.ac) return; const t = this.ac.currentTime; this.burst(t, 0.04, 2400, 1500, 0.35, 0, 'bandpass', 5); this.burst(t + 0.28, 0.04, 1800, 1000, 0.35, 0, 'bandpass', 5); this.burst(t + 0.55, 0.06, 3200, 1800, 0.45, 0, 'bandpass', 5); }
  ricochet(x: number, z: number): void { if (!this.ac || Math.random() > 0.35) return; const { g, p } = this.at(x, z); this.tone(this.ac.currentTime, 0.25, rand(2200, 3600), rand(700, 1200), 0.07 * g, 'sine', p); }
  pickup(): void { this.jingle([72, 79, 84], 0.06, 0.14); }
  cash(): void { this.jingle([88, 93], 0.05, 0.12); }
  ui(): void { this.jingle([76], 0.05, 0.1); }
  good(): void { this.jingle([60, 64, 67, 72, 76, 79, 84], 0.11, 0.2); }
  bad(): void { this.jingle([57, 53, 50, 45], 0.2, 0.2); }
  star(): void { this.jingle([69, 74], 0.09, 0.16); }
  scream(x: number, z: number): void { if (!this.ac) return; const { g, p } = this.at(x, z), t = this.ac.currentTime, f = rand(420, 780); if (g > 0.05) { this.tone(t, 0.3, f, f * 1.5, 0.1 * g, 'sawtooth', p); this.tone(t + 0.2, 0.35, f * 1.5, f * 0.8, 0.08 * g, 'sawtooth', p); } }
  private jingle(n: number[], gap: number, vol: number): void { if (!this.ac) return; const t = this.ac.currentTime; n.forEach((m, i) => { this.tone(t + i * gap, 0.22, N(m), N(m), vol, 'square'); this.tone(t + i * gap, 0.3, N(m + 12), N(m + 12), vol * 0.4, 'triangle'); }); }

  /** per-frame mix of loops */
  update(s: { car: boolean; rpm: number; load: number; skid: number; siren: number; sx: number; sz: number; rain: number; sea: number; speed: number; heli: number; fire: number; horn: boolean; paused: boolean; acc: number }): void {
    const ac = this.ac;
    if (!ac) return;
    const t = ac.currentTime, set = (p: AudioParam, v: number, k = 0.05): void => { p.setTargetAtTime(v, t, k); };
    set(this.out.gain, s.paused ? this.master * 0.35 : this.master, 0.08);
    this.duck += (1 - this.duck) * 0.01;
    set(this.mus.gain, this.music * this.duck * (s.car || s.paused ? 0.5 : 0.0), 0.25);
    const e = this.eng!, f = 34 + s.rpm * (90 + s.acc * 2);
    set(e.a.frequency, f, 0.03); set(e.b.frequency, f * 0.502, 0.03); set(e.c.frequency, f * 0.25, 0.03);
    set(e.f.frequency, 240 + s.rpm * 1100 + s.load * 900); set(e.g.gain, s.car ? 0.075 + s.load * 0.075 + s.rpm * 0.03 : 0);
    const L = this.loops;
    set(L.skid.g.gain, s.skid * 0.16); set(L.skid.f!.frequency, 950 + s.speed * 9); set(L.rain.g.gain, s.rain * 0.05); set(L.sea.g.gain, s.sea * 0.45, 0.4); set(L.city.g.gain, 0.3, 0.4); set(L.wind.g.gain, clamp((s.speed - 14) / 60, 0, 1) * 0.16); set(L.fire.g.gain, s.fire * 0.35);
    set(L.heli.g.gain, s.heli * (0.7 + 0.7 * Math.sin(t * 74)), 0.004);
    const q = this.at(s.sx, s.sz);
    set(this.sir!.g.gain, s.siren ? 0.2 * Math.min(1, q.g * 1.6) : 0, 0.1); set(this.sir!.p.pan, q.p); this.sir!.o.frequency.setTargetAtTime(q.g > 0.35 ? 700 + 420 * ((t * 3.4) % 1) : 760 + 330 * Math.sin(t * 2.2), t, 0.02);
    set(this.horn!.gain, s.horn ? 0.09 : 0, 0.01);
    this.sequence(t);
  }
  private sequence(t: number): void {
    if (this.station === 0) { this.next = Math.max(this.next, t + 0.05); return; }
    const S = SONGS[this.station - 1], sp = 60 / S.bpm / 4;
    if (this.next < t - 0.5) this.next = t + 0.05;
    while (this.next < t + 0.14) { this.note(S, this.next, this.step++, sp); this.next += sp; }
  }
  private note(S: Song, t: number, i: number, sp: number): void {
    const ac = this.ac!, bar = (i >> 4) % 4, st = i % 16, sec = (i >> 6) % 4, ch = S.prog[bar], m = this.mus;
    const voice = (f: number, dur: number, vol: number, type: OscillatorType, cut: number, det = 0, pan = 0, atk = 0.005): void => {
      const o = ac.createOscillator(), fl = ac.createBiquadFilter(), g = ac.createGain(), p = ac.createStereoPanner();
      o.type = type; o.frequency.value = f; o.detune.value = det; fl.type = 'lowpass'; fl.frequency.setValueAtTime(cut, t); fl.frequency.exponentialRampToValueAtTime(cut * 0.35, t + dur); fl.Q.value = 3; p.pan.value = pan;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + atk); g.gain.setTargetAtTime(0.0001, t + dur * 0.6, dur * 0.2);
      o.connect(fl).connect(g).connect(p).connect(m); o.start(t); o.stop(t + dur * 1.6);
    };
    if (st % 2 === 0) { const b = S.bass[st >> 1], f = N(ch[0] - 24 + b); voice(f, sp * 1.8, 0.34, 'sawtooth', 700); voice(f, sp * 1.8, 0.2, 'square', 420); }
    if (st === 0) for (const [k, n] of ch.entries()) for (const d of [-9, 8]) voice(N(n + 12), sp * 15, 0.055, 'sawtooth', S.lp * 0.6, d, (k - 1) * 0.5, sp * 2);
    if (sec > 0) voice(N(ch[S.arp[st % 8]] + 24), sp * 1.2, 0.06, 'square', S.lp, 0, st % 2 ? 0.4 : -0.4);
    if (sec > 1 && st % 2 === 0) { const n = S.lead[bar][st >> 1]; if (n) { voice(N(n), sp * 3, 0.13, 'sawtooth', S.lp * 1.4, 5); voice(N(n), sp * 3, 0.08, 'square', S.lp, -6); } }
    const kick = S.drums === 'four' ? st % 4 === 0 : S.drums === 'half' ? st === 0 || st === 10 : st === 0 || st === 6 || st === 10, sn = S.drums === 'half' ? st === 8 : st % 8 === 4;
    if (kick) this.tone(t, 0.28, 150, 38, 0.75, 'sine', 0, m);
    const nz = (dur: number, f: number, v: number): void => { const s = ac.createBufferSource(), fl = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = this.noise; fl.type = 'highpass'; fl.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur); s.connect(fl).connect(g).connect(m); s.start(t, Math.random()); s.stop(t + dur); };
    if (sn) { nz(0.24, 1300, 0.36); this.tone(t, 0.12, 220, 140, 0.25, 'triangle', 0, m); }
    if (st % 2 === 0) nz(st % 4 === 2 ? 0.09 : 0.035, 7500, 0.1);
  }
}
