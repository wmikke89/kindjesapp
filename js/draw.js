// Tekenen, de galerij per kind en van je eigen tekening een puzzel maken.
// Een regel is een streep { c, w, m, p } of een stempel { s, w, m, p }; m = gespiegeld, p = punten van 0 tot 1.
const STAMPS = { hart: shape('hart', '#ff4f6d'), ster: shape('ster', COLORS.geel), bloem: THINGS.bloem[2], kat: animal('kat'), vis: THINGS.vis[2] };
const stampImg = {};
const stampsReady = Promise.all(Object.entries(STAMPS).map(([k, a]) => new Promise(ok => {
  const i = stampImg[k] = new Image();
  i.onload = i.onerror = ok;
  i.src = 'data:image/svg+xml,' + encodeURIComponent(a.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300"'));
})));

function paintLine(ctx, w, h, l, from = 0) {
  const m = Math.min(w, h), p = l.p;
  for (const flip of l.m ? [0, 1] : [0]) {
    const X = q => (flip ? 1 - q[0] : q[0]) * w, Y = q => q[1] * h;
    if (l.s) { const z = m * .2 * l.w, i = stampImg[l.s]; if (i?.complete && i.naturalWidth) ctx.drawImage(i, X(p[0]) - z / 2, Y(p[0]) - z / 2, z, z); continue; }
    ctx.lineWidth = m * .035 * l.w; ctx.lineCap = ctx.lineJoin = 'round';
    if (l.c !== 'regenboog') {
      ctx.strokeStyle = l.c; ctx.beginPath(); ctx.moveTo(X(p[from]), Y(p[from]));
      for (let i = from; i < p.length; i++) ctx.lineTo(X(p[i]), Y(p[i]));
      ctx.stroke();
    } else for (let i = from; i < p.length; i++) {
      const a = p[Math.max(0, i - 1)];
      ctx.strokeStyle = `hsl(${i * 9 % 360} 90% 55%)`; ctx.beginPath(); ctx.moveTo(X(a), Y(a)); ctx.lineTo(X(p[i]), Y(p[i])); ctx.stroke();
    }
  }
}

// Elke tekening krijgt een eigen plek in de opslag, los van de instellingen.
const gallery = {
  max: 24,
  key: (k, id) => `moppie-t-${k.id}-${id}`,
  ids(k) {
    try { const pre = this.key(k, ''); return Object.keys(localStorage).filter(x => x.startsWith(pre)).map(x => x.slice(pre.length)).sort((a, b) => b - a); } catch { return []; }
  },
  read(k, id) {
    try {
      const d = JSON.parse(localStorage.getItem(this.key(k, id)));
      return { a: d.a, l: d.l.map(l => ({ ...l, p: l.p.reduce((r, v, i) => (i % 2 ? r[r.length - 1].push(v / 1000) : r.push([v / 1000]), r), []) })) };
    } catch { return null; }
  },
  write(k, id, a, lines) {
    const text = JSON.stringify({ a: +a.toFixed(3), l: lines.map(l => ({ ...l, p: l.p.flatMap(q => [Math.round(q[0] * 1000), Math.round(q[1] * 1000)]) })) });
    const old = this.ids(k).filter(x => x !== id);
    while (old.length >= this.max) this.remove(k, old.pop());
    for (;;) {
      try { localStorage.setItem(this.key(k, id), text); return; } catch { if (!old.length) return; this.remove(k, old.pop()); } // vol: oudste eruit
    }
  },
  remove(k, id) { try { localStorage.removeItem(this.key(k, id)); } catch { /* niets te wissen */ } },
  clear(k) { this.ids(k).forEach(id => this.remove(k, id)); },
  // Tekening als plaatje; met back() eronder als dat nodig is.
  image(d, w, h, back) {
    const c = document.createElement('canvas'), x = c.getContext('2d'); c.width = w; c.height = h;
    if (back) back(x); else { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); }
    const z = Math.min(w / d.a, h), t = document.createElement('canvas');
    t.width = z * d.a; t.height = z;
    d.l.forEach(l => paintLine(t.getContext('2d'), t.width, t.height, l));
    x.drawImage(t, (w - t.width) / 2, (h - t.height) / 2);
    return c.toDataURL('image/png');
  },
};

let openDrawing = null; // tekening uit de galerij om mee verder te gaan

function drawRound(g) {
  g.ask('Teken maar wat moois!');
  g.stage.classList.add('drawing');
  const owner = kid, canvas = document.createElement('canvas'), ctx = canvas.getContext('2d');
  canvas.setAttribute('aria-label', 'Tekenvel'); canvas.setAttribute('role', 'img');
  let id = openDrawing || String(Date.now()), lines = openDrawing && gallery.read(owner, openDrawing)?.l || [], dirty = false;
  openDrawing = null;
  let color = COLORS.blauw, width = 1, stamp = null, mirror = false, wait = 0;
  const live = new Map();
  const keep = () => { clearTimeout(wait); if (dirty && lines.length) gallery.write(owner, id, canvas.width / canvas.height || 1, lines); else if (dirty) gallery.remove(owner, id); dirty = false; };
  const changed = () => { dirty = true; clearTimeout(wait); wait = setTimeout(keep, 900); };
  const redraw = () => { ctx.clearRect(0, 0, canvas.width, canvas.height); lines.forEach(l => paintLine(ctx, canvas.width, canvas.height, l)); };
  stampsReady.then(redraw);
  const at = e => { const r = canvas.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
  canvas.addEventListener('pointerdown', e => {
    canvas.setPointerCapture(e.pointerId);
    const l = { ...(stamp ? { s: stamp } : { c: color }), w: width, ...(mirror && { m: 1 }), p: [at(e)] };
    if (stamp) sound.pop(); else live.set(e.pointerId, l);
    lines.push(l); paintLine(ctx, canvas.width, canvas.height, l); changed();
  });
  canvas.addEventListener('pointermove', e => {
    const l = live.get(e.pointerId); if (!l) return;
    const q = at(e), z = l.p[l.p.length - 1];
    if (Math.hypot(q[0] - z[0], q[1] - z[1]) < .003) return;
    l.p.push(q); paintLine(ctx, canvas.width, canvas.height, l, l.p.length - 2); changed();
  });
  for (const t of ['pointerup', 'pointercancel']) canvas.addEventListener(t, e => live.delete(e.pointerId));

  const choose = b => { [...pens, ...marks].forEach(p => { p.ariaPressed = p === b; }); sound.tap(); };
  const pens = [...Object.entries(COLORS), ['roze', '#ff6fae'], ['bruin', '#8a5230'], ['zwart', INK], ['regenboog', 'regenboog'], ['gum', '#ffffff']].map(([name, c]) => {
    const b = button('pen ' + name, '', capital(name));
    if (name !== 'regenboog') b.style.setProperty('--c', c);
    b.ariaPressed = c === color;
    b.addEventListener('click', () => { color = c; stamp = null; choose(b); sound.say(name); });
    return b;
  });
  const marks = Object.keys(STAMPS).map(k => {
    const b = button('pen stamp', STAMPS[k], 'Stempel ' + k);
    b.ariaPressed = false;
    b.addEventListener('click', () => { stamp = k; choose(b); sound.say(k); });
    return b;
  });
  const tool = (cls, html, label, act) => { const b = button('tool ' + cls, html, label); b.addEventListener('click', () => { sound.tap(); act(b); }); return b; };
  const paper = div('sheet'); paper.append(canvas);
  const size = tool('size', '<i></i>', 'Dikte van de kwast', b => { width = { 1: 2, 2: .45, .45: 1 }[width]; b.style.setProperty('--d', { 1: .5, 2: .85, .45: .25 }[width]); });
  size.style.setProperty('--d', .5);
  const flip = tool('flip', icon('mirror'), 'Spiegeltekenen', b => { mirror = !mirror; b.ariaPressed = mirror; paper.classList.toggle('mirror', mirror); if (mirror) sound.say('Spiegeltekenen!'); });
  flip.ariaPressed = false;
  g.stage.append(paper, row('pens', [...pens, ...marks, size, flip,
    tool('', icon('undo'), 'Laatste streep weg', () => { lines.pop(); redraw(); changed(); }),
    // Een nieuw vel bewaart eerst de oude tekening.
    tool('', icon('page'), 'Nieuw vel', () => { keep(); id = String(Date.now()); lines = []; redraw(); sound.good(); }),
    tool('next', icon('frame'), 'Mijn tekeningen', () => { location.hash = 'galerij'; }),
  ]));
  const ro = new ResizeObserver(() => {
    const d = Math.min(devicePixelRatio || 1, 2);
    canvas.width = canvas.clientWidth * d; canvas.height = canvas.clientHeight * d; redraw();
  });
  ro.observe(canvas);
  addEventListener('pagehide', keep);
  g.onLeave = () => { keep(); ro.disconnect(); removeEventListener('pagehide', keep); };
}

function drawGallery(open) {
  const box = $('#pictures'), ids = gallery.ids(kid);
  $('#nopictures').hidden = ids.length > 0;
  if (open) {
    const d = gallery.read(kid, open); if (!d) return drawGallery();
    const act = (cls, ic, text, fn) => { const b = button('song big ' + cls, `${icon(ic)}<span>${text}</span>`, text); b.addEventListener('click', () => fn(b)); return b; };
    const img = new Image(); img.src = gallery.image(d, Math.round(700 * Math.min(1, d.a)), Math.round(700 * Math.min(1, d.a) / d.a)); img.alt = 'Mijn tekening';
    let sure = false;
    box.className = 'one';
    box.replaceChildren(img, row('acts', [
      act('', 'brush', 'Verder tekenen', () => { openDrawing = open; location.hash = 'tekenen'; }),
      act('go-puzzle', 'puzzle', 'Maak er een puzzel van', () => { ownPuzzle = d; location.hash = 'eigenpuzzel'; }),
      act('', 'back', 'Terug', () => { sound.tap(); drawGallery(); }),
      act('', 'trash', 'Weggooien', b => { if (!sure) { sure = true; b.lastChild.textContent = 'Echt weggooien?'; sound.say('Echt weggooien?'); return; } gallery.remove(kid, open); sound.pop(); drawGallery(); }),
    ]));
    return;
  }
  box.className = '';
  box.replaceChildren(...ids.map((id, i) => {
    const d = gallery.read(kid, id), b = button('picture', '', 'Tekening ' + (i + 1));
    if (!d) return '';
    const img = new Image(); img.alt = ''; img.src = gallery.image(d, 320, 240); b.append(img);
    b.addEventListener('click', () => { sound.tap(); drawGallery(id); });
    return b;
  }));
}

let ownPuzzle = null;
const OWN = { id: 'eigenpuzzel', name: 'Eigen puzzel', bg: '#f7a8e0', rounds: 1, round(g) {
  g.ask('Maak je eigen tekening!');
  // Een zacht kleurverloop eronder, zodat lege stukjes toch van elkaar verschillen.
  const back = x => { for (let i = 0; i < 40; i++) for (let j = 0; j < 40; j++) { x.fillStyle = `hsl(${i * 8} 90% ${94 - j * .55}%)`; x.fillRect(i * 20, j * 20, 20, 20); } };
  puzzleBoard(g, `<image href="${gallery.image(ownPuzzle, 800, 800, back)}" width="400" height="400"/>`, g.level + 1);
} };
