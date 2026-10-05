// Sound: spoken Arabic from files, and small synthesised effects. No music, by project rule.
export class Audio {
  constructor(base = '../shared/audio/') {
    this.base = base;
    this.manifest = {};
    this.byText = {};
    // ?mute keeps automated test runs completely silent
    this.muted = new URLSearchParams(location.search).has('mute');
    this.ready = fetch(base + 'manifest.json').then((r) => r.json()).then((m) => {
      this.manifest = m;
      for (const [id, v] of Object.entries(m)) this.byText[v.ar] = id;
    }).catch(() => {});
    const wake = () => { if (this.muted) return; this.ctx ||= new (window.AudioContext || window.webkitAudioContext)(); this.ctx.resume(); };
    addEventListener('pointerdown', wake); addEventListener('keydown', wake);
  }
  idFor(text) { return this.byText[text] || this.byText[text.replace(/[!.,?]/g, '').trim()]; }
  say(id) {
    if (this.muted || !this.manifest[id]) return Promise.resolve();
    this.current?.pause();
    const a = new window.Audio(this.base + this.manifest[id].file);
    this.current = a;
    return a.play().then(() => new Promise((r) => { a.onended = r; a.onerror = r; })).catch(() => {});
  }
  tone(freqs, { dur = 0.08, type = 'square', vol = 0.05, gap = 0.07, slide = 0 } = {}) {
    if (this.muted || !this.ctx) return;
    const t0 = this.ctx.currentTime;
    freqs.forEach((f, i) => {
      const o = this.ctx.createOscillator(), g = this.ctx.createGain();
      o.type = type; o.frequency.setValueAtTime(f, t0 + i * gap);
      if (slide) o.frequency.exponentialRampToValueAtTime(f * slide, t0 + i * gap + dur);
      g.gain.setValueAtTime(vol, t0 + i * gap);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + i * gap + dur);
      o.connect(g).connect(this.ctx.destination);
      o.start(t0 + i * gap); o.stop(t0 + i * gap + dur + 0.02);
    });
  }
  noise(dur, freq, vol) {
    if (this.muted || !this.ctx) return;
    const n = this.ctx.sampleRate * dur, buf = this.ctx.createBuffer(1, n, this.ctx.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
    const s = this.ctx.createBufferSource(), f = this.ctx.createBiquadFilter(), g = this.ctx.createGain();
    s.buffer = buf; f.type = 'lowpass'; f.frequency.value = freq; g.gain.value = vol;
    s.connect(f).connect(g).connect(this.ctx.destination); s.start();
  }
  blip() { this.tone([880], { dur: 0.025, vol: 0.018 }); }
  select() { this.tone([660], { dur: 0.05, vol: 0.03 }); }
  bump() { this.tone([110], { dur: 0.09, type: 'triangle', vol: 0.12, slide: 0.6 }); }
  door() { this.noise(0.25, 900, 0.25); this.tone([196, 147], { dur: 0.12, type: 'triangle', vol: 0.05, gap: 0.12 }); }
  stairs() { [0, 0.12, 0.24].forEach((t) => setTimeout(() => this.noise(0.07, 600, 0.3), t * 1000)); }
  correct() { this.tone([784, 988, 1319], { dur: 0.14, type: 'triangle', vol: 0.07, gap: 0.09 }); }
  gentle() { this.tone([392, 330], { dur: 0.16, type: 'sine', vol: 0.08, gap: 0.12 }); }
  word() { this.tone([1047, 1319], { dur: 0.12, type: 'sine', vol: 0.06, gap: 0.08 }); }
  learned() { this.tone([523, 659, 784, 1047], { dur: 0.18, type: 'triangle', vol: 0.06, gap: 0.1 }); }
  // A soft bed of wind outdoors; nothing indoors.
  ambience(outdoor) {
    if (!this.ctx) return;
    if (!this.wind) {
      const n = this.ctx.sampleRate * 4, buf = this.ctx.createBuffer(1, n, this.ctx.sampleRate), d = buf.getChannelData(0);
      let last = 0;
      for (let i = 0; i < n; i++) { last = last * 0.985 + (Math.random() * 2 - 1) * 0.015; d[i] = last * 6; }
      const s = this.ctx.createBufferSource(); s.buffer = buf; s.loop = true;
      const f = this.ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 500;
      this.windGain = this.ctx.createGain(); this.windGain.gain.value = 0;
      s.connect(f).connect(this.windGain).connect(this.ctx.destination); s.start();
      this.wind = s;
    }
    this.windGain.gain.setTargetAtTime(this.muted ? 0 : outdoor ? 0.05 : 0, this.ctx.currentTime, 0.6);
  }
}
