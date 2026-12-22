// Navigatie, voortgang, stickers en de ouderpagina.
const $ = s => document.querySelector(s);
const ROUNDS = 5;
const STICKERS = [
  ...Object.keys(ANIMALS).map(a => ['dier-' + a, animal(a)]),
  ...Object.keys(SHAPES).map((s, i) => ['vorm-' + s, shape(s, Object.values(COLORS)[i])]),
  ['auto', car(COLORS.rood)], ['appel', THINGS.appel[2]], ['vis', THINGS.vis[2]], ['bloem', THINGS.bloem[2]],
];

const save = () => { try { localStorage.setItem('moppie', JSON.stringify(settings)); } catch { /* privémodus */ } };

let game = null; // het spel dat nu loopt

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
  const g = game = {
    big: settings.level === 2, seed: rnd(30), timers: [], onLeave: null, stage: null, question: '',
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
        if (!spoken) sound.say(praise);
      }, spoken ? 900 : 500);
      g.later(() => { $('#cheer').hidden = true; n + 1 < ROUNDS ? play(n + 1) : party(def); }, spoken ? 2700 : 2300);
    },
  };
  let n = 0;
  const play = i => {
    n = i; g.done = false;
    $('#dots').innerHTML = def.free ? '' : [...Array(ROUNDS)].map((_, k) => `<i class="${k < i ? 'on' : k === i ? 'now' : ''}"></i>`).join('');
    $('#stage').innerHTML = '';
    g.stage = document.createElement('div');
    g.stage.className = 'stage';
    $('#stage').append(g.stage);
    def.round(g, i);
  };
  $('#game').style.setProperty('--bg', def.bg);
  play(0);
}

function party(def) {
  const fresh = STICKERS.filter(([id]) => !settings.stickers.includes(id));
  const [id, art] = (fresh.length ? fresh : STICKERS)[rnd(fresh.length || STICKERS.length)];
  if (fresh.length) { settings.stickers.push(id); save(); }
  $('#dots').innerHTML = '<i class="on"></i>'.repeat(ROUNDS);
  $('#prize').innerHTML = art;
  $('#prizetext').textContent = fresh.length ? 'Je krijgt een sticker!' : 'Je hebt alle stickers!';
  $('#party').hidden = false;
  $('#again').onclick = () => { leave(); startGame(def); };
  $('#again').focus({ preventScroll: true });
  sound.party(); sound.say('Hoera! ' + $('#prizetext').textContent);
  confetti($('#prize'), 40);
}

function drawStickers() {
  const have = new Set(settings.stickers);
  $('#tally').textContent = `${have.size}/${STICKERS.length}`;
  $('#book').innerHTML = STICKERS.map(([id, art]) => `<li class="${have.has(id) ? 'got' : ''}">${art}</li>`).join('');
  $('#stickercount').textContent = have.size;
}

function route() {
  const id = location.hash.slice(1), def = GAMES.find(g => g.id === id);
  leave();
  const view = def ? 'game' : id === 'stickers' ? 'stickers' : 'home';
  for (const v of ['home', 'game', 'stickers']) $('#' + v).hidden = v !== view;
  drawStickers();
  scrollTo(0, 0);
  if (def) startGame(def);
}

// Ouders: eerst een som, dan de instellingen.
function openGate() {
  const a = 3 + rnd(6), b = 6 + rnd(4), right = a * b;
  $('#sum').textContent = `Hoeveel is ${a} × ${b}?`;
  $('#answers').replaceChildren(...shuffle([right, right + a, right - b, right + 1]).map(v => {
    const x = button('', String(v), String(v));
    x.addEventListener('click', () => { if (v === right) { $('#gate').hidden = true; $('#settings').hidden = false; } else openGate(); });
    return x;
  }));
  $('#gate').hidden = false; $('#settings').hidden = true;
  if (!$('#parents').open) $('#parents').showModal();
}

$('#tiles').innerHTML = GAMES.map(g => `<li><a href="#${g.id}" style="--bg:${g.bg}">${g.art()}<span>${g.name}</span></a></li>`).join('');
for (const el of document.querySelectorAll('[data-moppie]')) el.innerHTML = moppie();
for (const el of document.querySelectorAll('[data-icon]')) el.innerHTML = icon(el.dataset.icon);

$('#repeat').addEventListener('click', () => game && sound.say(game.question));
$('#hello').addEventListener('click', e => {
  sound.good(); sound.say('Hoi! Ik ben Moppie. Kom je spelen?');
  e.currentTarget.classList.remove('jump'); void e.currentTarget.offsetWidth; e.currentTarget.classList.add('jump');
});
$('#openparents').addEventListener('click', openGate);
$('#closeparents').addEventListener('click', () => $('#parents').close());
for (const k of ['sound', 'voice']) {
  $('#set-' + k).checked = settings[k];
  $('#set-' + k).addEventListener('change', e => { settings[k] = e.target.checked; save(); if (!settings.voice) sound.hush(); });
}
for (const r of document.querySelectorAll('[name=level]')) {
  r.checked = +r.value === settings.level;
  r.addEventListener('change', () => { settings.level = +r.value; save(); });
}
let sure = false;
$('#reset').addEventListener('click', e => {
  if (sure) { settings.stickers = []; save(); drawStickers(); }
  e.currentTarget.textContent = sure ? 'Stickers gewist' : 'Zeker weten? Tik nog eens';
  sure = !sure;
});
$('#parents').addEventListener('close', () => { sure = false; $('#reset').textContent = 'Stickers wissen'; });

document.addEventListener('contextmenu', e => { if (e.target.closest('#game')) e.preventDefault(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) sound.hush(); });
addEventListener('hashchange', route);
route();

// Offline spelen. Lukt niet in elke omgeving; de app werkt ook zonder.
if ('serviceWorker' in navigator && location.protocol === 'https:' || location.hostname === 'localhost') {
  navigator.serviceWorker?.register('sw.js').catch(() => {});
}
