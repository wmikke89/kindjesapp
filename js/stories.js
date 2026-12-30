// Verhaaltjes met Moppie. Elke bladzijde: plek, figuren [wat, x%, y%, breedte%], tekst en waar je heen kunt.
const home2 = (night) => wide(`<path fill="${night ? '#39407f' : '#ffe2b8'}" d="M0 0h1200v800H0z"/><path fill="${night ? '#2b3064' : '#d99a5e'}" d="M0 600h1200v200H0z"/><rect x="730" y="110" width="280" height="260" rx="16" fill="#fff"/><path fill="${night ? '#171848' : '#8fdcff'}" d="M752 132h108v216H752zM880 132h108v216H880z"/>${night ? '<circle cx="930" cy="190" r="26" fill="#fff3b8"/>' : '<circle cx="930" cy="190" r="26" fill="#ffd93b"/>'}<ellipse cx="560" cy="700" rx="360" ry="60" fill="${night ? '#5a4a9e' : '#ff9fbf'}"/>`);
const SPOTS = {
  kamer: home2(false), nacht: home2(true), boerderij: PLACES.boerderij, zee: PLACES.zee, ruimte: PLACES.ruimte,
  regen: wide(`<path fill="#93a9c4" d="M0 0h1200v800H0z"/><path fill="#7fb36a" d="M0 540q400-90 1200 10v250H0z"/><g fill="#e4ebf3"><circle cx="260" cy="130" r="80"/><circle cx="370" cy="110" r="100"/><circle cx="490" cy="140" r="76"/><circle cx="830" cy="120" r="80"/><circle cx="940" cy="100" r="96"/></g><g stroke="#dcefff" stroke-width="9" stroke-linecap="round">${[...Array(26)].map((_, i) => `<path d="M${40 + i * 137 % 1160} ${230 + i * 83 % 330}l-14 44"/>`).join('')}</g><ellipse cx="600" cy="690" rx="260" ry="46" fill="#8fd0f2"/>`),
  bos: wide(`<path fill="#aee3f5" d="M0 0h1200v800H0z"/><path fill="#7ccc55" d="M0 500q500-80 1200 0v300H0z"/>${[[120, 1.1], [330, .8], [860, .9], [1070, 1.15]].map(([x, z]) => `<g transform="translate(${x} 560) scale(${z})"><path d="M-22-150h44V0h-44z" fill="#8a5230"/><circle cy="-230" r="120" fill="#35a955"/><circle cx="-60" cy="-160" r="80" fill="#2f9a4c"/><circle cx="66" cy="-160" r="84" fill="#46b95c"/></g>`).join('')}`),
};
const ROCKET = svg('<path d="M34 78 50 98l16-20z" fill="#ffcb1f"/><path d="M30 50Q8 62 12 86l20-12zM70 50q22 12 18 36L68 74z" fill="#ef4444"/><path d="M50 2q22 22 22 52v24H28V54Q28 24 50 2z" fill="#fff"/><path d="M50 2q13 12 18 28H32Q37 14 50 2z" fill="#ef4444"/><circle cx="50" cy="48" r="11" fill="#2f7df6"/>');
const CHEESE = svg('<path d="M6 60 74 22q22 8 20 38z" fill="#ffe07a"/><path d="M6 60h88v26H6z" fill="#ffcb1f"/><g fill="#e09a12"><circle cx="30" cy="73" r="6"/><circle cx="60" cy="72" r="8"/><circle cx="68" cy="46" r="6"/></g>');
const PIE = svg('<ellipse cx="50" cy="84" rx="46" ry="9" fill="#d9ecff"/><path d="M12 46h76v32q-38 14-76 0z" fill="#ffe3b3"/><path d="M10 44q0-14 40-14t40 14v10q-6 10-12 0-6 12-14 0-7 12-14 0-7 12-14 0-8 12-14 0-6 8-12-2z" fill="#ff8fc0"/><circle cx="50" cy="26" r="9" fill="#ef4444"/><path d="M50 18q2-10 10-12" stroke="#2f9a4c" stroke-width="3" fill="none"/>');
const TEDDY = animal('beer');
const M = (o = {}) => () => moppie({ wear: kid.wear, ...o });
const A = a => () => animal(a);
const T = t => () => t;

const STORIES = [
  { name: 'De verdwenen knuffel', art: () => TEDDY, pages: {
    start: ['kamer', [[M(), 40, 62, 26]], 'Moppie wil gaan slapen. Maar waar is Beer, zijn knuffel? Beer ligt niet in bed!', [['In de tuin', A('kikker'), 'tuin'], ['In het bos', A('uil'), 'bos']]],
    tuin: ['boerderij', [[M(), 28, 64, 24], [A('kikker'), 64, 74, 17]], 'In de tuin zit Kikker. "Kwaak! Ik zag een beer bij het water," zegt Kikker.', [['Verder', null, 'water']]],
    water: ['zee', [[M({ wear: { bril: 'duik' } }), 30, 54, 24], [A('eend'), 66, 40, 18]], 'Moppie zet zijn duikbril op. Eend zwemt voorbij. "Kwak! Kijk eens bij het hooi, bij Koe."', [['Naar Koe', A('koe'), 'koe']]],
    bos: ['bos', [[M(), 30, 66, 24], [A('uil'), 68, 40, 17]], 'In het bos is het stil. "Oehoe," zegt Uil. "Ik hoorde iemand zachtjes lachen, bij Koe."', [['Naar Koe', A('koe'), 'koe'], ['Eerst een knuffel voor Uil', A('uil'), 'uil']]],
    uil: ['bos', [[M(), 40, 62, 25], [A('uil'), 56, 56, 17]], 'Moppie geeft Uil een dikke knuffel. "Dat voelt fijn," zegt Uil. "Ik vlieg met je mee!"', [['Naar Koe', A('koe'), 'koe']]],
    koe: ['boerderij', [[M(), 26, 66, 23], [A('koe'), 72, 58, 22], [T(TEDDY), 55, 78, 13]], 'Daar is Koe! En in het hooi ligt Beer. "Boe! Beer had het koud. Ik heb hem lekker warm gehouden."', [['Naar huis', null, 'eind']]],
    eind: ['nacht', [[M({ asleep: true }), 40, 62, 26], [T(TEDDY), 57, 74, 14]], 'Moppie kruipt in bed, met Beer dicht tegen zich aan. Welterusten, Moppie. Welterusten, Beer.', []],
  } },
  { name: 'Moppie gaat naar de maan', art: () => ROCKET, pages: {
    start: ['nacht', [[M(), 36, 62, 25], [T(ROCKET), 70, 55, 24]], 'Moppie kijkt naar de maan. "Daar wil ik heen!" Gelukkig heeft hij een raket. Wie mag er mee?', [['Muis', A('muis'), 'muis'], ['Pinguïn', A('pinguin'), 'pinguin']]],
    muis: ['ruimte', [[T(ROCKET), 42, 45, 28], [A('muis'), 70, 40, 14]], 'Drie, twee, een, start! Muis kijkt uit het raam. "Zou de maan van kaas zijn?" vraagt Muis.', [['Landen maar', null, 'kaas']]],
    kaas: ['ruimte', [[M(), 28, 68, 22], [A('muis'), 50, 76, 14], [T(CHEESE), 74, 74, 18]], 'Moppie proeft een stukje maan. Bah, steen! Maar Muis heeft zelf kaas meegenomen. Slim!', [['Samen eten', null, 'dans']]],
    pinguin: ['ruimte', [[T(ROCKET), 42, 45, 28], [A('pinguin'), 70, 42, 15]], 'Drie, twee, een, start! Pinguïn zwaait naar alle sterren. "Dag ster! Dag ster!"', [['Landen maar', null, 'spring']]],
    spring: ['ruimte', [[M(), 32, 46, 22], [A('pinguin'), 64, 38, 16]], 'Op de maan ben je heel licht. Moppie en Pinguïn springen hoger dan een huis! Boing, boing, boing!', [['Nog hoger', null, 'dans']]],
    dans: ['ruimte', [[M({ wear: { hoed: 'tover' } }), 34, 64, 24], [T(shape('ster', COLORS.geel)), 62, 34, 13], [T(shape('maan', '#fff3b8')), 76, 58, 13]], 'De sterren dansen mee. Moppie draait rondjes tot hij duizelig is. Wil hij al naar huis?', [['Ja, naar huis', T(ROCKET), 'eind'], ['Nog één dansje', T(shape('ster', COLORS.geel)), 'nog']]],
    nog: ['ruimte', [[M(), 42, 62, 25], [T(shape('ster', '#ff8fc0')), 22, 40, 12], [T(shape('ster', COLORS.geel)), 66, 34, 12], [T(shape('ster', '#5cd6ff')), 78, 60, 12]], 'Nog één dansje dan. Hup, hup, hup, en een buiging voor de maan!', [['Naar huis', T(ROCKET), 'eind']]],
    eind: ['nacht', [[M({ asleep: true }), 42, 62, 26]], 'Moppie ligt weer in zijn eigen bed. De maan schijnt door het raam. "Tot gauw," fluistert de maan.', []],
  } },
  { name: 'Moppie en de regen', art: () => svg('<path d="M50 6C22 6 6 28 6 50q8-9 15 0 8-9 14 0 8-9 15 0 8-9 15 0 7-9 14 0 8-9 15 0C94 28 78 6 50 6z" fill="#ef4444"/><path d="M50 48v34a9 9 0 0 0 18 0" stroke="#7a4a26" stroke-width="6" fill="none" stroke-linecap="round"/>'), pages: {
    start: ['kamer', [[M(), 40, 62, 26]], 'Tik, tik, tik. Het regent! Moppie wil toch naar buiten. Wat trekt hij aan?', [['Regenlaarzen', T(svg(WEAR.find(w => w.id === 'laars').art, WEARBOX.voeten)), 'laars'], ['Konijnensloffen', T(svg(WEAR.find(w => w.id === 'slof').art, WEARBOX.voeten)), 'slof']]],
    laars: ['regen', [[M({ wear: { voeten: 'laars' } }), 48, 62, 26]], 'Met laarzen aan kun je stampen! Moppie springt midden in de plas. Plons!', [['Nog een plons', null, 'varken']]],
    slof: ['regen', [[M({ wear: { voeten: 'slof' } }), 48, 62, 26]], 'O jee, sloffen worden nat! Zompe, zompe, zomp. Moppie moet er zelf om lachen.', [['Verder zompen', null, 'varken']]],
    varken: ['regen', [[M(), 32, 62, 24], [A('varken'), 66, 68, 20]], 'Daar is Varken. "Knor! Modder is het allerleukst," zegt Varken. Doet Moppie mee?', [['Ja, rollen', A('varken'), 'modder'], ['Liever kijken', A('eend'), 'eend']]],
    modder: ['regen', [[A('varken'), 66, 70, 20], [M(), 34, 66, 24], [T(svg('<path d="M18 56C6 30 34 26 38 16c16-14 24 6 38 10 24 6 18 26 12 36 4 24-20 20-30 24C40 92 22 82 18 56z" fill="#7a4e2b"/>')), 37, 72, 7]], 'Rol, rol, rol! Nu is Moppie helemaal bruin. "Je lijkt wel van chocola," knort Varken.', [['Kijk, de zon', null, 'zon']]],
    eend: ['regen', [[M(), 30, 64, 23], [A('eend'), 58, 78, 15], [A('varken'), 78, 66, 17]], 'Moppie kijkt naar Varken. Eend komt naast hem zitten. Samen tellen ze de druppels. Eén, twee, drie, heel veel!', [['Kijk, de zon', null, 'zon']]],
    zon: ['boerderij', [[M(), 34, 64, 24], [A('varken'), 62, 70, 18], [T(svg('<g fill="none" stroke-width="7"><path stroke="#ef4444" d="M6 80a44 44 0 0 1 88 0"/><path stroke="#ffcb1f" d="M13 80a37 37 0 0 1 74 0"/><path stroke="#35b45a" d="M20 80a30 30 0 0 1 60 0"/><path stroke="#2f7df6" d="M27 80a23 23 0 0 1 46 0"/></g>')), 46, 24, 44]], 'De regen stopt en de zon komt erbij. Kijk! Een regenboog! Rood, geel, groen en blauw.', [['Naar huis', null, 'eind']]],
    eind: ['kamer', [[M(), 40, 62, 26], [T(PIE), 66, 72, 15]], 'Thuis gaat Moppie in bad. En daarna is er taart. Wat een fijne regendag!', []],
  } },
  { name: 'Het feest van Muis', art: () => PIE, pages: {
    start: ['boerderij', [[M({ wear: { hoed: 'feest' } }), 36, 64, 25], [A('muis'), 66, 72, 15]], 'Muis is jarig! Moppie wil een cadeautje geven. Wat zou Muis leuk vinden?', [['Een groot stuk kaas', T(CHEESE), 'kaas'], ['Een liedje', A('kat'), 'lied']]],
    kaas: ['boerderij', [[M(), 28, 64, 23], [T(CHEESE), 56, 66, 26]], 'Moppie duwt het stuk kaas de heuvel op. Oef, wat is het zwaar! Wie komt helpen?', [['Olifant', A('olifant'), 'olifant'], ['Schaap', A('schaap'), 'schaap']]],
    olifant: ['boerderij', [[A('olifant'), 66, 60, 24], [T(CHEESE), 50, 40, 18], [M(), 26, 66, 22]], 'Olifant tilt de kaas zo op met zijn slurf. Toeteretoet, daar gaan we!', [['Naar het feest', null, 'feest']]],
    schaap: ['boerderij', [[A('schaap'), 66, 64, 21], [T(CHEESE), 48, 66, 20], [M(), 24, 66, 22]], 'Schaap duwt met zijn zachte kop. Bèèè! En ja hoor, de kaas rolt vooruit.', [['Naar het feest', null, 'feest']]],
    lied: ['bos', [[M({ mouth: 'open' }), 32, 64, 24], [A('kat'), 60, 70, 17], [A('kikker'), 78, 74, 15]], 'Moppie oefent met Kat en Kikker. La la la! Miauw! Kwaak! Het klinkt een beetje gek, en heel vrolijk.', [['Naar het feest', null, 'feest']]],
    feest: ['kamer', [[A('muis'), 50, 60, 20], [M({ wear: { hoed: 'feest' } }), 24, 64, 23], [A('koe'), 76, 62, 19], [T(PIE), 50, 82, 14]], 'Alle dieren zijn er al. "Hoera voor Muis!" roepen ze. Muis wordt er rood van. Mag de taart al op?', [['Eerst blazen', null, 'blaas']]],
    blaas: ['kamer', [[T(PIE), 50, 70, 26], [A('muis'), 26, 62, 18], [M({ mouth: 'open' }), 76, 62, 23]], 'Muis haalt diep adem. Blaas jij mee? Eén, twee, drie, fffff! De kaarsjes zijn uit.', [['Taart eten', T(PIE), 'eind']]],
    eind: ['nacht', [[M({ asleep: true }), 34, 62, 24], [A('muis'), 62, 74, 14]], 'De taart is op en het feest is klaar. "Dit was mijn liefste verjaardag," piept Muis. Slaap lekker, allemaal.', []],
  } },
];

function storyRound(g) {
  g.stage.classList.add('story');
  const pickStory = () => {
    g.ask('Welk verhaaltje wil je horen?');
    g.stage.replaceChildren(row('books', STORIES.map(s => {
      const b = button('book', `<div>${s.art()}</div><b>${s.name}</b>`, s.name);
      b.addEventListener('click', () => { sound.tap(); show(s, 'start'); });
      return b;
    })));
  };
  const show = (s, at) => {
    const [spot, who, text, next] = s.pages[at];
    $('#ask').textContent = s.name;
    g.question = text; sound.say(text);
    const pic = div('paper', `<div class="bg">${SPOTS[spot]}</div>${who.map(([a, x, y, z]) => `<div class="actor" style="left:${x}%;top:${y}%;--z:${z}">${a()}</div>`).join('')}`);
    const words = document.createElement('p'); words.className = 'words'; words.textContent = text;
    const go = next.map(([label, art, to]) => {
      const b = button('choice', `<div>${art ? art() : icon('next')}</div><span>${label}</span>`, label);
      b.addEventListener('click', () => { sound.good(); show(s, to); });
      return b;
    });
    if (!next.length) {
      const b = button('choice', `<div>${icon('again')}</div><span>Nog een verhaaltje</span>`, 'Nog een verhaaltje');
      b.addEventListener('click', pickStory); go.push(b);
    }
    g.stage.replaceChildren(pic, div('told'));
    g.stage.lastChild.append(words, row('choices', go));
  };
  pickStory();
}
