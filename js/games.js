// De spelletjes. Elk spel heeft round(g, n): bouw ronde n (0-4) in g.stage en roep g.win() aan als hij af is.
const rnd = n => Math.floor(Math.random() * n);
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (list, n) => shuffle(list).slice(0, n);
const capital = s => s[0].toUpperCase() + s.slice(1);
const button = (cls, html, label) => {
  const b = document.createElement('button');
  b.type = 'button'; b.className = cls; b.innerHTML = html; b.ariaLabel = label;
  return b;
};
const row = (cls, items) => { const d = document.createElement('div'); d.className = cls; d.append(...items); return d; };
const shake = el => { el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); };

// Slepen: elk stuk hoort bij het doel met dezelfde key.
// Tikken op een stuk en daarna op een doel werkt ook (en zo ook het toetsenbord).
function dragGame(g, pieces, targets, onPlace) {
  let chosen = null, left = pieces.length;
  const choose = p => { chosen?.classList.remove('chosen'); chosen = p; p?.classList.add('chosen'); };

  const drop = (p, t) => {
    if (t.dataset.full || t.dataset.key !== p.dataset.key) { sound.oops(); shake(p); return; }
    t.dataset.full = 1;
    t.classList.add('full');
    t.insertAdjacentHTML('beforeend', `<span class="placed">${p.innerHTML}</span>`);
    p.style.visibility = 'hidden';
    p.disabled = true;
    if (chosen === p) choose(null);
    sound.good();
    onPlace?.(p.dataset.key);
    if (!--left) g.win();
  };

  const centre = el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2, Math.max(r.width, r.height)]; };
  const nearest = p => {
    const [x, y, s] = centre(p);
    let best = null, min = Infinity;
    for (const t of targets) {
      if (t.dataset.full) continue;
      const [tx, ty, ts] = centre(t), d = Math.hypot(x - tx, y - ty);
      if (d < min && d < Math.max(s, ts) * .75) { min = d; best = t; }
    }
    return best;
  };

  for (const p of pieces) {
    let id = null, sx, sy, moved = false;
    p.addEventListener('pointerdown', e => {
      if (id !== null || p.disabled) return;
      id = e.pointerId; sx = e.clientX; sy = e.clientY; moved = false;
      p.setPointerCapture(id);
      p.classList.add('held');
      sound.tap();
    });
    p.addEventListener('pointermove', e => {
      if (e.pointerId !== id) return;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.hypot(dx, dy) > 8) moved = true;
      if (moved) p.style.translate = `${dx}px ${dy}px`;
    });
    const end = e => {
      if (e.pointerId !== id) return;
      id = null;
      const t = moved && e.type === 'pointerup' ? nearest(p) : null;
      p.classList.remove('held');
      p.style.translate = '';
      if (t) drop(p, t);
    };
    p.addEventListener('pointerup', end);
    p.addEventListener('pointercancel', end);
    p.addEventListener('click', () => {
      if (moved) { moved = false; return; }
      choose(chosen === p ? null : p);
    });
  }
  for (const t of targets) t.addEventListener('click', () => { if (chosen) drop(chosen, t); });
}

// Standaardopstelling: doelen boven, stukken onder.
function matchGame(g, items, onPlace) {
  g.stage.classList.add('match', 'n' + items.length);
  g.stage.style.setProperty('--n', items.length);
  const targets = shuffle(items).map(i => { const b = button('target', i.target, 'Plek voor ' + i.label); b.dataset.key = i.key; return b; });
  const pieces = shuffle(items).map(i => { const b = button('piece', i.piece, i.label); b.dataset.key = i.key; return b; });
  g.stage.append(row('row', targets), row('row', pieces));
  dragGame(g, pieces, targets, onPlace);
}
const amount = (g, n) => g.big ? (n < 2 ? 3 : 4) : (n < 2 ? 2 : 3);

const GAMES = [
  {
    id: 'vormen', name: 'Vormen', bg: '#ffd23f', art: () => shape('ster', '#ef4444'),
    round(g, n) {
      const cols = shuffle(Object.values(COLORS).filter(c => c !== COLORS.geel));
      g.ask('Waar past de vorm?');
      matchGame(g, pick(Object.keys(SHAPES), amount(g, n)).map((id, i) => ({
        key: id, label: SHAPES[id].name, piece: shape(id, cols[i]), target: `<span class="shadow">${shape(id, '#000')}</span>`,
      })), k => sound.say(capital(SHAPES[k].name) + '!'));
    },
  },
  {
    id: 'kleuren', name: 'Kleuren', bg: '#8ed8f8', art: () => car('#ef4444'),
    round(g, n) {
      g.ask("Zet de auto's in de garage!");
      matchGame(g, pick(Object.keys(COLORS), amount(g, n)).map(c => ({
        key: c, label: `de ${COLOR_ADJ[c]} auto`, piece: car(COLORS[c]), target: garage(COLORS[c]),
      })), k => sound.say(capital(k) + '!'));
      g.stage.classList.add('garages');
    },
  },
  {
    id: 'schaduw', name: 'Schaduw', bg: '#b9a2f5', art: () => animal('konijn'),
    round(g, n) {
      g.ask('Welke schaduw hoort erbij?');
      matchGame(g, pick(Object.keys(ANIMALS), amount(g, n)).map(a => ({
        key: a, label: ANIMALS[a].name, piece: animal(a), target: `<span class="shadow">${animal(a)}</span>`,
      })), k => sound.say(capital(ANIMALS[k].name) + '!'));
    },
  },
  {
    id: 'toren', name: 'Toren', bg: '#ff9fbf',
    art: () => svg([['#2f7df6', 6, 68, 88], ['#35b45a', 15, 48, 70], ['#ffcb1f', 24, 28, 52], ['#9350e0', 33, 8, 34]]
      .map(([c, x, y, w]) => `<rect x="${x}" y="${y}" width="${w}" height="21" rx="10.5" fill="${c}"/><rect x="${x + 8}" y="${y + 4}" width="${w * .5}" height="4" rx="2" fill="#fff" opacity=".5"/>`).join('')),
    round(g, n) {
      const k = amount(g, n) + (g.big ? 0 : 1), cols = shuffle(Object.values(COLORS));
      g.ask('Bouw de toren van groot naar klein!');
      g.stage.classList.add('tower');
      const sizes = [...Array(k)].map((_, i) => ({ key: i, w: 1 - i * .2, c: cols[i] }));
      const make = (cls, s, html, label) => { const b = button(cls, html, label); b.dataset.key = s.key; b.style.setProperty('--w', s.w); return b; };
      const targets = sizes.map(s => make('target', s, '', `Plek ${s.key + 1} van onderen`));
      const pieces = shuffle(sizes).map(s => make('piece', s, ring(s.c), `Ring, maat ${k - s.key}`));
      g.stage.append(row('pole', targets), row('tray', pieces));
      dragGame(g, pieces, targets);
    },
  },
  {
    id: 'puzzel', name: 'Puzzel', bg: '#7fdcc0',
    art: () => svg('<path d="M10 24q0-8 8-8h20q-6-14 8-14t8 14h20q8 0 8 8v18q16-6 16 8t-16 8v24q0 8-8 8H18q-8 0-8-8z" fill="#ff8a1f"/>' + eyes(48, 12, 5.5).replace(/cx="([\d.]+)"/g, (_, x) => `cx="${x - 4}"`) + smile(46, 60)),
    round(g, n) {
      const k = g.big && n > 1 ? 3 : 2, s = 400 / k;
      const pic = scene(n + g.seed, Object.keys(ANIMALS)[(n + g.seed) % 10]);
      g.ask('Maak de puzzel!');
      g.stage.classList.add('puzzle');
      g.stage.style.setProperty('--k', k);
      const cells = [...Array(k * k).keys()];
      const make = (cls, i, html, label) => { const b = button(cls, html, label); b.dataset.key = i; return b; };
      const targets = cells.map(i => make('target', i, '', 'Plek ' + (i + 1)));
      const pieces = shuffle(cells).map(i => make('piece', i, svg(pic, `${i % k * s} ${Math.floor(i / k) * s} ${s} ${s}`), 'Puzzelstuk ' + (i + 1)));
      const board = row('board', targets);
      board.insertAdjacentHTML('afterbegin', svg(pic, '0 0 400 400', 'guide'));
      g.stage.append(board, row('tray', pieces));
      dragGame(g, pieces, targets);
    },
  },
  {
    id: 'memory', name: 'Memory', bg: '#ffae6b',
    art: () => svg(`<rect x="6" y="14" width="50" height="68" rx="10" fill="#2f7df6" transform="rotate(-9 31 48)"/><rect x="42" y="18" width="52" height="70" rx="10" fill="#fff" transform="rotate(7 68 53)"/><g transform="translate(47 32) scale(.42)">${ANIMALS.kikker.art}</g>`),
    round(g, n) {
      const pairs = g.big ? [3, 4, 4, 6, 6][n] : [2, 2, 3, 3, 4][n];
      const [a, b] = { 2: [2, 2], 3: [3, 2], 4: [4, 2], 6: [4, 3] }[pairs];
      g.ask('Zoek twee dezelfde dieren!');
      g.stage.classList.add('memory');
      g.stage.style.setProperty('--a', a); g.stage.style.setProperty('--b', b);
      let open = [], found = 0;
      const ids = pick(Object.keys(ANIMALS), pairs);
      const cards = shuffle([...ids, ...ids]).map(id => {
        const c = button('card', `<span class="back">${shape('hart', '#ff7a5c')}</span><span class="front">${animal(id)}</span>`, 'Dichte kaart');
        c.addEventListener('click', () => {
          if (open.length === 2 || c.classList.contains('open')) return;
          c.classList.add('open'); c.ariaLabel = ANIMALS[id].name; open.push([c, id]); sound.tap();
          if (open.length < 2) return;
          const [[c1, i1], [c2, i2]] = open;
          if (i1 === i2) {
            open = []; sound.good(); sound.say(ANIMALS[id].sound);
            c1.classList.add('found'); c2.classList.add('found');
            if (++found === pairs) g.win();
          } else g.later(() => {
            for (const c of [c1, c2]) { c.classList.remove('open'); c.ariaLabel = 'Dichte kaart'; }
            open = [];
          }, 1100);
        });
        return c;
      });
      g.stage.append(row('cards', cards));
    },
  },
  {
    id: 'ballonnen', name: 'Ballonnen', bg: '#6cc6ff', art: () => balloon('#ef4444'),
    round(g, n) {
      // Klein: alle ballonnen mogen. Groot: alleen de gevraagde kleur.
      const want = g.big ? pick(Object.keys(COLORS), 1)[0] : null, goal = 4 + n;
      g.ask(want ? `Prik de ${COLOR_ADJ[want]} ballonnen!` : 'Prik alle ballonnen!');
      g.stage.classList.add('sky');
      const count = document.createElement('div');
      count.className = 'count';
      count.innerHTML = `<i style="--c:${want ? COLORS[want] : '#fff'}"></i>`.repeat(goal);
      g.stage.append(count);
      let hits = 0, lane = 0;
      const spawn = () => {
        if (hits >= goal) return;
        g.later(spawn, 850);
        if (g.stage.querySelectorAll('.balloon').length > 9) return;
        const c = want && Math.random() < .5 ? want : pick(Object.keys(COLORS), 1)[0];
        const b = button('balloon', balloon(COLORS[c]), `${COLOR_ADJ[c]} ballon`);
        lane = (lane + 1 + rnd(3)) % 5;
        b.style.setProperty('--x', lane / 4);
        b.style.setProperty('--t', 7 + rnd(4) + 's');
        b.addEventListener('animationend', e => { if (e.target === b) b.remove(); });
        const hit = () => {
          if (b.disabled || hits >= goal) return;
          if (want && c !== want) { sound.oops(); shake(b.firstChild); return; }
          b.disabled = true; sound.pop(); g.confetti(b, 8, COLORS[c]); b.remove();
          count.children[hits++].className = 'on';
          if (hits === goal) g.win(); else if (!want) sound.say(String(hits));
        };
        b.addEventListener('pointerdown', hit);
        b.addEventListener('click', hit);
        g.stage.append(b);
      };
      spawn();
    },
  },
  {
    id: 'tellen', name: 'Tellen', bg: '#a6e07a',
    art: () => svg(['1', '2', '3'].map((t, i) => `<rect x="${[4, 52, 28][i]}" y="${[52, 52, 6][i]}" width="44" height="44" rx="9" fill="${['#2f7df6', '#ef4444', '#ffcb1f'][i]}"/><text x="${[26, 74, 50][i]}" y="${[86, 86, 40][i]}" text-anchor="middle" font-family="Baloo,sans-serif" font-weight="800" font-size="36" fill="${i === 2 ? INK : '#fff'}">${t}</text>`).join('')),
    round(g, n) {
      const max = g.big ? 10 : 5, t = pick(Object.values(THINGS), 1)[0];
      const num = g.big ? 2 + rnd(3) + n + rnd(2) : 1 + rnd(Math.min(5, n + 3));
      const near = [...Array(max).keys()].map(i => i + 1).filter(i => i !== num).sort((a, b) => Math.abs(a - num) - Math.abs(b - num)).slice(0, 4);
      g.ask(`Hoeveel ${t[1]} zie je?`);
      g.stage.classList.add('counting');
      g.stage.style.setProperty('--cols', num <= 3 ? num : num === 4 ? 2 : num <= 6 ? 3 : num <= 8 ? 4 : 5);
      g.stage.style.setProperty('--rows', num <= 3 ? 1 : 2);
      let told = 0;
      const things = [...Array(num)].map((_, i) => {
        const b = button('thing', t[2], capital(t[0]));
        b.addEventListener('click', () => {
          if (b.dataset.nr) return;
          b.dataset.nr = ++told; sound.tap(); sound.say(String(told));
        });
        return b;
      });
      const nums = shuffle([num, ...pick(near, g.big ? 3 : 2)]).map((v, i) => {
        const b = button('num', String(v), String(v));
        b.style.setProperty('--c', ['#2f7df6', '#ef4444', '#9350e0', '#e2670b'][i]);
        b.addEventListener('click', () => {
          if (v !== num) { sound.oops(); shake(b); sound.say(`Dat is ${v}. Tel nog eens!`); return; }
          b.classList.add('right'); sound.good(); sound.say(`${v} ${num === 1 ? t[0] : t[1]}!`); g.win(true);
        });
        return b;
      });
      g.stage.append(row('things', things), row('nums', nums));
    },
  },
  {
    id: 'dieren', name: 'Dieren', bg: '#ffc9a3', art: () => animal('koe'),
    round(g, n) {
      const ids = pick(Object.keys(ANIMALS), g.big ? 4 : amount(g, n)), want = ids[rnd(ids.length)];
      g.ask(`Waar is ${ANIMALS[want].name}?`);
      g.stage.classList.add('find', 'n' + ids.length);
      g.stage.style.setProperty('--n', ids.length);
      g.stage.append(row('row', ids.map(id => {
        const b = button('animal', animal(id), ANIMALS[id].name);
        b.addEventListener('click', () => {
          if (id !== want) { sound.oops(); shake(b); sound.say(`Dat is ${ANIMALS[id].name}.`); return; }
          b.classList.add('right'); sound.good(); sound.say(ANIMALS[id].sound); g.win(true);
        });
        return b;
      })));
    },
  },
  {
    id: 'tekenen', name: 'Tekenen', bg: '#f7a8e0', free: true,
    art: () => svg('<path d="M8 84C26 60 40 98 58 78" fill="none" stroke="#2f7df6" stroke-width="10" stroke-linecap="round"/><g transform="rotate(38 60 40)"><path d="M48 2h24v56l-12 20-12-20z" fill="#ffcb1f"/><path d="M60 2h12v56H60z" fill="#ff9d1f"/><path d="M48 58h24L60 78z" fill="#ffe2bd"/><path d="m56 71 8 0-4 7z" fill="#2b2a4c"/><path d="M48 2h24v10H48z" fill="#ff6fae"/></g>'),
    round(g) {
      g.ask('Teken maar wat moois!');
      g.stage.classList.add('drawing');
      const canvas = document.createElement('canvas'), ctx = canvas.getContext('2d');
      canvas.setAttribute('aria-label', 'Tekenvel'); canvas.setAttribute('role', 'img');
      let color = COLORS.blauw, lines = [];
      const live = new Map();
      const stroke = (l, from) => {
        const w = canvas.width, h = canvas.height, p = l.p;
        ctx.strokeStyle = l.c; ctx.lineWidth = Math.min(w, h) * .035; ctx.lineCap = ctx.lineJoin = 'round';
        ctx.beginPath(); ctx.moveTo(p[from][0] * w, p[from][1] * h);
        for (let i = from; i < p.length; i++) ctx.lineTo(p[i][0] * w, p[i][1] * h);
        ctx.stroke();
      };
      const redraw = () => { ctx.clearRect(0, 0, canvas.width, canvas.height); lines.forEach(l => stroke(l, 0)); };
      const at = e => { const r = canvas.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
      canvas.addEventListener('pointerdown', e => {
        canvas.setPointerCapture(e.pointerId);
        const l = { c: color, p: [at(e)] }; live.set(e.pointerId, l); lines.push(l); stroke(l, 0);
      });
      canvas.addEventListener('pointermove', e => { const l = live.get(e.pointerId); if (l) { l.p.push(at(e)); stroke(l, l.p.length - 2); } });
      for (const t of ['pointerup', 'pointercancel']) canvas.addEventListener(t, e => live.delete(e.pointerId));

      const pens = [...Object.entries(COLORS), ['zwart', INK]].map(([name, c]) => {
        const b = button('pen', '', capital(name));
        b.style.setProperty('--c', c);
        b.ariaPressed = c === color;
        b.addEventListener('click', () => { color = c; pens.forEach(p => { p.ariaPressed = p === b; }); sound.tap(); sound.say(name); });
        return b;
      });
      const undo = button('tool', icon('undo'), 'Laatste streep weg'), wipe = button('tool', icon('trash'), 'Nieuw vel');
      undo.addEventListener('click', () => { lines.pop(); redraw(); sound.tap(); });
      wipe.addEventListener('click', () => { lines = []; redraw(); sound.pop(); });
      g.stage.append(canvas, row('pens', [...pens, undo, wipe]));
      const ro = new ResizeObserver(() => {
        const d = Math.min(devicePixelRatio || 1, 2);
        canvas.width = canvas.clientWidth * d; canvas.height = canvas.clientHeight * d; redraw();
      });
      ro.observe(canvas);
      g.onLeave = () => ro.disconnect();
    },
  },
];
