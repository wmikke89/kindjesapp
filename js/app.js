// Navigatie, profielen, stickers, speeltijd en de ouderpagina.
const $ = s => document.querySelector(s);
const STICKERS = [
  ...Object.keys(ANIMALS).map(a => ['dier-' + a, animal(a)]),
  ...Object.keys(SHAPES).map((s, i) => ['vorm-' + s, shape(s, Object.values(COLORS)[i % 6])]),
  ['auto', car(COLORS.rood)], ['appel', THINGS.appel[2]], ['vis', THINGS.vis[2]], ['bloem', THINGS.bloem[2]],
  ['trein', loco()], ['vlinder', butterfly('#ff6fae')], ['ballon', balloon('#ef4444')],
  ['raket', ROCKET], ['taart', PIE], ['huis', HOUSE], ['kaas', CHEESE], ['banaan', FOOD[1][1]()], ['wortel', FOOD[2][1]()],
];

let game = null; // het spel dat nu loopt
let chosen = settings.kids.length < 2; // is er al gekozen wie er speelt?

function confetti(el, n, color) {
  const box = $('#confetti'), r = el.getBoundingClientRect(), all = Object.values(COLORS);
  for (let i = 0; i < n; i++) {
    const s = document.createElement('i'), a = Math.random() * Math.PI * 2, d = 60 + Math.random() * 180;
    s.style.cssText = `left:${r.left + r.width / 2}px;top:${r.top + r.height / 2}px;background:${color || all[i % all.length]};--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d}px;--r:${rnd(720)}deg`;
    s.addEventListener('animationend', () => s.remove());
    box.append(s);
  }
}

function leave() {
  game?.timers.forEach(clearTimeout);
  game?.onLeave?.();
  game = null;
  sound.hush();
  $('#confetti').replaceChildren();
  $('#cheer').hidden = $('#party').hidden = true;
}

function startGame(def) {
  const rounds = def.rounds || 5;
  const g = game = {
    level: kid.level, big: kid.level > 1, free: def.free, seed: rnd(30), timers: [], onLeave: null, stage: null, question: '',
    later(fn, ms) { g.timers.push(setTimeout(fn, ms)); },
    ask(q) { g.question = q; $('#ask').textContent = q; sound.say(q); },
    confetti,
    win(spoken) {
      if (g.done) return;
      g.done = true;
      g.later(() => {
        const praise = ['Goed zo!', 'Knap hoor!', 'Super!', 'Hoera!', 'Wauw!'][rnd(5)];
        $('#cheer b').textContent = praise;
        $('#cheer').hidden = false;
        sound.win(); confetti($('#cheer'), 24);
        if (!spoken) sound.say(kid.name && Math.random() < .4 ? `${praise.replace('!', '')}, ${kid.name}!` : praise);
      }, spoken ? 1300 : 500);
      g.later(() => { $('#cheer').hidden = true; n + 1 < rounds ? play(n + 1) : party(def, rounds, g); }, spoken ? 3000 : 2300);
    },
  };
  let n = 0;
  const play = i => {
    n = i; g.done = false;
    $('#dots').innerHTML = def.free ? '' : [...Array(rounds)].map((_, k) => `<i class="${k < i ? 'on' : k === i ? 'now' : ''}"></i>`).join('');
    $('#stage').innerHTML = '';
    g.stage = document.createElement('div');
    g.stage.className = 'stage';
    $('#stage').append(g.stage);
    def.round(g, i);
    checkTime(true);
  };
  $('#game').style.setProperty('--bg', def.bg);
  $('#game').classList.toggle('night', !!def.night);
  play(0);
}

function party(def, rounds, g) {
  const fresh = STICKERS.filter(([id]) => !kid.stickers.includes(id));
  const [id, art] = (fresh.length ? fresh : STICKERS)[rnd(fresh.length || STICKERS.length)];
  if (fresh.length) kid.stickers.push(id);
  kid.wins++;
  const gift = WEAR.find(w => w.need === kid.wins);
  if (g.friend) { // samen gespeeld: het andere kind krijgt er ook een
    const more = STICKERS.filter(([s]) => !g.friend.stickers.includes(s));
    if (more.length) g.friend.stickers.push(more[rnd(more.length)][0]);
    g.friend.wins++;
  }
  save();
  $('#game').style.setProperty('--bg', def.bg);
  $('#game').classList.toggle('night', !!def.night);
  $('#dots').innerHTML = '<i class="on"></i>'.repeat(rounds);
  $('#prize').innerHTML = art;
  $('#prizetext').textContent = g.friend ? 'Jullie krijgen allebei een sticker!' : fresh.length ? 'Je krijgt een sticker!' : 'Je hebt alle stickers!';
  $('#gift').hidden = !gift;
  if (gift) { $('#giftart').innerHTML = svg((gift.back || '') + gift.art, gift.id === 'cape' ? '-10 100 220 130' : WEARBOX[gift.slot]); $('#gifttext').textContent = `En ${gift.name} voor Moppie!`; }
  $('#party').hidden = false;
  $('#again').onclick = () => { leave(); startGame(def); };
  $('#again').focus({ preventScroll: true });
  sound.party(); sound.say(`Hoera! ${$('#prizetext').textContent} ${gift ? $('#gifttext').textContent : ''}`);
  confetti($('#prize'), 40);
  checkTime(true);
}

/* Tekenen van de schermen */
const drawMoppies = () => { for (const el of document.querySelectorAll('[data-moppie]')) el.innerHTML = moppie({ wear: kid.wear, asleep: el.dataset.moppie === 'asleep' }); };

const allGames = () => [feastGame(), ...GAMES];
const shownGames = () => { const l = allGames().filter(g => !kid.hidden.includes(g.id)); return l.length ? l : allGames(); };

function drawHome() {
  const s = season();
  $('#home').dataset.season = s;
  $('#title').textContent = kid.name ? `Hoi ${kid.name}!` : 'Spelen met Moppie';
  $('#stickercount').textContent = kid.stickers.length;
  $('#who').innerHTML = animal(kid.face);
  $('#who').ariaLabel = 'Wie speelt er? Nu: ' + (kid.name || 'speler');
  $('#who').hidden = settings.kids.length < 2;
  $('#tiles').innerHTML = shownGames().map(g => `<li><a href="#${g.id}" class="${g.night ? 'night' : ''}" style="--bg:${g.bg}">${g.art()}<span>${g.name}</span></a></li>`).join('');
  const put = (art, list) => list.map(([x, y, z]) => `<svg x="${x}" y="${y}" width="${z}" height="${z}" viewBox="0 0 100 100">${art.replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg>`).join('');
  const air = [[60, 90, 44], [400, 30, 40], [240, 200, 36], [700, 40, 38], [1060, 110, 46], [450, 250, 34], [1130, 330, 38], [30, 340, 38]], land = [[60, 600, 60], [250, 700, 54], [610, 690, 60], [930, 620, 54], [1090, 700, 60]];
  $('#deco').innerHTML = {
    nieuwjaar: () => burst('#ffcb1f', 200, 150, 90) + burst('#ff6fae', 560, 110, 70) + burst('#5cd6ff', 1040, 240, 80) + burst('#8df28a', 420, 330, 50),
    kerst: () => put(flake, air) + put(FEAST.kerst.art(), [[40, 480, 170], [1010, 500, 180]]),
    winter: () => put(flake, air),
    sint: () => put(nut, [...land, [420, 610, 50], [760, 700, 50]]),
    pasen: () => put(egg('#ff6fae'), land.slice(0, 2)) + put(egg('#2f7df6'), land.slice(2, 4)) + put(egg('#ff8a1f'), land.slice(4)),
    lente: () => put(THINGS.bloem[2], land) + put(butterfly('#ff8a1f'), [[700, 50, 60], [1060, 330, 54]]),
    zomer: () => put(THINGS.bloem[2], land.slice(1, 4)),
    herfst: () => put(leaf('#ef6a2a'), air.slice(0, 5)) + put(leaf('#c4412a'), land),
  }[s]();
}

function drawStickers() {
  const have = new Set(kid.stickers);
  $('#tally').textContent = `${STICKERS.filter(([id]) => have.has(id)).length}/${STICKERS.length}`;
  $('#book').innerHTML = STICKERS.map(([id, art]) => `<li class="${have.has(id) ? 'got' : ''}">${art}</li>`).join('');
}

function drawKids() {
  $('#kidlist').replaceChildren(...settings.kids.map(k => {
    const b = button('kid', animal(k.face) + '<b></b>', k.name || 'Speler');
    b.lastChild.textContent = k.name || 'Speler';
    b.addEventListener('click', () => {
      kid = k; chosen = true; save(); drawMoppies();
      sound.good(); sound.say(k.name ? `Hoi ${k.name}! Wat gaan we doen?` : 'Hoi! Wat gaan we doen?');
      if (location.hash.length > 1) location.hash = ''; else route(true);
    });
    return b;
  }));
}

function route(quiet) {
  const id = location.hash.slice(1), def = id === 'feest' ? feastGame() : id === 'eigenpuzzel' && ownPuzzle ? OWN : GAMES.find(g => g.id === id);
  if (quiet !== true || def) leave();
  const view = !chosen || id === 'wie' ? 'wie' : def ? 'game' : id === 'stickers' || id === 'galerij' ? id : 'home';
  for (const v of ['home', 'game', 'stickers', 'galerij', 'wie']) $('#' + v).hidden = v !== view;
  if (view === 'home') drawHome();
  if (view === 'stickers') drawStickers();
  if (view === 'galerij') drawGallery();
  if (view === 'wie') { drawKids(); if (id === 'wie') sound.say('Wie gaat er spelen?'); }
  scrollTo(0, 0);
  if (view === 'game') startGame(def);
  checkTime(true);
}

/* Speeltijd: per kind, per dag. Moppie valt in slaap als de tijd om is. */
const today = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
const played = () => { if (kid.play.day !== today()) kid.play = { day: today(), sec: 0 }; return kid.play.sec; };
function checkTime(between) {
  const over = settings.limit ? played() - settings.limit * 60 : -1;
  // Laat een ronde nog even afmaken (hooguit anderhalve minuut).
  const busy = game && !game.free && !between && $('#party').hidden && over < 90;
  const sleep = over >= 0 && !busy && $('#wie').hidden;
  if (sleep && $('#sleep').hidden) { $('#sleep').hidden = false; sound.say('Moppie is moe en gaat slapen. Tot de volgende keer!'); }
  if (over < 0 || !$('#wie').hidden) $('#sleep').hidden = true;
}
setInterval(() => {
  if (document.hidden || !$('#wie').hidden || !$('#sleep').hidden || $('#parents').open) return;
  played(); kid.play.sec++;
  if (kid.play.sec % 5 === 0) save();
  if (!settings.limit) return;
  if (kid.play.sec === settings.limit * 60 - 60) {
    $('#soon').hidden = false; sound.say('Nog één minuutje, dan gaat Moppie slapen.');
    setTimeout(() => { $('#soon').hidden = true; }, 6000);
  }
  checkTime();
}, 1000);

/* Ouders: eerst een som, dan de instellingen (of de keuzes bij het slapen). */
const panel = id => { for (const p of ['gate', 'settings', 'timeup']) $('#' + p).hidden = p !== id; };
function openGate(then) {
  const a = 3 + rnd(6), b = 6 + rnd(4), right = a * b;
  $('#sum').textContent = `Hoeveel is ${a} × ${b}?`;
  $('#answers').replaceChildren(...shuffle([right, right + a, right - b, right + 1]).map(v => {
    const x = button('', String(v), String(v));
    x.addEventListener('click', () => { if (v !== right) return openGate(then); if (then === 'settings') openSettings(); else panel(then); });
    return x;
  }));
  panel('gate');
  if (!$('#parents').open) $('#parents').showModal();
}

/* Installeren: uitleg per toestel, met een knop als de browser dat kan. */
const INSTALL = {
  ios: ['iPhone of iPad', [['share', 'Open deze pagina in Safari en tik op de deelknop. Zie je die niet? Tik dan eerst op de drie puntjes.'], ['plus', 'Scrol naar beneden en kies "Zet op beginscherm".'], ['check', 'Tik op "Voeg toe". Moppie staat nu tussen je apps.']],
    'De app begint met een leeg stickerboek: wat in Safari is gespaard, gaat niet mee. Installeer hem dus liefst voordat jullie gaan spelen.'],
  android: ['Android', [['dots', 'Open deze pagina in Chrome en tik rechtsboven op de drie puntjes.'], ['plus', 'Kies "App installeren" of "Toevoegen aan startscherm".'], ['check', 'Tik op "Installeren". Moppie staat nu tussen je apps.']],
    'Gebruik je een andere browser? Dan staat de keuze meestal ook in het menu.'],
  computer: ['Computer', [['plus', 'Chrome of Edge: klik op het installeer-icoon rechts in de adresbalk.'], ['share', 'Safari op de Mac: kies in het menu Archief "Voeg toe aan Dock".'], ['check', 'Open Moppie daarna als gewone app.']], ''],
};
const installed = () => matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches && !document.fullscreenElement || navigator.standalone === true;
let device = /iPhone|iPad|iPod/.test(navigator.userAgent) || /Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1 ? 'ios' : /Android/.test(navigator.userAgent) ? 'android' : 'computer';
let installPrompt = null;
function drawInstall() {
  $('#install').hidden = installed();
  $('#installnow').hidden = !installPrompt;
  $('#devices').replaceChildren(...Object.entries(INSTALL).map(([k, [name]]) => {
    const b = button('', name, name); b.ariaPressed = k === device;
    b.addEventListener('click', () => { device = k; drawInstall(); });
    return b;
  }));
  $('#steps').innerHTML = INSTALL[device][1].map(([i, t]) => `<li><i>${icon(i)}</i><span>${t}</span></li>`).join('');
  $('#installnote').textContent = INSTALL[device][2];
}
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installPrompt = e; drawInstall(); });
addEventListener('appinstalled', () => { installPrompt = null; $('#install').hidden = true; });
$('#installnow').addEventListener('click', async () => {
  const p = installPrompt; installPrompt = null;
  try { await p.prompt(); } catch { /* dan met de stappen hieronder */ }
  drawInstall();
});

let edit = kid; // het kind dat in de instellingen open staat
function openSettings() { edit = kid; panel('settings'); drawInstall(); drawEditor(); }
function drawEditor() {
  sure = '';
  $('#kidtabs').replaceChildren(...settings.kids.map(k => {
    const b = button('kidtab', animal(k.face) + '<span></span>', k.name || 'Speler');
    b.lastChild.textContent = k.name || 'Speler'; b.ariaPressed = k === edit;
    b.addEventListener('click', () => { edit = k; drawEditor(); });
    return b;
  }));
  if (settings.kids.length < 6) {
    const add = button('kidtab', '<i>+</i><span>Nieuw kind</span>', 'Kind toevoegen');
    add.addEventListener('click', () => {
      edit = newKid({ face: Object.keys(ANIMALS).find(a => !settings.kids.some(k => k.face === a)) });
      settings.kids.push(edit); save(); drawEditor(); $('#kidname').focus();
    });
    $('#kidtabs').append(add);
  }
  $('#kidname').value = edit.name;
  $('#faces').replaceChildren(...Object.keys(ANIMALS).map(a => {
    const b = button('face', animal(a), ANIMALS[a].name); b.ariaPressed = a === edit.face;
    b.addEventListener('click', () => { edit.face = a; save(); drawEditor(); });
    return b;
  }));
  for (const r of document.querySelectorAll('[name=level]')) r.checked = +r.value === edit.level;
  $('#gamelist').replaceChildren(...allGames().map(g => {
    const b = button('gametoggle', `${g.art()}<span>${g.name}</span>`, g.name), on = !edit.hidden.includes(g.id);
    b.ariaPressed = on;
    b.addEventListener('click', () => {
      if (!edit.hidden.includes(g.id)) edit.hidden.push(g.id); else edit.hidden = edit.hidden.filter(x => x !== g.id);
      if (edit.hidden.length >= allGames().length) edit.hidden.pop(); // minstens één spel blijft over
      save(); b.ariaPressed = !edit.hidden.includes(g.id); countGames();
    });
    return b;
  }));
  countGames();
  $('#reset').textContent = 'Stickers en kleren wissen';
  $('#remove').textContent = 'Kind verwijderen';
  $('#remove').hidden = settings.kids.length < 2;
}
const countGames = () => { $('#gamecount').textContent = `${allGames().length - edit.hidden.length} van de ${allGames().length}`; };
$('#fit').addEventListener('click', () => { edit.hidden = Object.keys(FITS).filter(id => !FITS[id].includes(edit.level)); save(); drawEditor(); });
$('#showall').addEventListener('click', () => { edit.hidden = []; save(); drawEditor(); });
$('#kidname').addEventListener('input', e => { edit.name = e.target.value.trim(); save(); const t = $('#kidtabs [aria-pressed=true] span'); t.textContent = edit.name || 'Speler'; });
$('#kidname').addEventListener('keydown', e => { if (e.key === 'Enter') e.target.blur(); });
for (const r of document.querySelectorAll('[name=level]')) r.addEventListener('change', () => { edit.level = +r.value; save(); });
let sure = '';
const twice = (id, act) => $(id).addEventListener('click', () => { if (sure === id) { act(); save(); drawEditor(); } else { drawEditor(); sure = id; $(id).textContent = 'Zeker weten? Tik nog eens'; } });
twice('#reset', () => Object.assign(edit, { stickers: [], wins: 0, wear: {}, scenes: {} }));
twice('#remove', () => {
  gallery.clear(edit);
  settings.kids = settings.kids.filter(k => k !== edit);
  if (kid === edit) kid = settings.kids[0];
  edit = kid;
});
for (const k of ['sound', 'voice']) {
  $('#set-' + k).checked = settings[k];
  $('#set-' + k).addEventListener('change', e => { settings[k] = e.target.checked; save(); if (!settings.voice) sound.hush(); });
}
$('#set-limit').value = settings.limit;
$('#set-limit').addEventListener('change', e => { settings.limit = +e.target.value; save(); });
$('#set-season').value = settings.season;
$('#set-season').addEventListener('change', e => { settings.season = e.target.value; save(); });
$('#openparents').addEventListener('click', () => openGate('settings'));
$('#wake').addEventListener('click', () => openGate('timeup'));
$('#closeparents').addEventListener('click', () => $('#parents').close());
$('#parents').addEventListener('close', () => { drawMoppies(); if (!game) route(true); else checkTime(); });
$('#five').addEventListener('click', () => { kid.play.sec = settings.limit * 60 - 300; save(); $('#parents').close(); });
$('#restart').addEventListener('click', () => { kid.play.sec = 0; save(); $('#parents').close(); });
$('#other').addEventListener('click', () => { chosen = false; location.hash = 'wie'; $('#parents').close(); });
$('#tosettings').addEventListener('click', openSettings);

for (const el of document.querySelectorAll('[data-icon]')) el.innerHTML = icon(el.dataset.icon);
$('#repeat').addEventListener('click', () => game && sound.say(game.question));
$('#hello').addEventListener('click', e => {
  sound.good(); sound.say(`Hoi${kid.name ? ' ' + kid.name : ''}! Ik ben Moppie. Kom je spelen?`);
  e.currentTarget.classList.remove('jump'); void e.currentTarget.offsetWidth; e.currentTarget.classList.add('jump');
});
document.addEventListener('contextmenu', e => { if (e.target.closest('#game')) e.preventDefault(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) { sound.hush(); save(); } else checkTime(); });
addEventListener('hashchange', route);
save(); // zo houdt een nieuw profiel zijn eigen id
drawMoppies();
route();

// Offline spelen. Lukt niet in elke omgeving; de app werkt ook zonder.
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
