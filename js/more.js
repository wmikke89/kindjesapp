// Meer spelletjes: muziek, verzorgen, aankleden, kleurplaat, trein, letters, plakken en het seizoensspel.
const div = (cls, html = '') => { const d = document.createElement('div'); d.className = cls; d.innerHTML = html; return d; };
const wide = (body, box = '0 0 1200 800') => svg(body, box).replace('<svg', '<svg preserveAspectRatio="xMidYMid slice"');
const circ = (x, y, r, s = r) => `M${x - r} ${y}a${r} ${s} 0 1 0 ${2 * r} 0a${r} ${s} 0 1 0 ${-2 * r} 0z`;

/* ---------- muziek ---------- */
const NOTES = [262, 294, 330, 349, 392, 440, 494, 523];
// Noten van laag (0) naar hoog (7).
const SONGS = [
  ['Vader Jacob', [0, 1, 2, 0, 0, 1, 2, 0, 2, 3, 4, 2, 3, 4, 4, 5, 4, 3, 2, 0, 4, 5, 4, 3, 2, 0, 0, 4, 0, 0, 4, 0]],
  ['Altijd is Kortjakje ziek', [0, 0, 4, 4, 5, 5, 4, 3, 3, 2, 2, 1, 1, 0, 4, 4, 3, 3, 2, 2, 1, 4, 4, 3, 3, 2, 2, 1, 0, 0, 4, 4, 5, 5, 4, 3, 3, 2, 2, 1, 1, 0]],
  ['Jingle bells', [2, 2, 2, 2, 2, 2, 2, 4, 0, 1, 2, 3, 3, 3, 3, 3, 2, 2, 2, 2, 1, 1, 2, 1, 4, 2, 2, 2, 2, 2, 2, 2, 4, 0, 1, 2, 3, 3, 3, 3, 3, 2, 2, 2, 4, 4, 3, 1, 0]],
  ['Schaapje van Mary', [2, 1, 0, 1, 2, 2, 2, 1, 1, 1, 2, 4, 4, 2, 1, 0, 1, 2, 2, 2, 2, 1, 1, 2, 1, 0]],
  ['Roei je bootje', [0, 0, 0, 1, 2, 2, 1, 2, 3, 4, 7, 7, 7, 4, 4, 4, 2, 2, 2, 0, 0, 0, 4, 3, 2, 1, 0]],
  ['London Bridge', [4, 5, 4, 3, 2, 3, 4, 1, 2, 3, 2, 3, 4, 4, 5, 4, 3, 2, 3, 4, 1, 4, 2, 0]],
  ['When the saints', [0, 2, 3, 4, 0, 2, 3, 4, 0, 2, 3, 4, 2, 0, 2, 1, 2, 2, 1, 0, 2, 4, 4, 3, 2, 3, 4, 2, 0, 1, 0]],
  ['Eendjes uit Duitsland', [0, 1, 2, 3, 4, 4, 5, 5, 5, 5, 4, 5, 5, 5, 5, 4, 3, 3, 3, 3, 2, 2, 1, 1, 1, 1, 0]],
  ['Au clair de la lune', [0, 0, 0, 1, 2, 1, 0, 2, 1, 1, 0, 0, 0, 0, 1, 2, 1, 0, 2, 1, 1, 0]],
  ['Ode aan de vreugde', [2, 2, 3, 4, 4, 3, 2, 1, 0, 0, 1, 2, 2, 1, 1, 2, 2, 3, 4, 4, 3, 2, 1, 0, 0, 1, 2, 1, 0, 0]],
];
const drum = (c, i) => svg(i === 2
  ? `<path d="M50 40v56M30 96h40" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><ellipse cx="50" cy="38" rx="46" ry="13" fill="#e09a12"/><ellipse cx="50" cy="34" rx="46" ry="12" fill="#ffcb1f"/><circle cx="50" cy="29" r="6" fill="#e09a12"/>`
  : `<path d="M6 30v46q0 20 44 20t44-20V30z" fill="${c}"/><path d="M8 44l16 44 18-40 16 40 18-40 16 40" stroke="#fff" stroke-width="4" fill="none" opacity=".7"/><ellipse cx="50" cy="28" rx="45" ry="19" fill="#fff"/><ellipse cx="50" cy="28" rx="37" ry="13" fill="#ffe7c9"/>`);

function musicRound(g) {
  g.ask(settings.sound ? 'Maak maar muziek!' : 'Zet eerst het geluid aan bij Voor ouders');
  g.stage.classList.add('music');
  const cols = ['#ef4444', '#ff8a1f', '#ffcb1f', '#35b45a', '#17a2a2', '#2f7df6', '#9350e0', '#ff5fa2'];
  let song = null, step = 0;
  const hint = () => bars.forEach((b, i) => b.classList.toggle('hint', !!song && song[1][step] === i));
  // Opnemen: [tijd, wat] voor staven (0-7) en trommels/dieren (vanaf 8).
  let tape = null, taping = 0;
  const log = i => { if (taping) tape.push([Date.now() - taping, i]); };
  const hitBar = (i, own = true) => {
    sound.note(NOTES[i]); if (own) log(i);
    bars[i].classList.remove('hit'); void bars[i].offsetWidth; bars[i].classList.add('hit');
    if (own && song && song[1][step] === i && ++step === song[1].length) {
      g.confetti(bars[3], 40); song = null; songs.forEach(b => { b.ariaPressed = false; });
      g.later(() => sound.say('Wat mooi gespeeld!'), 700);
    }
    hint();
  };
  const bars = NOTES.map((_, i) => {
    const b = button('barr', '', 'Toon ' + (i + 1));
    b.style.setProperty('--c', cols[i]); b.style.setProperty('--h', 100 - i * 6 + '%');
    b.addEventListener('click', e => { if (!e.detail) hitBar(i); }); // toetsenbord
    return b;
  });
  const xylo = row('xylo', bars), under = new Map();
  const slide = e => {
    const i = bars.indexOf(document.elementFromPoint(e.clientX, e.clientY));
    if (i !== under.get(e.pointerId)) { under.set(e.pointerId, i); if (i >= 0) hitBar(i); }
  };
  xylo.addEventListener('pointerdown', e => { if (e.target.hasPointerCapture?.(e.pointerId)) e.target.releasePointerCapture(e.pointerId); under.set(e.pointerId, -1); slide(e); });
  xylo.addEventListener('pointermove', e => { if (under.has(e.pointerId)) slide(e); });
  const stop = e => under.delete(e.pointerId);
  for (const t of ['pointerup', 'pointercancel']) document.addEventListener(t, stop);
  g.onLeave = () => { for (const t of ['pointerup', 'pointercancel']) document.removeEventListener(t, stop); };
  const plays = [];
  const pad = (art, label, play) => {
    const b = button('pad', art, label);
    const no = plays.length + 8, go = own => { play(); if (own) log(no); b.classList.remove('hit'); void b.offsetWidth; b.classList.add('hit'); };
    plays.push(() => go(false));
    b.addEventListener('pointerdown', () => go(true));
    b.addEventListener('click', e => { if (!e.detail) go(true); });
    return b;
  };
  const pads = [
    ...['Grote trom', 'Kleine trom', 'Bekken'].map((l, i) => pad(drum(['#ef4444', '#2f7df6', ''][i], i), l, () => sound.drum(i))),
    ...[['koe', 165], ['kat', 392], ['kikker', 262], ['muis', 784]].map(([a, f]) => pad(animal(a), capital(ANIMALS[a].name) + ' zingt', () => sound.sing(f))),
  ];
  const songs = SONGS.map(s => {
    const b = button('song', `${icon('song')}<span>${s[0]}</span>`, 'Speel mee: ' + s[0]);
    b.ariaPressed = false;
    b.addEventListener('click', () => {
      song = song === s ? null : s; step = 0;
      songs.forEach(x => { x.ariaPressed = x === b && !!song; });
      if (song) sound.say('Tik op de staaf met de ster!');
      hint();
    });
    return b;
  });
  const rec = button('song rec', '', ''), replay = button('song', `${icon('play')}<span>Luister</span>`, 'Luister naar je liedje');
  const label = () => { const t = taping ? 'Stop' : 'Neem op'; rec.innerHTML = `${icon(taping ? 'stop' : 'rec')}<span>${t}</span>`; rec.ariaLabel = t; rec.ariaPressed = !!taping; };
  label(); replay.hidden = true;
  let playing = [];
  const quiet = () => { playing.forEach(clearTimeout); playing = []; };
  rec.addEventListener('click', () => {
    quiet();
    if (taping) { taping = 0; replay.hidden = !tape.length; } else { tape = []; taping = Date.now(); replay.hidden = true; }
    label();
  });
  replay.addEventListener('click', () => {
    quiet();
    const first = tape[0][0];
    for (const [t, i] of tape) { const h = setTimeout(() => (i < 8 ? hitBar(i, false) : plays[i - 8]()), t - first + 100); playing.push(h); g.timers.push(h); }
  });
  g.stage.append(row('songs', [rec, replay, ...songs]), xylo, row('pads', pads));
}

/* ---------- Moppie verzorgen ---------- */
const FOOD = [
  ['de appel', () => THINGS.appel[2]],
  ['de banaan', () => svg('<path d="M16 22q4-8 12-6 2 44 58 42 8 6 2 12-20 18-46 6T16 22z" fill="#ffd22e"/><path d="M20 26q8 38 62 40-50 6-62-40z" fill="#e0a912"/><path d="M15 14h12v8H15z" fill="#7a4a26"/>')],
  ['de wortel', () => svg('<path d="M66 34q-6-26 8-30 0 16 4 18 8-12 18-8-2 14-16 26z" fill="#35b45a"/><path d="M58 28q18-2 18 16Q50 82 10 94q-6-2-4-8Q20 48 58 28z" fill="#ff8a1f"/><path d="M42 42l10 8M30 58l10 8M52 60l-8-6" stroke="#d96a0c" stroke-width="4" stroke-linecap="round"/>')],
  ['de boterham', () => svg('<path d="M12 40C2 12 98 12 88 40l-4 8v36q0 8-8 8H24q-8 0-8-8V48z" fill="#c98a4a"/><path d="M20 40c-6-18 66-18 60 0l-4 8v32q0 5-5 5H29q-5 0-5-5V48z" fill="#ffe3b3"/><g fill="#6b3a1e"><rect x="34" y="44" width="10" height="4" rx="2" transform="rotate(30 39 46)"/><rect x="54" y="40" width="10" height="4" rx="2"/><rect x="60" y="60" width="10" height="4" rx="2" transform="rotate(60 65 62)"/><rect x="38" y="66" width="10" height="4" rx="2" transform="rotate(-30 43 68)"/></g>')],
];

// Poetsen: beweeg het gereedschap over alle vlekken.
function scrub(g, figure, spots, spotArt, tool, done) {
  const box = div('carebox', figure), t = div('caretool', tool);
  let last = null;
  const marks = spots.map(([x, y]) => {
    const b = button('spot', spotArt, 'Vlek');
    b.style.left = x + '%'; b.style.top = y + '%'; b.hp = 1;
    b.addEventListener('click', e => { if (!e.detail) wear(b, 1); });
    box.append(b);
    return b;
  });
  const wear = (b, d) => {
    if (b.hp <= 0) return;
    b.hp -= d; b.style.opacity = Math.max(0, .25 + b.hp * .75);
    if (b.hp > 0) return;
    b.style.visibility = 'hidden'; sound.pop(); g.confetti(b, 6, '#fff');
    if (marks.every(m => m.hp <= 0)) { g.stage.classList.add('clean'); t.remove(); g.win(); done?.(); }
  };
  const move = e => {
    const r = g.stage.getBoundingClientRect();
    t.classList.add('used'); t.style.left = e.clientX - r.left + 'px'; t.style.top = e.clientY - r.top + 'px';
    const d = last ? Math.min(60, Math.hypot(e.clientX - last[0], e.clientY - last[1])) : 40;
    last = [e.clientX, e.clientY];
    for (const b of marks) {
      const q = b.getBoundingClientRect();
      if (b.hp > 0 && Math.hypot(q.left + q.width / 2 - e.clientX, q.top + q.height / 2 - e.clientY) < q.width * .95) { wear(b, d / 160); if (Math.random() < .3) sound.scrub(); }
    }
  };
  let down = null;
  g.stage.addEventListener('pointerdown', e => { if (down !== null) return; down = e.pointerId; last = null; g.stage.setPointerCapture(down); move(e); });
  g.stage.addEventListener('pointermove', e => { if (e.pointerId === down) move(e); });
  for (const n of ['pointerup', 'pointercancel']) g.stage.addEventListener(n, e => { if (e.pointerId === down) down = null; });
  g.stage.append(box, t);
}

const CARE = [
  g => {
    g.ask('Moppie heeft honger! Geef hem eten.');
    const target = button('carebox eater', moppie({ wear: kid.wear, mouth: 'open' }), 'Moppie'); target.dataset.any = 1;
    const pieces = pick(FOOD, g.big ? 4 : 3).map(([n, a]) => { const b = button('piece', a(), n); b.dataset.key = n; return b; });
    g.stage.append(target, row('row snacks', pieces));
    dragGame(g, pieces, [target], k => {
      sound.munch(); sound.say(`Mmm, ${k}!`);
      target.classList.remove('munch'); void target.offsetWidth; target.classList.add('munch');
    });
  },
  g => {
    g.ask('Poets de tanden van Moppie!');
    const teeth = (y, h) => [0, 1, 2, 3, 4, 5].map(i => `<rect x="${43 + i * 19.4}" y="${y}" width="18" height="${h}" rx="6" fill="#fff"/>`).join('');
    scrub(g, svg(`<path d="M100 4c58 0 96 40 96 100s-38 92-96 92S4 164 4 104 42 4 100 4z" fill="#ff7a5c"/><circle cx="66" cy="42" r="22" fill="#fff"/><circle cx="134" cy="42" r="22" fill="#fff"/>${eye(70, 46, 12)}${eye(130, 46, 12)}
      <path d="M28 82q72-20 144 0 12 92-72 96-84-4-72-96z" fill="#7d1f35"/><path d="M60 160q40-26 80 0-40 26-80 0z" fill="#ff8fa3"/>${teeth(82, 28)}${teeth(134, 24)}`, '0 0 200 200'),
    [[27, 48], [46, 47], [66, 48], [34, 72], [56, 73], [75, 72]].slice(0, g.big ? 6 : 4),
    svg('<path d="M20 50q-8-30 20-30 30-14 40 14 16 30-14 42-40 12-46-26z" fill="#b5a642"/><circle cx="42" cy="44" r="7" fill="#8d8030"/><circle cx="62" cy="58" r="6" fill="#8d8030"/>'),
    svg('<g transform="rotate(38 50 50)"><rect x="42" y="30" width="15" height="100" rx="7" fill="#2f7df6"/><rect x="38" y="-6" width="23" height="40" rx="7" fill="#2f7df6"/><path d="M24-4h14v36H24z" fill="#fff"/><path d="M24 4h14v6H24zM24 18h14v6H24z" fill="#8fe0ff"/></g>'),
    () => sound.say('Wat een mooie witte tanden!'));
  },
  g => {
    g.ask('Moppie is vies! Was hem met de spons.');
    g.stage.classList.add('bath');
    const p = [[30, 60], [66, 34], [50, 74], [74, 64], [24, 34], [50, 28]].slice(0, g.big ? 6 : 4);
    scrub(g, moppie() + `<div class="tub">${svg('<g fill="#fff"><circle cx="40" cy="30" r="20"/><circle cx="76" cy="22" r="24"/><circle cx="116" cy="28" r="20"/><circle cx="154" cy="20" r="25"/><circle cx="196" cy="28" r="20"/><circle cx="228" cy="32" r="16"/></g><path d="M10 38h240l-14 54q-4 14-18 14H42q-14 0-18-14z" fill="#8fe0ff"/><path d="M4 32h252q6 0 6 8t-6 8H4q-6 0-6-8t6-8z" fill="#fff"/>', '0 0 260 110')}</div>`,
      p, svg('<path d="M18 56C6 30 34 26 38 16c16-14 24 6 38 10 24 6 18 26 12 36 4 24-20 20-30 24C40 92 22 82 18 56z" fill="#7a4e2b"/>'),
      svg('<rect x="10" y="26" width="80" height="50" rx="14" fill="#ffcb1f"/><g fill="#e09a12"><circle cx="28" cy="42" r="5"/><circle cx="50" cy="60" r="6"/><circle cx="70" cy="42" r="6"/></g><g fill="#fff" opacity=".9"><circle cx="20" cy="22" r="11"/><circle cx="40" cy="14" r="8"/><circle cx="82" cy="78" r="10"/></g>'),
      () => sound.say('Schoon!'));
  },
  g => {
    g.ask('Moppie is moe. Geef hem zijn knuffel en deken!');
    g.stage.classList.add('bedroom');
    const bed = button('bed', '', 'Het bed'), lamp = button('lamp', svg('<path d="M50 40v46M28 92h44" stroke="#7a4a26" stroke-width="8" stroke-linecap="round"/><path class="glow" d="M34 6h32l20 40H14z" fill="#ffcb1f"/>'), 'De lamp');
    bed.dataset.any = 1;
    const has = new Set();
    const draw = asleep => {
      bed.innerHTML = svg(`<path d="M6 20h20v150H6zM334 60h20v110h-20z" fill="#8a4c27"/><rect x="16" y="110" width="330" height="42" rx="10" fill="#b26a3a"/><rect x="24" y="84" width="312" height="36" rx="14" fill="#fff"/><ellipse cx="74" cy="78" rx="46" ry="22" fill="#d9ecff"/>
        <svg x="20" y="-14" width="112" height="128" viewBox="0 0 204 232">${moppie({ asleep }).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg>
        ${has.has('deken') ? `<path d="M96 66q120-16 240 14v44q-120 16-244 0-14-34 4-58z" fill="#9350e0"/><path d="M96 66q120-16 240 14v12Q216 62 92 80z" fill="#fff"/><g fill="#ffcb1f">${[150, 210, 270].map((x, i) => `<path transform="translate(${x} ${88 + i * 2}) scale(.24)" d="${STAR5}"/>`).join('')}</g>` : ''}
        ${has.has('knuffel') ? `<g transform="translate(116 34) scale(.5)">${ANIMALS.beer.art}</g>` : ''}`, '0 0 360 176');
    };
    draw(false);
    const pieces = [['knuffel', animal('beer')], ['deken', svg(`<rect x="6" y="22" width="88" height="60" rx="12" fill="#9350e0"/><path d="M6 34q0-12 12-12h64q12 0 12 12v6H6z" fill="#fff"/><path transform="translate(36 46) scale(.28)" d="${STAR5}" fill="#ffcb1f"/>`)]]
      .map(([k, a]) => { const b = button('piece', a, 'De ' + k); b.dataset.key = k; return b; });
    let ready = false;
    lamp.addEventListener('click', () => {
      sound.tap();
      if (!ready) { shake(lamp); sound.say('Eerst de knuffel en de deken!'); return; }
      ready = false; draw(true); g.stage.classList.add('dark'); $('#game').style.setProperty('--bg', '#2c3270'); $('#game').classList.add('night'); sound.say('Welterusten, Moppie!'); g.win(true);
    });
    g.stage.append(row('room', [bed, lamp]), row('row snacks', pieces));
    dragGame({ win() { ready = true; lamp.classList.add('hint'); g.ask('Doe nu de lamp uit!'); } }, pieces, [bed], k => { has.add(k); draw(false); });
  },
];

/* ---------- aankleden ---------- */
function dressRound(g) {
  g.ask('Wat trekt Moppie aan?');
  g.stage.classList.add('dress');
  const doll = div('doll');
  const draw = () => { doll.innerHTML = moppie({ wear: kid.wear }); drawMoppies(); };
  const items = WEAR.map(w => {
    const open = kid.wins >= w.need;
    const b = button('cloth' + (open ? '' : ' locked'), svg((w.back || '') + w.art, w.id === 'cape' ? '-10 100 220 130' : WEARBOX[w.slot]) + (open ? '' : `<span>${icon('lock')}</span>`), capital(w.name) + (open ? '' : ' (nog op slot)'));
    b.ariaPressed = kid.wear[w.slot] === w.id;
    b.addEventListener('click', () => {
      if (!open) { const k = w.need - kid.wins; sound.oops(); shake(b); sound.say(`Speel nog ${k === 1 ? 'één spelletje' : k + ' spelletjes'} voor ${w.name}!`); return; }
      if (kid.wear[w.slot] === w.id) delete kid.wear[w.slot]; else { kid.wear[w.slot] = w.id; sound.say(capital(w.name) + '!'); }
      sound.good(); save(); draw();
      items.forEach((x, i) => { x.ariaPressed = kid.wear[WEAR[i].slot] === WEAR[i].id; });
    });
    return b;
  });
  draw();
  g.stage.append(doll, row('wardrobe', items));
}

/* ---------- kleurplaten (400x300; elk pad is een vlak) ---------- */
const BG = 'M0 0h400v300H0z';
const PLATES = {
  huis: [[BG, 'M0 210q200-40 400 0v90H0z', circ(60, 56, 32), 'M250 70a22 22 0 0 1 30-26 30 30 0 0 1 56 6 20 20 0 0 1 4 38h-70a20 20 0 0 1-20-18z', 'M210 60h26v60h-26z', 'M110 130h150v120H110z', 'M94 136 185 56l91 80z', 'M168 180h40v70h-40z', 'M124 156h32v32h-32z', 'M218 156h32v32h-32z', 'M320 180h20v76h-20z', circ(330, 150, 40)], '<circle cx="200" cy="216" r="4"/>'],
  vis: [[BG, 'M0 250q200-40 400 4v46H0z', 'M280 140l80-50q16 50 0 104z', 'M130 90q50-60 100 6zM150 200q30 44 66-6z', circ(180, 145, 110, 66), 'M170 80q40 64 0 130h34q40-66 0-130z', 'M240 96q30 50 0 100h20q40-50 0-100z', circ(60, 60, 16), circ(90, 30, 11), 'M330 280q-30-40 0-70 20 30 0 70zM360 280q-14-30 10-52 14 30-10 52z', 'M52 240l10 18 20 2-14 14 4 20-20-10-18 10 4-20-14-14 20-2z'], '<circle cx="116" cy="130" r="9"/><path d="M82 168q16 12 32 2" fill="none"/>'],
  vlinder: [[BG, 'M190 130C150 20 50 20 50 90c0 50 80 70 140 50z', 'M210 130C250 20 350 20 350 90c0 50-80 70-140 50z', 'M190 150c-70-10-110 20-100 70 14 50 90 30 100-50z', 'M210 150c70-10 110 20 100 70-14 50-90 30-100-50z', circ(110, 90, 24), circ(290, 90, 24), circ(136, 208, 18), circ(264, 208, 18), circ(200, 160, 14, 70), circ(200, 82, 20)], '<path d="M192 64q-10-34-34-36M208 64q10-34 34-36" fill="none"/><circle cx="193" cy="80" r="3"/><circle cx="207" cy="80" r="3"/><path d="M193 88q7 6 14 0" fill="none"/>'],
  auto: [[BG, 'M0 220h400v80H0z', 'M0 220q90-90 180-20 100-90 220 0v20H0z', circ(330, 56, 30), 'M110 140 144 84q6-10 18-10h80q12 0 20 10l42 56z', 'M132 138l24-42q3-6 10-6h30v48zM210 138V90h28q8 0 12 6l30 42z', 'M50 160q0-22 24-22h232q50 6 50 44v32q0 10-10 10H60q-10 0-10-10z', circ(120, 226, 34), circ(290, 226, 34), circ(120, 226, 14), circ(290, 226, 14), 'M334 168h20q4 8 4 20h-24z'], '<path d="M203 140v82M214 160h18" fill="none"/>'],
  raket: [[BG, 'M200 20q52 50 52 130v70H148v-70q0-80 52-130z', 'M200 20q32 30 44 74h-88q12-44 44-74z', 'M148 160q-46 30-40 90l40-30zM252 160q46 30 40 90l-40-30z', circ(200, 140, 26), 'M168 220h64l-32 70z', 'M186 220h28l-14 40z', circ(70, 80, 36), 'M20 90q50 24 100-20l4 10Q74 120 22 100z', 'M330 40l10 20 22 2-16 16 4 22-20-10-20 10 4-22-16-16 22-2z', circ(350, 190, 26)], '<circle cx="344" cy="184" r="4"/><circle cx="358" cy="198" r="5"/>'],
  moppie: [[BG, 'M0 236q200-30 400 0v64H0z', 'M196 48C190 20 230 6 250 18c-6 24-30 34-54 30z', 'M194 50c-6-22-34-28-50-18 8 20 28 28 50 18z', circ(164, 258, 28, 14), circ(230, 258, 28, 14), 'M196 50c58 0 90 42 92 104 2 66-34 102-92 102s-94-36-92-102c2-62 34-104 92-104z', circ(192, 212, 46, 32), circ(162, 122, 26), circ(228, 122, 26), circ(340, 240, 34), 'M340 206q-24 34 0 68 24-34 0-68z'], '<circle cx="166" cy="124" r="13"/><circle cx="224" cy="124" r="13"/><path d="M174 156q22 24 44 0" fill="none"/>'],
  ijsje: [[BG, 'M140 160h120l-60 130z', 'M140 160h120l-14 30h-92z', circ(158, 128, 42), circ(242, 128, 42), circ(200, 78, 46), circ(200, 24, 14), 'M40 60l8 16 18 2-13 13 3 18-16-8-16 8 3-18-13-13 18-2z', 'M340 90C310 70 300 56 304 44c6-16 28-14 36 2 8-16 30-18 36-2 4 12-6 26-36 46z'], '<path d="M206 12q10-10 22-8M170 200l40 60M230 200l-40 60" fill="none"/>'],
};
function plateRound(g) {
  g.ask('Kleur de plaat!');
  g.stage.classList.add('drawing', 'coloring');
  const names = Object.keys(PLATES), colors = { ...COLORS, roze: '#ff8fc0', bruin: '#a0673c', lichtblauw: '#9fdcff', lichtgroen: '#b5e67a', zwart: '#3c3a5a', wit: '#ffffff' };
  let at = g.seed % names.length, color = COLORS.rood, undoList = [];
  const paper = div('paper');
  const fills = () => (kid.colored[names[at]] ||= {});
  const draw = () => {
    const [areas, lines] = PLATES[names[at]], f = fills();
    paper.innerHTML = `<svg viewBox="0 0 400 300" role="group" aria-label="Kleurplaat ${names[at]}"><g stroke="${INK}" stroke-width="4" stroke-linejoin="round">${areas.map((d, i) => `<path d="${d}" data-i="${i}" tabindex="0" role="button" aria-label="Vlak ${i + 1}" fill="${colors[f[i]] || '#fff'}"/>`).join('')}</g><g fill="${INK}" stroke="${INK}" stroke-width="4" stroke-linecap="round" pointer-events="none">${lines.replace(/fill="none"/g, 'style="fill:none"')}</g></svg>`;
  };
  const fill = t => {
    const i = t?.dataset?.i; if (i === undefined) return;
    const f = fills(), name = Object.keys(colors).find(k => colors[k] === color);
    undoList.push([i, f[i]]); f[i] = name; t.setAttribute('fill', color); sound.pop(); save();
  };
  paper.addEventListener('click', e => fill(e.target));
  paper.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fill(e.target); } });
  const pens = Object.entries(colors).map(([name, c]) => {
    const b = button('pen', '', capital(name)); b.style.setProperty('--c', c); b.ariaPressed = c === color;
    b.addEventListener('click', () => { color = c; pens.forEach(p => { p.ariaPressed = p === b; }); sound.tap(); sound.say(name); });
    return b;
  });
  const undo = button('tool', icon('undo'), 'Laatste kleur terug'), wipe = button('tool', icon('trash'), 'Opnieuw kleuren'), next = button('tool next', icon('next'), 'Volgende kleurplaat');
  undo.addEventListener('click', () => { const u = undoList.pop(); if (u) { if (u[1]) fills()[u[0]] = u[1]; else delete fills()[u[0]]; save(); draw(); } sound.tap(); });
  wipe.addEventListener('click', () => { kid.colored[names[at]] = {}; undoList = []; save(); draw(); sound.pop(); });
  next.addEventListener('click', () => { at = (at + 1) % names.length; undoList = []; draw(); sound.good(); });
  draw();
  g.stage.append(paper, row('pens', [...pens, undo, wipe, next]));
}

/* ---------- trein ---------- */
const wheels = `<g fill="${INK}"><circle cx="26" cy="86" r="12"/><circle cx="74" cy="86" r="12"/></g><g fill="#fff"><circle cx="26" cy="86" r="5"/><circle cx="74" cy="86" r="5"/></g>`;
const wagon = (c, t = '') => svg(`<path d="M-8 74h116v7H-8z" fill="${INK}"/><rect x="4" y="22" width="92" height="56" rx="10" fill="${c}"/><path d="M4 62h92v6q0 10-10 10H14q-10 0-10-10z" fill="#000" opacity=".15"/>${t === '' ? '<rect x="18" y="34" width="26" height="20" rx="5" fill="#fff" opacity=".7"/><rect x="56" y="34" width="26" height="20" rx="5" fill="#fff" opacity=".7"/>' : `<circle cx="50" cy="48" r="22" fill="#fff"/><text x="50" y="${59}" text-anchor="middle" font-family="Baloo,sans-serif" font-weight="800" font-size="30" fill="${INK}">${t}</text>`}${wheels}`);
const loco = () => svg(`<path d="M50 74h58v7H50z" fill="${INK}"/><path d="M18 14h18v26H18z" fill="${INK}"/><path d="M12 8h30v10H12z" fill="#ffcb1f"/><rect x="6" y="36" width="60" height="42" rx="12" fill="#ef4444"/><rect x="52" y="10" width="44" height="68" rx="8" fill="#b92c2c"/><rect x="61" y="20" width="26" height="22" rx="4" fill="#d9f2ff"/><path d="M2 78h18L8 92q-8 0-6-14z" fill="#ffcb1f"/>${eye(20, 54, 6)}${smile(24, 64, 7, 5)}${wheels}`);
function trainRound(g, n) {
  const cols = Object.values(COLORS), pattern = g.big && n % 2 === 1;
  let seq, missing, extra = [];
  if (pattern) {
    const k = g.level === 3 && n > 1 ? 3 : 2, base = pick(cols, k + 1);
    seq = [...Array(k === 3 ? 6 : 5)].map((_, i) => ({ key: base[i % k], art: wagon(base[i % k]) }));
    missing = seq.map((_, i) => i).slice(-2);
    extra = [{ key: base[k], art: wagon(base[k]) }];
  } else {
    const len = g.big ? 5 : n < 3 ? 3 : 4, from = g.level === 3 ? 2 + rnd(14) : 1, c = shuffle(cols);
    seq = [...Array(len)].map((_, i) => ({ key: from + i, art: wagon(c[i % 6], from + i) }));
    missing = g.big ? pick(seq.map((_, i) => i).slice(1), g.level === 3 ? 4 : 3) : seq.map((_, i) => i);
  }
  g.ask(pattern ? 'Welke kleur komt er nu?' : 'Zet de wagons op volgorde!');
  g.stage.classList.add('rail');
  g.stage.style.setProperty('--len', seq.length + 1);
  const targets = [];
  const cars = seq.map((s, i) => {
    if (!missing.includes(i)) return div('car', s.art);
    const t = button('car target', g.big ? '' : `<b>${s.key}</b>`, 'Plek ' + (i + 1));
    t.dataset.key = s.key; targets.push(t); return t;
  });
  const pieces = shuffle([...missing.map(i => seq[i]), ...extra]).map(s => { const b = button('piece', s.art, pattern ? 'Gekleurde wagon' : 'Wagon ' + s.key); b.dataset.key = s.key; return b; });
  const train = row('train', [div('car loco', loco()), ...cars]);
  g.stage.append(row('track', [train]), row('row', pieces));
  dragGame({ win() { g.win(true); sound.say('Tsjoeke tsjoek! Daar gaat de trein!'); g.later(() => train.classList.add('go'), 250); } }, pieces, targets, k => { if (!pattern) sound.say(String(k)); });
}

/* ---------- letters ---------- */
const LETTERS = {
  A: 'M50 10 18 90|M50 10 82 90|M30 62H70', B: 'M24 10V90|M24 10H48a19 19 0 0 1 0 38H24|M24 48H52a21 21 0 0 1 0 42H24', C: 'M80 26A36 40 0 1 0 80 74',
  D: 'M24 10V90|M24 10H42a40 40 0 0 1 0 80H24', E: 'M26 10V90|M26 10H76|M26 50H68|M26 90H76', F: 'M28 10V90|M28 10H78|M28 50H68', G: 'M80 26A36 40 0 1 0 82 72V54H56',
  H: 'M22 10V90|M78 10V90|M22 50H78', I: 'M50 10V90', J: 'M64 10V66a21 21 0 0 1-42 4', K: 'M26 10V90|M74 10 26 56|M42 42 76 90', L: 'M28 10V90H76',
  M: 'M16 90V10L50 62 84 10V90', N: 'M22 90V10L78 90V10', O: 'M50 10a34 40 0 1 0 .1 0', P: 'M26 10V90|M26 10H50a22 22 0 0 1 0 44H26', Q: 'M50 10a34 40 0 1 0 .1 0|M58 66 84 94',
  R: 'M26 10V90|M26 10H50a22 22 0 0 1 0 44H26|M48 54 76 90', S: 'M76 24C66 4 26 6 26 30 26 54 78 44 78 70 78 96 32 96 22 74', T: 'M18 10H82|M50 10V90', U: 'M22 10V60a28 30 0 0 0 56 0V10',
  V: 'M18 10 50 90 82 10', W: 'M8 10 29 90 50 34 71 90 92 10', X: 'M22 10 78 90|M78 10 22 90', Y: 'M20 10 50 50|M80 10 50 50V90', Z: 'M22 10H78L22 90H78',
};
const initial = () => kid.name.normalize('NFD').toUpperCase().match(/[A-Z]/)?.[0];
const WORDS = [...Object.keys(ANIMALS).map(a => [a, animal(a)]), ...['appel', 'bloem', 'auto', 'ster', 'vis'].map(t => [t, THINGS[t][2]]), ['hart', shape('hart', '#ff4f6d')], ['wolk', shape('wolk', '#ffffff')], ['ruit', shape('ruit', '#17a2a2')]];

function letterRound(g, n) {
  const own = initial();
  if (n === 0) g.letter = own || 'M';
  if (n === 2 || n === 4) { g.word = pick(WORDS.filter(w => w[0][0].toUpperCase() !== g.letter), 1)[0]; g.letter = g.word[0][0].toUpperCase(); }
  const L = g.letter;
  g.stage.classList.add('letters');
  if (n % 2) return trace(g, L);
  const word = n === 0 ? (own ? kid.name : 'Moppie') : g.word[0], art = n === 0 ? (own ? animal(kid.face) : moppie({ wear: kid.wear })) : g.word[1];
  g.ask(g.level === 1 ? `Waar is de ${L} van ${word}?` : `Met welke letter begint ${word}?`);
  const show = div('word', `<div>${art}</div><b></b>`);
  // De jongsten zien de letter erbij; de oudsten moeten hem zelf horen.
  show.lastChild.textContent = g.level === 1 ? L : g.level === 2 ? word : '';
  const opts = shuffle([L, ...pick(Object.keys(LETTERS).filter(l => l !== L && !(L + l).match(/OQ|QO/)), g.level === 1 ? 2 : 3)]);
  g.stage.append(show, row('nums', opts.map((l, i) => {
    const b = button('num', l, l);
    b.style.setProperty('--c', ['#2f7df6', '#ef4444', '#9350e0', '#e2670b'][i]);
    b.addEventListener('click', () => {
      if (l !== L) { sound.oops(); shake(b); sound.say(`Dat is de ${l}.`); return; }
      b.classList.add('right'); sound.good(); sound.say(`Ja! De ${L} van ${word}!`); g.win(true);
    });
    return b;
  })));
}

function trace(g, L) {
  g.ask(`Maak de letter ${L}! Begin bij de ster.`);
  const strokes = LETTERS[L].split('|');
  const box = div('trace', `<svg viewBox="0 0 100 100" role="img" aria-label="Letter ${L}"><g fill="none" stroke-linecap="round" stroke-linejoin="round">
    ${strokes.map(d => `<path d="${d}" stroke="#fff" stroke-width="17"/>`).join('')}${strokes.map(d => `<path d="${d}" stroke="${INK}" stroke-width="1.4" stroke-dasharray="1 4" opacity=".6"/>`).join('')}
    ${strokes.map(d => `<path class="ink" d="${d}" stroke="#ff7a5c" stroke-width="13"/>`).join('')}</g><g class="guide-star"><path d="${STAR5}" fill="#ffcb1f" stroke="${INK}" stroke-width="5" transform="translate(-9 -9) scale(.18)"/></g></svg>`);
  g.stage.append(box);
  const view = box.firstChild, inks = [...box.querySelectorAll('.ink')], star = box.querySelector('.guide-star');
  const len = inks.map(p => p.getTotalLength());
  let s = 0, pos = 0, down = null;
  const paint = () => {
    inks.forEach((p, i) => { p.style.strokeDasharray = `${i < s ? len[i] : i === s ? pos : 0} 999`; p.style.visibility = i < s || i === s && pos > .5 ? '' : 'hidden'; });
    if (s < inks.length) { const p = inks[s].getPointAtLength(pos); star.setAttribute('transform', `translate(${p.x} ${p.y})`); } else star.remove();
  };
  const move = e => {
    if (s >= inks.length) return;
    const r = view.getBoundingClientRect(), k = 100 / Math.min(r.width, r.height);
    const x = 50 + (e.clientX - r.left - r.width / 2) * k, y = 50 + (e.clientY - r.top - r.height / 2) * k;
    // Schuif mee zolang de vinger vlak bij het volgende stukje lijn is.
    for (let i = 0; i < 12 && pos < len[s]; i++) {
      const p = inks[s].getPointAtLength(Math.min(len[s], pos + 3));
      if (Math.hypot(p.x - x, p.y - y) > 14) break;
      pos = Math.min(len[s], pos + 3);
      if (Math.hypot(p.x - x, p.y - y) < 4) break;
    }
    if (pos >= len[s] - .5) { s++; pos = 0; sound.good(); if (s === inks.length) { sound.say(`Knap! De ${L}!`); g.win(true); } }
    paint();
  };
  box.addEventListener('pointerdown', e => { if (down !== null) return; down = e.pointerId; box.setPointerCapture(down); move(e); });
  box.addEventListener('pointermove', e => { if (e.pointerId === down) (e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]).forEach(move); });
  for (const t of ['pointerup', 'pointercancel']) box.addEventListener(t, e => { if (e.pointerId === down) down = null; });
  paint();
}

/* ---------- plakken ---------- */
const PLACES = {
  boerderij: wide('<path fill="#8fdcff" d="M0 0h1200v800H0z"/><circle cx="150" cy="130" r="70" fill="#ffd93b"/><g fill="#fff"><path d="M720 180a40 40 0 0 1 60-50 60 60 0 0 1 112 10 38 38 0 0 1 20 74H750a34 34 0 0 1-30-34z"/></g><path fill="#a8e36b" d="M0 400q300-110 620-20t580-50v470H0z"/><path fill="#7ccc55" d="M0 560q400-90 1200 10v230H0z"/><path fill="#ef4444" d="M760 300h240v210H760z"/><path fill="#b92c2c" d="M730 310 880 190l150 120z"/><path fill="#fff" d="M830 390h100v120H830z"/><path d="M830 390l100 120M930 390 830 510" stroke="#ef4444" stroke-width="10"/><circle cx="880" cy="270" r="22" fill="#fff"/><g fill="#d99a5e"><path d="M60 470h16v120H60zM180 470h16v120h-16zM300 470h16v120h-16zM30 500h320v14H30zM30 545h320v14H30z"/></g><ellipse cx="520" cy="690" rx="190" ry="52" fill="#5cc3f8"/>'),
  zee: wide('<path fill="#2fa9e0" d="M0 0h1200v800H0z"/><path fill="#5cc9f2" d="M0 0h1200v210Q900 260 600 210T0 220z"/><path fill="#1f86c4" d="M0 560q300-120 640-40t560-60v340H0z"/><path fill="#ffe0a0" d="M0 690q400-90 1200 0v110H0z"/><g fill="none" stroke-linecap="round" stroke-width="26"><path stroke="#35b45a" d="M150 720q-50-90 0-170t-10-150M230 730q40-80-6-150t16-120"/><path stroke="#ff6f91" d="M980 720V520M980 640q-80-10-74-90M980 610q80-10 74-90"/></g><g fill="#fff" opacity=".6"><circle cx="420" cy="300" r="20"/><circle cx="460" cy="230" r="13"/><circle cx="800" cy="360" r="17"/><circle cx="830" cy="290" r="11"/></g>'),
  ruimte: wide('<path fill="#2c2a6b" d="M0 0h1200v800H0z"/><g fill="#fff3b8"><circle cx="100" cy="90" r="7"/><circle cx="330" cy="200" r="5"/><circle cx="560" cy="80" r="8"/><circle cx="760" cy="220" r="5"/><circle cx="1100" cy="330" r="7"/><circle cx="60" cy="420" r="6"/><circle cx="480" cy="420" r="5"/><circle cx="900" cy="470" r="6"/></g><circle cx="240" cy="330" r="92" fill="#ff8a5c"/><path d="M110 372q150 56 270-84" stroke="#ffd36b" stroke-width="22" fill="none" stroke-linecap="round"/><circle cx="980" cy="150" r="84" fill="#17a2a2"/><path d="M910 110q80 40 140 0M900 170q90 40 160 6" stroke="#0d7a7a" stroke-width="18" fill="none"/><path fill="#c9c4e8" d="M0 640q600-150 1200 0v160H0z"/><g fill="#a49dd0"><ellipse cx="300" cy="700" rx="80" ry="24"/><ellipse cx="760" cy="670" rx="60" ry="18"/><ellipse cx="1000" cy="750" rx="90" ry="26"/></g>'),
};
const TREE = wide('<path fill="#34508f" d="M0 0h1200v800H0z"/><g fill="#fff"><circle cx="120" cy="120" r="9"/><circle cx="300" cy="260" r="7"/><circle cx="180" cy="440" r="9"/><circle cx="960" cy="140" r="8"/><circle cx="1080" cy="330" r="10"/><circle cx="900" cy="420" r="7"/></g><path fill="#fff" d="M0 690q600-90 1200 0v110H0z"/><path fill="#8a5230" d="M560 660h80v90h-80z"/><path fill="#1f7d42" d="M600 200 820 450H740L890 690H310l150-240h-80z"/><path fill="#2f9a55" d="M600 90 750 290h-60l110 190H400l110-190h-60z"/>');
const bauble = c => svg(`<rect x="42" y="4" width="16" height="16" rx="4" fill="#e09a12"/><circle cx="50" cy="56" r="38" fill="${c}"/><path d="M14 46q36 20 72 0v16q-36 20-72 0z" fill="#fff" opacity=".6"/><ellipse cx="36" cy="38" rx="7" ry="11" fill="#fff" opacity=".6" transform="rotate(28 36 38)"/>`);
const candy = svg('<path d="M34 92V36a18 18 0 0 1 36 0v8" fill="none" stroke="#fff" stroke-width="17" stroke-linecap="round"/><path d="M34 92V36a18 18 0 0 1 36 0v8" fill="none" stroke="#ef4444" stroke-width="17" stroke-dasharray="11 11"/>');

// Tik op een sticker of sleep hem de prent in; daarna kun je hem verschuiven. Terug naar de rand = weg.
function stickRound(g, ask, places, items, store, extra = []) {
  g.ask(ask);
  g.stage.classList.add('sticking');
  const names = Object.keys(places), arts = Object.fromEntries(items);
  let at = names[0], top = 1;
  const paper = div('paper'), tray = div('stickers');
  const list = () => (store[at] ||= []);
  const add = s => {
    const b = button('stuck', arts[s[0]] || '', 'Sticker');
    const place = () => { b.style.left = s[1] * 100 + '%'; b.style.top = s[2] * 100 + '%'; };
    b.drag = e => { const r = paper.getBoundingClientRect(); s[1] = (e.clientX - r.left) / r.width; s[2] = (e.clientY - r.top) / r.height; place(); };
    b.drop = () => {
      if (s[1] < -.01 || s[1] > 1.01 || s[2] < -.01 || s[2] > 1.01) { list().splice(list().indexOf(s), 1); b.remove(); sound.pop(); } else sound.good();
      save();
    };
    let id = null;
    b.addEventListener('pointerdown', e => { if (id !== null) return; id = e.pointerId; b.setPointerCapture(id); b.style.zIndex = ++top; list().push(...list().splice(list().indexOf(s), 1)); });
    b.addEventListener('pointermove', e => { if (e.pointerId === id) b.drag(e); });
    for (const t of ['pointerup', 'pointercancel']) b.addEventListener(t, e => { if (e.pointerId === id) { id = null; b.drop(); } });
    place(); paper.append(b);
    return b;
  };
  const fresh = (id, x, y) => { if (list().length >= 60) list().shift(); const s = [id, x, y]; list().push(s); return add(s); };
  const draw = () => { paper.innerHTML = `<div class="bg">${places[at]}</div>`; list().forEach(add); };
  for (const [id, art] of items) {
    const b = button('stick', art, 'Plak sticker');
    let pid = null, start, moving = null, used = false;
    b.addEventListener('pointerdown', e => { if (pid !== null) return; pid = e.pointerId; start = [e.clientX, e.clientY]; used = false; b.setPointerCapture(pid); });
    b.addEventListener('pointermove', e => {
      if (e.pointerId !== pid) return;
      const out = tray.classList.contains('side') ? Math.abs(e.clientX - start[0]) : Math.abs(e.clientY - start[1]);
      if (!moving && out > 12) { moving = fresh(id, .5, .5); used = true; }
      moving?.drag(e);
    });
    for (const t of ['pointerup', 'pointercancel']) b.addEventListener(t, e => { if (e.pointerId === pid) { pid = null; moving?.drop(); moving = null; } });
    b.addEventListener('click', () => { if (used) { used = false; return; } fresh(id, .25 + Math.random() * .5, .3 + Math.random() * .45); sound.good(); save(); });
    tray.append(b);
  }
  const wipe = button('tool', icon('trash'), 'Alles weghalen');
  wipe.addEventListener('click', () => { store[at] = []; save(); draw(); sound.pop(); });
  const tools = [wipe, ...extra];
  if (names.length > 1) {
    const next = button('tool next', icon('next'), 'Volgende prent');
    next.addEventListener('click', () => { at = names[(names.indexOf(at) + 1) % names.length]; draw(); sound.good(); sound.say(capital(at)); });
    tools.push(next);
  }
  draw();
  g.stage.append(paper, row('strip', [tray, row('tools', tools)]));
}

/* ---------- seizoenen ---------- */
function easter(y) { // Pasen volgens de Gregoriaanse kalender
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), h = (19 * a + b - d - Math.floor((b - f + 1) / 3) + 15) % 30,
    l = (32 + 2 * e + 2 * Math.floor(c / 4) - h - c % 4) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), n = h + l - 7 * m + 114;
  return new Date(y, Math.floor(n / 31) - 1, n % 31 + 1);
}
function seasonOf(d) {
  const md = (d.getMonth() + 1) * 100 + d.getDate(), days = Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - easter(d.getFullYear())) / 864e5);
  if (md >= 1227 || md <= 106) return 'nieuwjaar';
  if (md >= 1206) return 'kerst';
  if (md >= 1111) return 'sint';
  if (days >= -14 && days <= 1) return 'pasen';
  return md < 301 ? 'winter' : md < 601 ? 'lente' : md < 901 ? 'zomer' : 'herfst';
}
const season = () => settings.season === 'auto' ? seasonOf(new Date()) : settings.season;

const nut = svg('<path d="M14 54c-4-26 18-42 40-38 26 2 38 22 32 42-4 22-22 30-42 28S16 74 14 54z" fill="#b87333"/><path d="M26 44q8-18 28-18" stroke="#e0a566" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="60" cy="58" r="4" fill="#8f5522"/><circle cx="42" cy="66" r="3.5" fill="#8f5522"/>');
const leaf = c => svg(`<path d="M50 94V60" stroke="#7a4a26" stroke-width="6" stroke-linecap="round"/><path d="M50 4 62 24 82 16 78 40 96 46 78 62 82 78 58 72 50 84 42 72 18 78 22 62 4 46 22 40 18 16 38 24z" fill="${c}"/><path d="M50 22v54M50 58 74 40M50 58 26 40" stroke="#fff" stroke-width="3" opacity=".5"/>`);
const flake = svg(`<g stroke="#fff" stroke-width="8" stroke-linecap="round" fill="none">${[0, 60, 120].map(a => `<path transform="rotate(${a} 50 50)" d="M50 6v88M36 14l14 12 14-12M36 86l14-12 14 12"/>`).join('')}</g>`);
const bubble = svg('<circle cx="50" cy="50" r="44" fill="#fff" fill-opacity=".28" stroke="#fff" stroke-width="5"/><path d="M22 44q4-20 22-26" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M78 58q-4 16-18 22" stroke="#ffb3e6" stroke-width="6" fill="none" stroke-linecap="round"/>');
const butterfly = c => svg(`<path d="M48 50C30 4 2 10 6 38c2 14 24 20 42 14zM52 50C70 4 98 10 94 38c-2 14-24 20-42 14z" fill="${c}"/><path d="M48 54c-22-4-36 10-30 26 8 14 28 4 30-22zM52 54c22-4 36 10 30 26-8 14-28 4-30-22z" fill="${c}" opacity=".75"/><circle cx="24" cy="32" r="8" fill="#fff" opacity=".7"/><circle cx="76" cy="32" r="8" fill="#fff" opacity=".7"/><rect x="46" y="28" width="8" height="52" rx="4" fill="${INK}"/><path d="M48 30q-4-14-12-16M52 30q4-14 12-16" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`);
const egg = c => svg(`<path d="M50 6c20 0 34 30 34 52S70 94 50 94 16 80 16 58 30 6 50 6z" fill="${c}"/><path d="M18 46l11-9 11 9 10-9 11 9 11-9 10 9 1 12-11-8-11 8-11-8-10 8-11-8-12 8z" fill="#fff" opacity=".85"/><g fill="#fff" opacity=".85"><circle cx="34" cy="74" r="5"/><circle cx="50" cy="78" r="5"/><circle cx="66" cy="74" r="5"/></g>`);
const burst = (c, x, y, r) => `<g stroke="${c}" stroke-width="${r * .11}" stroke-linecap="round">${[...Array(12)].map((_, i) => { const a = i * Math.PI / 6; return `<path d="M${(x + r * .35 * Math.cos(a)).toFixed(1)} ${(y + r * .35 * Math.sin(a)).toFixed(1)}L${(x + r * Math.cos(a)).toFixed(1)} ${(y + r * Math.sin(a)).toFixed(1)}"/>`; }).join('')}</g>`;

const catchRound = (ask, kinds, down, color) => (g, n) => {
  g.ask(ask);
  catchGame(g, 4 + n, '#fff', () => ({ art: kinds[rnd(kinds.length)], label: 'Vang mij', ok: true, color }), true, down);
};
const anyColor = f => ['#ef4444', '#ff8a1f', '#ffcb1f', '#9350e0', '#ff6fae'].map(f);

const FEAST = {
  nieuwjaar: { name: 'Vuurwerk', bg: '#232466', night: true, free: true, art: () => svg(burst('#ffcb1f', 38, 38, 34) + burst('#ff6fae', 72, 66, 26) + burst('#5cd6ff', 24, 80, 16)), round(g) {
    g.ask('Tik in de lucht voor vuurwerk!');
    g.stage.classList.add('drawing', 'fire');
    const c = document.createElement('canvas'), x = c.getContext('2d'), sparks = [];
    c.setAttribute('role', 'img'); c.setAttribute('aria-label', 'Nachtlucht');
    let raf, prev = 0, last = 0;
    const fire = (px, py) => {
      const hue = rnd(360), two = Math.random() < .5 ? hue : hue + 50, ringed = Math.random() < .4, m = Math.min(c.width, c.height);
      if (sparks.length > 900) sparks.splice(0, 200);
      for (let i = 0; i < 70; i++) { const a = i / 70 * Math.PI * 2, v = m * (ringed ? .42 : .1 + Math.random() * .42); sparks.push({ x: px, y: py, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 0, life: 1 + Math.random() * .8, h: i % 2 ? hue : two }); }
      sound.boom();
    };
    const frame = t => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(.05, (t - prev) / 1000 || 0), m = Math.min(c.width, c.height); prev = t;
      x.clearRect(0, 0, c.width, c.height);
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i]; s.t += dt;
        if (s.t > s.life) { sparks.splice(i, 1); continue; }
        s.vx *= 1 - 1.6 * dt; s.vy = s.vy * (1 - 1.6 * dt) + m * .22 * dt; s.x += s.vx * dt; s.y += s.vy * dt;
        x.fillStyle = `hsl(${s.h} 100% 68% / ${1 - s.t / s.life})`; x.beginPath(); x.arc(s.x, s.y, m * .009, 0, 7); x.fill();
      }
    };
    const at = e => { const r = c.getBoundingClientRect(); fire((e.clientX - r.left) / r.width * c.width, (e.clientY - r.top) / r.height * c.height); };
    c.addEventListener('pointerdown', at);
    c.addEventListener('pointermove', e => { if (e.buttons && e.timeStamp - last > 220) { last = e.timeStamp; at(e); } });
    const ro = new ResizeObserver(() => { const d = Math.min(devicePixelRatio || 1, 2); c.width = c.clientWidth * d; c.height = c.clientHeight * d; });
    ro.observe(c);
    g.stage.append(c, div('town', svg(`<g fill="#14143f"><path d="M0 60h60V26l26-20 26 20v34h40V34h54v26h30V18l20-16 20 16v42h46V30h60v30h34V12l24-12 24 12v48h36v40H0z"/></g><g fill="#ffcb1f">${[[76, 40], [94, 40], [166, 46], [186, 46], [262, 34], [342, 42], [370, 42], [454, 28], [454, 52]].map(([a, b]) => `<rect x="${a}" y="${b}" width="10" height="11" rx="2"/>`).join('')}</g>`, '0 0 500 100').replace('<svg', '<svg preserveAspectRatio="none"')));
    raf = requestAnimationFrame(frame);
    g.later(() => fire(c.width * .3, c.height * .35), 400); g.later(() => fire(c.width * .7, c.height * .28), 900);
    g.onLeave = () => { cancelAnimationFrame(raf); ro.disconnect(); };
  } },
  kerst: { name: 'Kerstboom', bg: '#d8efff', free: true, art: () => svg('<path d="M42 78h16v18H42z" fill="#8a5230"/><path d="M50 6 88 80H12z" fill="#2f9a55"/><g><circle cx="50" cy="36" r="6" fill="#ffcb1f"/><circle cx="36" cy="60" r="7" fill="#ef4444"/><circle cx="62" cy="64" r="7" fill="#2f7df6"/></g>'), round: g =>
    stickRound(g, 'Versier de kerstboom!', { kerstboom: TREE }, [...Object.entries(COLORS).map(([k, c]) => ['bal-' + k, bauble(c)]), ['piek', shape('ster', COLORS.geel)], ['snoep', candy], ['hart', shape('hart', '#ef4444')], ['vlok', flake]], kid.scenes) },
  sint: { name: 'Pepernoten', bg: '#ff9d4d', art: () => nut, round: catchRound('Vang de pepernoten!', [nut], true, '#b87333') },
  pasen: { name: 'Eieren zoeken', bg: '#ffe07a', art: () => egg('#ff6fae'), round(g, n) {
    g.ask('Zoek alle paaseieren!');
    g.stage.classList.add('eggs');
    const bush = c => svg(`<g fill="${c}"><circle cx="26" cy="66" r="24"/><circle cx="74" cy="66" r="24"/><circle cx="50" cy="52" r="28"/><path d="M4 66h92v26H4z"/></g><g fill="#fff"><circle cx="34" cy="60" r="4"/><circle cx="62" cy="50" r="4"/><circle cx="72" cy="74" r="4"/></g>`);
    const goal = Math.min(4 + n, 7); let left = goal;
    const cells = [...Array(12).keys()], hide = pick(cells, goal);
    g.stage.append(row('garden', cells.map(i => {
      const d = div('bush'); d.style.setProperty('--dx', rnd(20) - 10 + '%');
      if (hide.includes(i)) {
        const b = button('egg', egg(['#ff6fae', '#2f7df6', '#9350e0', '#ff8a1f', '#17a2a2'][rnd(5)]), 'Paasei');
        b.style.setProperty('--l', 10 + rnd(45) + '%'); b.style.setProperty('--r', rnd(40) - 20 + 'deg');
        b.addEventListener('click', () => { if (b.disabled) return; b.disabled = true; b.classList.add('found'); sound.good(); g.confetti(b, 8); if (!--left) g.win(); else sound.say(String(goal - left)); });
        d.append(b);
      }
      d.insertAdjacentHTML('beforeend', bush(['#35a955', '#46b95c', '#2f9a4c'][i % 3]));
      return d;
    })));
  } },
  winter: { name: 'Sneeuw', bg: '#7cb8ee', art: () => flake, round: catchRound('Vang de sneeuwvlokken!', [flake], true, '#fff') },
  lente: { name: 'Vlinders', bg: '#a5e6b0', art: () => butterfly('#ff6fae'), round: catchRound('Tik op de vlinders!', anyColor(butterfly), false, '#ff6fae') },
  zomer: { name: 'Bellen', bg: '#4fb6e8', art: () => bubble, round: catchRound('Prik de zeepbellen!', [bubble], false, '#fff') },
  herfst: { name: 'Blaadjes', bg: '#ffcf87', art: () => leaf('#ef6a2a'), round: catchRound('Vang de blaadjes!', ['#ef4444', '#ef6a2a', '#e0a012', '#a5562a'].map(leaf), true, '#ef6a2a') },
};
const feastGame = () => ({ id: 'feest', ...FEAST[season()] });

GAMES.push(
  { id: 'kleurplaat', name: 'Kleurplaat', bg: '#9be3ea', free: true, art: () => svg(`<rect x="8" y="10" width="84" height="80" rx="10" fill="#fff"/><path d="${circ(50, 38, 16)}" fill="#ffcb1f" stroke="${INK}" stroke-width="4"/><path d="M12 72q38-26 76 0v8q0 6-6 6H18q-6 0-6-6z" fill="#35b45a" stroke="${INK}" stroke-width="4"/>`), round: plateRound },
  { id: 'muziek', name: 'Muziek', bg: '#ffc2d9', free: true, art: () => svg(['#ef4444', '#ffcb1f', '#35b45a', '#2f7df6', '#9350e0'].map((c, i) => `<rect x="${6 + i * 18}" y="${10 + i * 5}" width="15" height="${80 - i * 10}" rx="7" fill="${c}"/>`).join('') + '<path d="M30 92 84 50" stroke="#7a4a26" stroke-width="5" stroke-linecap="round"/><circle cx="85" cy="48" r="9" fill="#ff7a5c"/>'), round: musicRound },
  { id: 'verzorgen', name: 'Verzorgen', bg: '#bfe6ff', rounds: 4, art: () => moppie({ mouth: 'open' }), round: (g, n) => { CARE[n](g); } },
  { id: 'aankleden', name: 'Aankleden', bg: '#d8c2ff', free: true, art: () => moppie({ wear: { hoed: 'kroon', bril: 'zon' } }), round: dressRound },
  { id: 'trein', name: 'Trein', bg: '#b6e388', art: loco, round: trainRound },
  { id: 'letters', name: 'Letters', bg: '#ffb27a', art: () => svg(`<rect x="8" y="8" width="84" height="84" rx="18" fill="#2f7df6"/><path d="${LETTERS.A.replaceAll('|', '')}" transform="translate(18 18) scale(.64)" stroke="#fff" stroke-width="17" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`), round: letterRound },
  { id: 'plakken', name: 'Plakken', bg: '#ffe07a', free: true, art: () => svg(`<path d="M12 20q0-10 10-10h56q10 0 10 10v44L64 90H22q-10 0-10-10z" fill="#9350e0"/><path d="M88 64 64 90V74q0-10 10-10z" fill="#d8c2ff"/><path transform="translate(24 20) scale(.48)" d="${STAR5}" fill="#ffcb1f"/>`), round: g => {
    const have = STICKERS.filter(([id]) => kid.stickers.includes(id));
    stickRound(g, have.length ? 'Plak je stickers!' : 'Speel een spelletje en win stickers!', PLACES, [['moppie', moppie()], ...have], kid.scenes);
  } },
);
