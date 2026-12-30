// Geluidjes (WebAudio) en de voorleesstem (SpeechSynthesis). Geen bestanden nodig.
const sound = (() => {
  let ctx, voices = [];
  const synth = window.speechSynthesis;
  const loadVoices = () => { voices = synth ? synth.getVoices() : []; };
  loadVoices();
  synth?.addEventListener?.('voiceschanged', loadVoices);

  // Browsers staan geluid pas toe na een aanraking.
  const unlock = () => {
    try {
      ctx ||= new (window.AudioContext || window.webkitAudioContext)();
      if (ctx.state !== 'running') ctx.resume().catch(() => {});
    } catch { /* geen audio beschikbaar */ }
  };
  for (const e of ['pointerdown', 'pointerup', 'keydown']) addEventListener(e, unlock, true);

  const hiss = (at, len, vol, freq) => {
    if (!ctx || !settings.sound) return;
    const t = ctx.currentTime + at, b = ctx.createBuffer(1, ctx.sampleRate * len, ctx.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 2;
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = b; f.type = 'bandpass'; f.frequency.value = freq; g.gain.value = vol;
    s.connect(f).connect(g).connect(ctx.destination); s.start(t);
  };

  const tone = (f, at, len, { type = 'sine', to = f, vol = .22 } = {}) => {
    if (!ctx || !settings.sound) return;
    const t = ctx.currentTime + at, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f, t);
    o.frequency.exponentialRampToValueAtTime(to, t + len);
    g.gain.setValueAtTime(.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + .015);
    g.gain.exponentialRampToValueAtTime(.0001, t + len);
    o.connect(g).connect(ctx.destination);
    o.start(t); o.stop(t + len + .02);
  };

  return {
    tap: () => tone(520, 0, .09, { to: 700, vol: .12 }),
    pop: () => tone(900, 0, .12, { type: 'triangle', to: 160, vol: .35 }),
    good: () => { tone(659, 0, .16); tone(988, .1, .28); },
    oops: () => tone(260, 0, .22, { to: 180, vol: .16 }),
    win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * .1, .3, { type: 'triangle' })),
    party: () => [523, 523, 659, 784, 659, 784, 1047].forEach((f, i) => tone(f, i * .14, .35, { type: 'triangle' })),
    note: f => { tone(f, 0, .9, { type: 'triangle', vol: .3 }); tone(f * 4, 0, .16, { vol: .06 }); },
    sing: f => { tone(f, 0, .16, { type: 'square', vol: .06, to: f * 1.12 }); tone(f * 1.12, .14, .4, { type: 'square', vol: .06, to: f }); },
    drum: k => { if (k === 0) tone(150, 0, .35, { to: 45, vol: .6 }); else if (k === 1) { hiss(0, .2, .6, 1800); tone(220, 0, .1, { to: 120, vol: .2 }); } else hiss(0, .5, .3, 7000); },
    boom: () => { hiss(0, .7, .5, 500); hiss(.12, .8, .12, 5000); },
    munch: () => { for (const t of [0, .16, .32]) hiss(t, .09, .7, 900); },
    scrub: () => hiss(0, .08, .18, 3200),
    say(text) {
      if (!synth || !settings.voice) return;
      synth.cancel();
      const nl = voices.filter(v => /^nl/i.test(v.lang));
      if (voices.length && !nl.length) return; // liever stil dan met een Engels accent
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'nl-NL'; u.rate = .9; u.pitch = 1.15;
      const v = nl.find(v => /nl[-_]NL/i.test(v.lang)) || nl[0];
      if (v) u.voice = v;
      synth.speak(u);
    },
    hush: () => synth?.cancel(),
  };
})();
