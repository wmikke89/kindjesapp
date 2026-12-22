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
