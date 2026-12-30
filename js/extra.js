// Derde ronde spelletjes: bouwen, verstoppertje, sorteren, punten, doolhof, taart en samen spelen.
const HOUSE = svg('<path d="M18 46h64v46H18z" fill="#ffcb1f"/><path d="M50 8 94 48q2 4-3 4H9q-5 0-3-4z" fill="#ef4444"/><path d="M42 62h18v30H42z" fill="#8a5230"/><rect x="24" y="58" width="13" height="13" rx="2" fill="#d9f2ff"/><rect x="66" y="58" width="13" height="13" rx="2" fill="#d9f2ff"/>');

/* ---------- vormen bouwen: [vorm, kleur, x, y, breedte, hoogte, gekanteld] op een bord van 100x100 ---------- */
const BUILD = [
  ['Een huis!', [['vierkant', '#ffcb1f', 24, 44, 52, 50], ['driehoek', '#ef4444', 14, 4, 72, 42], ['vierkant', '#8a5230', 42, 64, 17, 30]]],
  ['Een ijsje!', [['driehoek', '#e0a35c', 28, 48, 44, 48, 1], ['cirkel', '#ff8fc0', 26, 14, 48, 44], ['hart', '#ef4444', 42, 1, 16, 15]]],
  ['Een auto!', [['vierkant', '#2f7df6', 6, 44, 88, 30], ['vierkant', '#8fdcff', 26, 20, 46, 25], ['cirkel', INK, 14, 62, 24, 24], ['cirkel', INK, 62, 62, 24, 24]]],
  ['Een boot!', [['driehoek', '#fff', 34, 6, 46, 48], ['vierkant', '#ef4444', 10, 60, 80, 24], ['cirkel', '#ffcb1f', 28, 64, 15, 15], ['cirkel', '#ffcb1f', 56, 64, 15, 15]]],
  ['Een raket!', [['vierkant', '#fff', 34, 28, 32, 42], ['driehoek', '#ef4444', 33, 2, 34, 28], ['cirkel', '#2f7df6', 41, 36, 18, 18], ['driehoek', '#ff8a1f', 12, 52, 22, 26], ['driehoek', '#ff8a1f', 66, 52, 22, 26], ['druppel', '#ffcb1f', 41, 71, 18, 26, 1]]],
  ['Een kat!', [['driehoek', '#d96f14', 18, 4, 26, 30], ['driehoek', '#d96f14', 56, 4, 26, 30], ['cirkel', '#ffa63f', 18, 16, 64, 58], ['cirkel', INK, 32, 36, 12, 12], ['cirkel', INK, 56, 36, 12, 12], ['hart', '#e8566b', 43, 51, 14, 13]]],
  ['Een bloem!', [['vierkant', '#35b45a', 46, 56, 8, 42], ['cirkel', '#ff6fae', 36, 4, 28, 26], ['cirkel', '#ff6fae', 36, 42, 28, 26], ['cirkel', '#ff6fae', 15, 23, 28, 26], ['cirkel', '#ff6fae', 57, 23, 28, 26], ['cirkel', '#ffcb1f', 38, 25, 24, 22]]],
  ['Een robot!', [['vierkant', '#9aa7c7', 28, 6, 44, 32], ['vierkant', '#2f7df6', 22, 42, 56, 38], ['cirkel', '#ffcb1f', 34, 14, 13, 13], ['cirkel', '#ffcb1f', 54, 14, 13, 13], ['hart', '#ef4444', 40, 50, 20, 19], ['vierkant', INK, 28, 82, 16, 15], ['vierkant', INK, 56, 82, 16, 15]]],
];
const block = ([k, c, , , , , up]) => svg(`<path d="${SHAPES[k].d}" fill="${c}"${up ? ' transform="matrix(1 0 0 -1 0 100)"' : ''}/>`, '6 6 88 88').replace('<svg', '<svg preserveAspectRatio="none"');
function buildRound(g, n) {
  const list = BUILD.filter(b => g.level === 1 ? b[1].length <= 4 : g.level === 2 ? b[1].length >= 3 : b[1].length >= 4);
  const [name, parts] = list[(n + g.seed) % list.length];
  g.ask('Bouw het plaatje met de vormen!');
  g.stage.classList.add('building');
  const make = (cls, p, html, label) => {
    const b = button(cls, html, label);
    b.dataset.key = [p[0], p[1], p[4], p[5]].join();
    for (const [k, v] of [['--x', p[2]], ['--y', p[3]], ['--w', p[4]], ['--h', p[5]]]) b.style.setProperty(k, v);
    return b;
  };
  const targets = parts.map(p => make('target', p, `<span class="shadow">${block(p)}</span>`, 'Plek voor ' + SHAPES[p[0]].name));
  const pieces = shuffle(parts).map(p => make('piece', p, block(p), capital(SHAPES[p[0]].name)));
  const board = row('plan', targets);
  g.stage.append(board, row('tray', pieces));
  dragGame({ win() { board.classList.add('done'); sound.say(name); g.win(true); } }, pieces, targets, null, true);
}

/* ---------- wie zit daar? ---------- */
const HIDES = [
  svg('<g fill="#2f9a4c"><circle cx="22" cy="62" r="20"/><circle cx="50" cy="54" r="24"/><circle cx="78" cy="62" r="20"/><path d="M2 62h96v36H2z"/></g><g fill="#fff"><circle cx="30" cy="70" r="3.5"/><circle cx="56" cy="62" r="3.5"/><circle cx="74" cy="80" r="3.5"/></g>'),
  svg('<path d="M4 38h92v58q0 4-4 4H8q-4 0-4-4z" fill="#d99a5e"/><path d="M4 38h92v13H4z" fill="#b87333"/><path transform="translate(34 58) scale(.32)" d="' + SHAPES.ster.d + '" fill="#ffcb1f"/>'),
  svg('<path d="M4 98V52q0-18 18-18h56q18 0 18 18v46z" fill="#9350e0"/><path d="M4 66q46 20 92 0v14q-46 20-92 0z" fill="#ffcb1f"/>'),
];
function hideRound(g, n) {
  const ids = pick(Object.keys(ANIMALS), Math.min(4, amount(g, n))), who = ids[rnd(ids.length)];
  g.ask('Wie zit daar?');
  g.stage.classList.add('hiding');
  const spot = div('spotbox', `<div class="who">${animal(who)}</div><div class="hide">${HIDES[n % 3]}</div>`);
  g.stage.append(spot, row('row', ids.map(id => {
    const b = button('animal', animal(id), capital(ANIMALS[id].name));
    b.addEventListener('click', () => {
      if (id !== who) { sound.oops(); shake(b); sound.say(`Nee, dat is niet ${ANIMALS[id].name}.`); return; }
      if (g.done) return;
      spot.classList.add('out'); sound.good(); sound.say(`Kiekeboe! ${ANIMALS[id].sound}`); g.win(true);
    });
    return b;
  })));
}

/* ---------- sorteren ---------- */
const crate = art => `<div class="heap"></div>${svg('<path d="M4 6h92l-8 58q-1 6-7 6H19q-6 0-7-6z" fill="#d99a5e"/><path d="M2 2h96v13H2z" fill="#b87333"/>', '0 0 100 72')}<div class="tag">${art}</div>`;
const KINDS = {
  dieren: ['de dieren', () => pick(Object.keys(ANIMALS), 3).map(a => animal(a))],
  eten: ['het eten', () => pick(FOOD, 3).map(f => f[1]())],
  rijden: ['wat rijdt', () => [car(COLORS.rood), loco(), car(COLORS.groen)]],
};
function sortRound(g, n) {
  const bins = g.level === 1 ? 2 : n < 2 ? 2 : 3, per = g.level === 1 ? 2 : bins === 3 ? 2 : 3;
  let groups, ask;
  if (n % 3 === 0) {
    ask = 'Ruim op, kleur bij kleur!';
    groups = pick(Object.keys(COLORS), bins).map(c => ({ key: c, say: c, tag: `<i style="background:${COLORS[c]}"></i>`, items: pick([car(COLORS[c]), shape('ster', COLORS[c]), shape('cirkel', COLORS[c]), balloon(COLORS[c]), bauble(COLORS[c])], per) }));
  } else if (n % 3 === 1) {
    ask = 'Wat hoort bij elkaar?';
    groups = pick(Object.keys(KINDS), bins).map(k => { const it = KINDS[k][1](); return { key: k, say: KINDS[k][0], tag: it[0], items: it.slice(0, per) }; });
  } else {
    ask = 'Groot bij groot, klein bij klein!';
    const two = pick(Object.keys(ANIMALS), per);
    groups = [['groot', 1], ['klein', .52]].map(([k, z]) => ({ key: k, say: k, tag: `<span style="scale:${z * .95}">${animal('beer')}</span>`, items: two.map(a => animal(a)), z }));
  }
  g.ask(ask);
  g.stage.classList.add('sorting');
  g.stage.style.setProperty('--bins', groups.length); g.stage.style.setProperty('--items', groups.length * per);
  const targets = shuffle(groups).map(k => { const b = button('target crate', crate(k.tag), 'Bak voor ' + k.say); b.dataset.key = k.key; b.dataset.many = 1; return b; });
  const pieces = shuffle(groups.flatMap(k => k.items.map(a => { const b = button('piece', a, 'Om op te ruimen: ' + k.say); b.dataset.key = k.key; if (k.z) b.style.setProperty('--z', k.z); return b; })));
  g.stage.append(row('row', targets), row('tray', pieces));
  dragGame(g, pieces, targets, (k, p, t) => {
    t.firstChild.insertAdjacentHTML('beforeend', `<span style="--z:${p.style.getPropertyValue('--z') || 1}">${p.innerHTML}</span>`);
    sound.say(groups.find(x => x.key === k).say);
  });
}

/* ---------- van punt naar punt ---------- */
const DOTS = [
  ['Een vlieger!', '#ef4444', [[50, 8], [82, 40], [50, 92], [18, 40]], '<path d="M50 8v84M18 40h64" stroke="#fff" stroke-width="2"/>'],
  ['Een boot!', '#2f7df6', [[8, 62], [92, 62], [76, 88], [24, 88]], '<path d="M50 8v50H20zM54 16v42h24z" fill="#fff"/><path d="M50 6h3v56h-3z" fill="#8a5230"/>'],
  ['Een huis!', '#ffcb1f', [[20, 92], [20, 45], [50, 12], [80, 45], [80, 92]], '<path d="M42 64h18v28H42z" fill="#8a5230"/><path d="M28 52h13v13H28zM62 52h12v13H62z" fill="#fff"/>'],
  ['Een ijsje!', '#e0a35c', [[24, 44], [76, 44], [50, 94]], '<circle cx="50" cy="30" r="25" fill="#ff8fc0"/>'],
  ['Een kroon!', '#ffcb1f', [[14, 86], [8, 28], [31, 54], [50, 14], [69, 54], [92, 28], [86, 86]], '<g fill="#ef4444"><circle cx="50" cy="70" r="6"/><circle cx="28" cy="72" r="4"/><circle cx="72" cy="72" r="4"/></g>'],
  ['Een vis!', '#ff8a1f', [[8, 50], [34, 24], [66, 42], [92, 20], [92, 80], [66, 58], [34, 76]], eye(26, 45, 5)],
  ['Een kat!', '#ffa63f', [[20, 70], [14, 12], [38, 30], [62, 30], [86, 12], [80, 70], [64, 90], [36, 90]], eyes(52, 14, 5) + '<path d="M45 66h10l-5 6z" fill="#e8566b"/>'],
  ['Een auto!', '#35b45a', [[6, 72], [6, 50], [26, 45], [38, 22], [66, 22], [80, 45], [94, 52], [94, 72]], `<path d="M34 44l8-15h9v15zM55 44V29h8l9 15z" fill="#d9f2ff"/><g fill="${INK}"><circle cx="26" cy="74" r="11"/><circle cx="74" cy="74" r="11"/></g>`],
  ['Een hart!', '#ff4f6d', [[50, 92], [18, 62], [8, 36], [22, 14], [42, 16], [50, 32], [58, 16], [78, 14], [92, 36], [82, 62]], eyes(46, 14, 5) + smile(50, 58)],
  ['Een raket!', '#9aa7c7', [[50, 5], [68, 30], [68, 58], [88, 86], [62, 76], [38, 76], [12, 86], [32, 58], [32, 30]], '<circle cx="50" cy="40" r="10" fill="#2f7df6"/><path d="M40 78h20l-10 18z" fill="#ffcb1f"/>'],
  ['Een ster!', '#ffcb1f', [[50, 5], [62, 36], [95, 38], [69, 58], [79, 90], [50, 72], [21, 90], [31, 58], [5, 38], [38, 36]], eyes(48, 9, 4) + smile(50, 56, 5, 4)],
  ['Een boom!', '#35b45a', [[50, 5], [73, 32], [62, 32], [86, 64], [60, 64], [60, 93], [40, 93], [40, 64], [14, 64], [38, 32], [27, 32]], '<circle cx="50" cy="28" r="4" fill="#ef4444"/><circle cx="38" cy="52" r="4" fill="#ffcb1f"/><circle cx="62" cy="50" r="4" fill="#ff6fae"/>'],
  ['Een kasteel!', '#b39be8', [[8, 92], [8, 14], [19, 14], [19, 27], [30, 27], [30, 14], [41, 14], [41, 44], [59, 44], [59, 14], [70, 14], [70, 27], [81, 27], [81, 14], [92, 14], [92, 92]], '<path d="M40 92V74a10 10 0 0 1 20 0v18z" fill="#6b35b8"/>'],
  ['Een dinosaurus!', '#46c168', [[5, 46], [12, 26], [27, 22], [35, 36], [48, 25], [63, 26], [77, 42], [95, 82], [73, 70], [73, 93], [61, 93], [59, 74], [47, 74], [45, 93], [33, 93], [31, 56], [18, 52]], eye(18, 34, 3.5)],
];
function dotRound(g, n) {
  const list = DOTS.filter(d => g.level === 1 ? d[2].length <= 5 : g.level === 2 ? d[2].length >= 5 && d[2].length <= 10 : d[2].length >= 9);
  const [name, color, pts, extra] = list[(n + g.seed) % list.length];
  g.ask(`Ga van punt naar punt! Begin bij 1.`);
  g.stage.classList.add('dotting');
  const box = div('dotbox', '<svg viewBox="0 0 100 100" aria-hidden="true"></svg>'), view = box.firstChild;
  let at = 0, down = null;
  const dots = pts.map((p, i) => {
    const b = button('dot', String(i + 1), 'Punt ' + (i + 1));
    b.style.left = p[0] + '%'; b.style.top = p[1] + '%';
    b.addEventListener('click', e => { if (!e.detail) hit(i, true); });
    box.append(b); return b;
  });
  box.style.setProperty('--dot', pts.length > 11 ? 8.5 : 11);
  const paint = (x, y) => {
    const on = pts.slice(0, at), end = at === pts.length;
    view.innerHTML = `<path d="${on.length ? 'M' + on.map(p => p.join(' ')).join('L') : ''}${end ? 'Z' : x !== undefined && at ? `L${x} ${y}` : ''}" fill="${end ? color : 'none'}" stroke="${end ? INK : '#fff'}" stroke-width="${end ? 2.4 : 3}" stroke-linejoin="round" stroke-linecap="round"/>${end ? extra : ''}`;
    dots.forEach((d, i) => { d.classList.toggle('on', i < at); d.classList.toggle('now', i === at); });
  };
  const hit = (i, tap) => {
    if (i === at) {
      at++; sound.note(262 * 2 ** (Math.min(at, 14) / 12)); sound.say(String(at));
      if (at === pts.length) { box.classList.add('done'); paint(); sound.good(); g.later(() => sound.say(name), 350); g.win(true); } else paint();
    } else if (tap && i > at) { sound.oops(); shake(dots[i]); }
  };
  const move = (e, tap) => {
    if (at === pts.length) return;
    const r = box.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 100, y = (e.clientY - r.top) / r.height * 100;
    if (tap) { let best = 0; pts.forEach((p, i) => { if (Math.hypot(p[0] - x, p[1] - y) < Math.hypot(pts[best][0] - x, pts[best][1] - y)) best = i; }); if (Math.hypot(pts[best][0] - x, pts[best][1] - y) < 9) hit(best, true); }
    else if (Math.hypot(pts[at][0] - x, pts[at][1] - y) < 6) hit(at);
    if (at < pts.length) paint(x, y);
  };
  box.addEventListener('pointerdown', e => { if (down !== null) return; down = e.pointerId; box.setPointerCapture(down); move(e, true); });
  box.addEventListener('pointermove', e => { if (e.pointerId === down) (e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]).forEach(q => move(q)); });
  for (const t of ['pointerup', 'pointercancel']) box.addEventListener(t, e => { if (e.pointerId === down) { down = null; if (at < pts.length) paint(); } });
  paint();
  g.stage.append(box);
}

/* ---------- doolhof ---------- */
function mazeRound(g, n) {
  const k = [3, 5, 7][g.level - 1] + Math.floor((n + 1) / 2), N = k * k;
  g.ask('Breng Moppie naar huis!');
  g.stage.classList.add('mazing');
  const open = [...Array(N)].map(() => new Set()), seen = new Set([0]), stack = [0];
  const near = c => [c % k ? c - 1 : -1, c % k < k - 1 ? c + 1 : -1, c - k, c + k].filter(x => x >= 0 && x < N);
  while (stack.length) {
    const c = stack[stack.length - 1], next = near(c).filter(x => !seen.has(x));
    if (!next.length) { stack.pop(); continue; }
    const x = next[rnd(next.length)]; open[c].add(x); open[x].add(c); seen.add(x); stack.push(x);
  }
  const mid = c => [c % k * 10 + 5, Math.floor(c / k) * 10 + 5];
  // De gangen zijn brede lijnen op een heg.
  const halls = open.flatMap((s, c) => [...s].filter(x => x > c).map(x => `M${mid(c).join(' ')}L${mid(x).join(' ')}`)).join('');
  const box = div('maze', `<svg viewBox="0 0 ${k * 10} ${k * 10}" aria-hidden="true"><rect x="-1" y="-1" width="${k * 10 + 2}" height="${k * 10 + 2}" rx="3" fill="#2f9a4c"/><path d="${halls}" stroke="#ffe9bd" stroke-width="7.4" stroke-linecap="round" stroke-linejoin="round"/><path class="trail" fill="none" stroke="#ff7a5c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray=".1 3.4"/></svg><div class="goal">${HOUSE}</div><div class="walker">${moppie({ wear: kid.wear })}</div>`);
  box.style.setProperty('--k', k); box.tabIndex = 0; box.setAttribute('aria-label', 'Doolhof. Sleep Moppie of gebruik de pijltjes.');
  const walker = box.querySelector('.walker'), trail = box.querySelector('.trail');
  let path = [0], down = null;
  const here = () => path[path.length - 1];
  const step = c => {
    if (g.done) return;
    if (path[path.length - 2] === c) path.pop(); else path.push(c);
    walker.style.left = (c % k + .5) / k * 100 + '%'; walker.style.top = (Math.floor(c / k) + .5) / k * 100 + '%';
    trail.setAttribute('d', 'M' + path.map(p => mid(p).join(' ')).join('L'));
    if (c === N - 1) { sound.say('Moppie is thuis!'); sound.good(); g.win(true); }
  };
  const route = to => { // kortste weg, maar alleen een klein stukje vooruit
    const from = new Map([[here(), null]]); let edge = [here()];
    for (let d = 0; d < 3; d++) {
      const next = [];
      for (const c of edge) for (const x of open[c]) if (!from.has(x)) { from.set(x, c); next.push(x); }
      if (from.has(to)) { const way = []; for (let c = to; c !== here(); c = from.get(c)) way.unshift(c); return way; }
      edge = next;
    }
    return [];
  };
  const move = e => {
    const r = box.getBoundingClientRect(), x = Math.floor((e.clientX - r.left) / r.width * k), y = Math.floor((e.clientY - r.top) / r.height * k);
    if (x < 0 || y < 0 || x >= k || y >= k || y * k + x === here()) return;
    const way = route(y * k + x); if (way.length) { sound.tap(); way.forEach(step); }
  };
  box.addEventListener('pointerdown', e => { if (down !== null) return; down = e.pointerId; box.setPointerCapture(down); move(e); });
  box.addEventListener('pointermove', e => { if (e.pointerId === down) (e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]).forEach(move); });
  for (const t of ['pointerup', 'pointercancel']) box.addEventListener(t, e => { if (e.pointerId === down) down = null; });
  box.addEventListener('keydown', e => { const c = here() + ({ ArrowLeft: -1, ArrowRight: 1, ArrowUp: -k, ArrowDown: k }[e.key] || 0); if (c !== here() && open[here()].has(c)) { e.preventDefault(); step(c); } });
  g.stage.append(box);
}

/* ---------- taart bakken (om de beurt als er meer kinderen zijn) ---------- */
const BAKE = [
  ['het ei', svg('<path d="M50 8c22 0 34 28 34 48S70 92 50 92 16 76 16 56 28 8 50 8z" fill="#ffe3c4"/><ellipse cx="38" cy="38" rx="7" ry="12" fill="#fff" opacity=".7" transform="rotate(20 38 38)"/>')],
  ['de melk', svg('<path d="M34 6h32v16l12 18v50q0 6-6 6H28q-6 0-6-6V40l12-18z" fill="#fff"/><path d="M22 50h56v24H22z" fill="#2f7df6"/><path d="M34 6h32v9H34z" fill="#2f7df6"/>')],
  ['het meel', svg('<path d="M22 22h56l6 66q0 6-6 6H22q-6 0-6-6z" fill="#fff3dc"/><path d="M20 10h60l-4 14H24z" fill="#e6c199"/><circle cx="50" cy="58" r="17" fill="#e0a35c"/><path d="M50 70V48M42 54l8 6 8-6M42 46l8 6 8-6" stroke="#fff" stroke-width="3" fill="none"/>')],
  ['de suiker', svg('<path d="M20 40h60v44q0 10-10 10H30q-10 0-10-10z" fill="#ff9fbf"/><path d="M20 42q8-24 30-26 22 2 30 26z" fill="#fff"/><rect x="16" y="38" width="68" height="10" rx="5" fill="#ff6fae"/>')],
];
const BOWL = c => `<path d="M10 66h200q0 88-62 96H72Q10 154 10 66z" fill="#2f7df6"/><path d="M10 66h200q0 14-2 24H12q-2-10-2-24z" fill="#fff" opacity=".35"/><ellipse cx="110" cy="66" rx="102" ry="24" fill="#1c5fc4"/>${c ? `<ellipse cx="110" cy="69" rx="90" ry="17" fill="${c}"/>` : ''}`;
const TIN = svg('<ellipse cx="50" cy="42" rx="42" ry="12" fill="#ffe3b3"/><path d="M8 42q42 24 84 0l-8 36q-34 14-68 0z" fill="#9aa7c7"/>');
const CAKE = wide('<path fill="#bfe6ff" d="M0 0h1200v800H0z"/><path fill="#ff9fbf" d="M0 620h1200v180H0z"/><path fill="#fff" d="M0 620h1200v26q-50 34-100 0t-100 0-100 0-100 0-100 0-100 0-100 0-100 0-100 0-100 0-100 0-100 0z"/><ellipse cx="600" cy="690" rx="330" ry="44" fill="#e6f3ff"/><path fill="#ffe3b3" d="M340 440h520v220q-260 60-520 0z"/><path fill="#c98a4a" d="M340 540q260 60 520 0v24q-260 60-520 0z"/><path fill="#ff8fc0" d="M340 440q0-60 260-60t260 60v50q-30 50-60 0-36 60-70 0-34 60-66 0-32 56-64 0-32 60-66 0-34 56-66 0-34 58-68 0-30 50-60 0z"/><ellipse cx="600" cy="436" rx="250" ry="46" fill="#ffb3d4"/>');
const TOPPINGS = [
  ['kaars', svg('<rect x="42" y="36" width="16" height="60" rx="5" fill="#2f7df6"/><path d="M42 50l16-8v10l-16 8zM42 70l16-8v10l-16 8z" fill="#fff"/><path d="M50 4q16 18 0 32-16-14 0-32z" fill="#ffcb1f"/><path d="M50 16q7 9 0 18-7-9 0-18z" fill="#ff8a1f"/>')],
  ['aardbei', svg('<path d="M50 94C24 80 10 54 16 36q34-16 68 0c6 18-8 44-34 58z" fill="#ef4444"/><path d="M20 34q14-16 24-10l6-14 6 14q10-6 24 10-16 10-30 2-14 8-30-2z" fill="#35b45a"/><g fill="#ffe07a"><circle cx="36" cy="50" r="3"/><circle cx="60" cy="48" r="3"/><circle cx="48" cy="64" r="3"/><circle cx="64" cy="64" r="3"/><circle cx="50" cy="80" r="3"/></g>')],
  ['kers', svg('<path d="M36 60Q42 26 66 10M66 62Q72 30 66 10" stroke="#2f9a4c" stroke-width="5" fill="none"/><path d="M66 10q18-8 26 8-16 8-26-8z" fill="#35b45a"/><circle cx="32" cy="72" r="19" fill="#c81e3c"/><circle cx="68" cy="74" r="19" fill="#ef4444"/><circle cx="26" cy="66" r="5" fill="#fff" opacity=".6"/><circle cx="62" cy="68" r="5" fill="#fff" opacity=".6"/>')],
  ['hart', shape('hart', '#ff4f6d')], ['ster', shape('ster', COLORS.geel)], ['snoep', svg('<path d="M30 40 6 26v48l24-14zM70 40l24-14v48L70 60z" fill="#17a2a2"/><circle cx="50" cy="50" r="25" fill="#ffcb1f"/><path d="M36 30q20 12 20 44M54 26q16 14 14 42" stroke="#fff" stroke-width="6" fill="none"/>')],
];
const BAKING = [
  (g, who) => {
    g.ask(`${who}Doe alles in de kom!`);
    const bowl = button('target bowl', '', 'De kom'); bowl.dataset.any = 1;
    let inside = 0; const draw = () => { bowl.innerHTML = svg(BOWL(inside ? ['', '#ffd36b', '#ffe07a', '#ffeaa8', '#fff0c4'][inside] : ''), '0 30 220 140'); }; draw();
    const pieces = shuffle(BAKE).map(([k, a]) => { const b = button('piece', a, capital(k)); b.dataset.key = k; return b; });
    g.stage.append(bowl, row('row snacks', pieces));
    dragGame(g, pieces, [bowl], k => { inside++; draw(); sound.pop(); sound.say(capital(k) + '!'); });
  },
  (g, who) => {
    g.ask(`${who}Roer maar rond, rond, rond!`);
    const box = div('bowl stir', `${svg(BOWL('#ffe07a') + '<path class="swirl" d="M40 68q30-12 70-10t60 12-50 10-60-6 40-10" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>', '0 30 220 140')}<div class="spoon">${svg('<rect x="44" y="0" width="12" height="70" rx="6" fill="#b26a3a"/><ellipse cx="50" cy="80" rx="17" ry="20" fill="#d99a5e"/>')}</div>`);
    const bar = div('meter', '<i></i>'), spoon = box.lastChild;
    let down = null, last = null, sum = 0;
    const move = e => {
      const r = box.getBoundingClientRect(), x = Math.max(.2, Math.min(.8, (e.clientX - r.left) / r.width)), y = Math.max(.1, Math.min(.42, (e.clientY - r.top) / r.height));
      spoon.style.left = x * 100 + '%'; spoon.style.top = y * 100 + '%';
      if (last) { const d = Math.hypot(e.clientX - last[0], e.clientY - last[1]) / r.width; if (Math.floor((sum + d) * 2) > Math.floor(sum * 2)) sound.scrub(); sum += d; }
      last = [e.clientX, e.clientY];
      bar.firstChild.style.width = Math.min(100, sum / 9 * 100) + '%';
      if (sum >= 9 && !g.done) { sound.good(); g.win(); }
    };
    g.stage.addEventListener('pointerdown', e => { if (down !== null) return; down = e.pointerId; last = null; g.stage.setPointerCapture(down); move(e); });
    g.stage.addEventListener('pointermove', e => { if (e.pointerId === down) move(e); });
    for (const t of ['pointerup', 'pointercancel']) g.stage.addEventListener(t, e => { if (e.pointerId === down) down = null; });
    g.stage.append(box, bar);
  },
  (g, who) => {
    g.ask(`${who}Zet de taart in de oven!`);
    const oven = button('target oven', '', 'De oven'); oven.dataset.any = 1;
    const draw = s => { oven.innerHTML = svg(`<rect x="4" y="4" width="152" height="152" rx="16" fill="#e6ebf5"/><path d="M4 20q0-16 16-16h120q16 0 16 16v18H4z" fill="#9aa7c7"/><g fill="${s ? '#ef4444' : '#fff'}"><circle cx="30" cy="21" r="8"/><circle cx="56" cy="21" r="8"/></g><rect x="20" y="52" width="120" height="86" rx="12" fill="${s ? '#ff8a1f' : INK}"/>${s ? `<svg x="42" y="${s === 2 ? 58 : 66}" width="76" height="76" viewBox="0 0 100 100">${s === 2 ? '<path d="M10 44Q14 14 50 14t40 30z" fill="#e0a35c"/>' : ''}${TIN.replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg>` : ''}`, '0 0 160 160'); };
    draw(0);
    const tin = button('piece', TIN, 'De taartvorm'); tin.dataset.key = 'taart';
    g.stage.append(oven, row('row snacks', [tin]));
    dragGame({ win() {
      draw(1); g.ask('Wachten... de taart wordt warm.'); oven.classList.add('hot');
      g.later(() => { draw(2); oven.classList.remove('hot'); sound.win(); sound.say('Ping! De taart is klaar!'); g.win(true); }, 3200);
    } }, [tin], [oven]);
  },
  (g, who) => {
    const ready = button('tool next done', icon('check'), 'Klaar');
    ready.addEventListener('click', () => { if (g.done) return; ready.disabled = true; sound.say('Mmm, wat een mooie taart!'); g.win(true); });
    stickRound(g, `${who}Versier de taart!`, { taart: CAKE }, TOPPINGS, {}, [ready]);
  },
];
function cakeRound(g, n) {
  const all = settings.kids, who = all.length > 1 ? all[(all.indexOf(kid) + n) % all.length].name : '';
  g.stage.classList.add('baking');
  BAKING[n](g, who ? who + ': ' : '');
}

/* ---------- memory met z'n tweeën ---------- */
function duoRound(g) {
  const others = settings.kids.filter(k => k !== kid), bot = { name: 'Moppie', bot: true };
  const start = other => {
    g.stage.replaceChildren(); g.stage.className = 'stage memory duo';
    g.friend = other.bot ? null : other;
    const players = [kid, other], score = [0, 0], pairs = [4, 6, 6][g.level - 1], ids = pick(Object.keys(ANIMALS), pairs);
    let turn = 0, open = [], busy = false;
    const name = i => players[i].name || (i ? 'Speler 2' : 'Jij');
    const tags = players.map((p, i) => { const d = div('player', `<div>${p.bot ? moppie({ wear: kid.wear }) : animal(p.face)}</div><span></span><b>0</b>`); d.children[1].textContent = name(i); return d; });
    const seen = new Map();
    const say = () => {
      tags.forEach((t, i) => { t.classList.toggle('now', i === turn); t.lastChild.textContent = score[i]; });
      g.ask(turn === 0 && !kid.name ? 'Jij bent aan de beurt!' : `${name(turn)} is aan de beurt!`);
      if (players[turn].bot) { busy = true; g.later(botPlay, 1300); }
    };
    const flip = c => {
      if (c.classList.contains('open') || open.length > 1) return;
      c.classList.add('open'); c.ariaLabel = ANIMALS[c.animal].name; open.push(c); seen.set(c, c.animal); sound.tap();
      if (open.length < 2) return;
      const [a, b] = open; busy = true;
      if (a.animal === b.animal) {
        score[turn]++; a.classList.add('found'); b.classList.add('found'); open = []; sound.good(); sound.say(ANIMALS[a.animal].sound);
        if (score[0] + score[1] === pairs) {
          tags.forEach((t, i) => { t.lastChild.textContent = score[i]; });
          const text = score[0] === score[1] ? 'Gelijkspel! Knap hoor!' : `${name(score[0] > score[1] ? 0 : 1)} heeft de meeste! Goed gespeeld!`;
          g.later(() => { $('#ask').textContent = text; sound.say(text); }, 900); g.later(() => g.win(true), 1500);
        } else g.later(() => { busy = false; say(); }, 1300);
      } else g.later(() => { for (const c of [a, b]) { c.classList.remove('open'); c.ariaLabel = 'Dichte kaart'; } open = []; turn = 1 - turn; busy = false; say(); }, 1400);
    };
    const botPlay = () => { // Moppie onthoudt soms iets, zodat je ook kunt winnen
      const shut = cards.filter(c => !c.classList.contains('open')), a = shut[rnd(shut.length)];
      flip(a);
      g.later(() => { const rest = shut.filter(c => c !== a), known = rest.find(c => c.animal === a.animal && seen.has(c)); flip(known && Math.random() < .5 ? known : rest[rnd(rest.length)]); }, 1000);
    };
    const cards = shuffle([...ids, ...ids]).map(id => {
      const c = button('card', `<span class="back">${shape('hart', '#ff7a5c')}</span><span class="front">${animal(id)}</span>`, 'Dichte kaart');
      c.animal = id; c.addEventListener('click', () => { if (!busy) flip(c); });
      return c;
    });
    g.stage.style.setProperty('--a', 4); g.stage.style.setProperty('--b', pairs / 2);
    const area = div('area'); area.append(row('cards', cards));
    g.stage.append(row('players', tags), area);
    say();
  };
  if (!others.length) return start(bot);
  g.stage.classList.add('versus');
  g.ask('Met wie speel je?');
  g.stage.append(row('row', [...others, bot].map(o => {
    const b = button('kid', (o.bot ? moppie({ wear: kid.wear }) : animal(o.face)) + '<b></b>', o.name || 'Speler');
    b.lastChild.textContent = o.name || 'Speler';
    b.addEventListener('click', () => { sound.good(); start(o); });
    return b;
  })));
}

GAMES.push(
  { id: 'bouwen', name: 'Bouwen', bg: '#a9c8ff', art: () => svg(BUILD[0][1].map(p => block(p).replace('<svg', `<svg x="${p[2]}" y="${p[3]}" width="${p[4]}" height="${p[5]}"`)).join('')), round: buildRound },
  { id: 'verstopt', name: 'Kiekeboe', bg: '#c9ec9b', art: () => svg(`<svg x="14" y="0" width="72" height="72" viewBox="0 0 100 100">${ANIMALS.konijn.art}</svg><svg y="26" width="100" height="74" viewBox="0 26 100 74">${HIDES[0].replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg>`), round: hideRound },
  { id: 'sorteren', name: 'Opruimen', bg: '#ffd9a0', art: () => svg(`<svg x="8" y="4" width="44" height="44" viewBox="0 0 100 100">${shape('ster', '#ef4444')}</svg><svg x="46" y="6" width="44" height="44" viewBox="0 0 100 100">${shape('cirkel', '#2f7df6')}</svg><path d="M4 40h92l-8 50q-1 6-7 6H19q-6 0-7-6z" fill="#d99a5e"/><path d="M2 36h96v13H2z" fill="#b87333"/>`), round: sortRound },
  { id: 'punten', name: 'Puntjes', bg: '#8bd7d2', art: () => svg(`<path d="M${DOTS[10][2].map(p => p.join(' ')).join('L')}Z" fill="#ffcb1f" stroke="#fff" stroke-width="4" stroke-linejoin="round"/><g fill="${INK}">${DOTS[10][2].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="6"/>`).join('')}</g>`), round: dotRound },
  { id: 'doolhof', name: 'Doolhof', bg: '#ffe08a', art: () => svg(`<rect x="4" y="4" width="92" height="92" rx="12" fill="#2f9a4c"/><path d="M20 20h30v28H20v32h60V50" stroke="#ffe9bd" stroke-width="15" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="20" cy="20" r="10" fill="#ff7a5c"/><svg x="62" y="18" width="36" height="36" viewBox="0 0 100 100">${HOUSE}</svg>`), round: mazeRound },
  { id: 'taart', name: 'Taart bakken', bg: '#ffc4d6', rounds: 4, art: () => PIE, round: cakeRound },
  { id: 'samen', name: 'Samen memory', bg: '#ffb58a', rounds: 1, art: () => svg(`<svg x="0" y="14" width="56" height="56" viewBox="0 0 100 100">${ANIMALS.kat.art}</svg><svg x="44" y="34" width="56" height="56" viewBox="0 0 100 100">${ANIMALS.hond.art}</svg>`), round: duoRound },
  { id: 'verhaal', name: 'Verhaaltjes', bg: '#b9b4f2', free: true, art: () => svg(`<path d="M50 24Q30 10 6 16v66q24-6 44 8 20-14 44-8V16Q70 10 50 24z" fill="#fff"/><path d="M50 24v66" stroke="#9a93e0" stroke-width="4"/><path transform="translate(12 30) scale(.3)" d="${SHAPES.hart.d}" fill="#ff4f6d"/><path d="M60 38l24-5M60 52l24-5M60 66l24-5" stroke="#9a93e0" stroke-width="5" stroke-linecap="round"/>`), round: storyRound },
);

// Voor welk niveau een spel bedoeld is (voor de knop "Kies passend bij het niveau"). Niet genoemd = alle niveaus.
const FITS = { letters: [2, 3], trein: [2, 3], punten: [2, 3], doolhof: [2, 3], samen: [2, 3], kleuren: [1, 2], ballonnen: [1, 2], verstopt: [1, 2], vormen: [1, 2], dieren: [1, 2] };
