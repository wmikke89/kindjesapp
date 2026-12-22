// Alle tekeningen, als SVG-tekst. Alles is zelf getekend; geen externe plaatjes.
const INK = '#2b2a4c';
const svg = (body, box = '0 0 100 100', cls = '') =>
  `<svg viewBox="${box}" class="${cls}" aria-hidden="true">${body}</svg>`;

const COLORS = {
  rood: '#ef4444', blauw: '#2f7df6', geel: '#ffcb1f',
  groen: '#35b45a', paars: '#9350e0', oranje: '#ff8a1f',
};
// De verbogen vorm: "de rode auto"
const COLOR_ADJ = { rood: 'rode', blauw: 'blauwe', geel: 'gele', groen: 'groene', paars: 'paarse', oranje: 'oranje' };

const eye = (x, y, r = 5) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/><circle cx="${x + r * .3}" cy="${y - r * .35}" r="${r * .36}" fill="#fff"/>`;
const eyes = (y = 50, d = 15, r = 5) => eye(50 - d, y, r) + eye(50 + d, y, r);
const smile = (x, y, w = 7, h = 6) =>
  `<path d="M${x - w} ${y}q${w} ${h * 1.6} ${w * 2} 0" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`;
const blush = (y, d = 26, c = '#ff7f8f') =>
  `<g fill="${c}" opacity=".5"><ellipse cx="${50 - d}" cy="${y}" rx="6" ry="4"/><ellipse cx="${50 + d}" cy="${y}" rx="6" ry="4"/></g>`;

const ANIMALS = {
  kat: { name: 'de kat', sound: 'Miauw!', art:
    `<path d="M14 46 17 10q1-4 5-1l22 17zM86 46 83 10q-1-4-5-1L56 26z" fill="#f28c28"/>
     <path d="M21 34 22 18l12 10zM79 34 78 18 66 28z" fill="#ffc2b0"/>
     <ellipse cx="50" cy="56" rx="40" ry="35" fill="#ffa63f"/>
     <path d="M50 22v14M39 24l3 10M61 24l-3 10M11 52l10 2M89 52l-10 2M12 64l10-1M88 64l-10-1" stroke="#d96f14" stroke-width="4.5" stroke-linecap="round"/>
     <ellipse cx="42" cy="70" rx="12" ry="10" fill="#fff3e0"/><ellipse cx="58" cy="70" rx="12" ry="10" fill="#fff3e0"/>
     ${eyes(52, 17, 6)}<path d="M45 62h10l-5 6z" fill="#e8566b"/>${smile(45, 71, 5, 5)}${smile(55, 71, 5, 5)}` },
  hond: { name: 'de hond', sound: 'Woef woef!', art:
    `<ellipse cx="50" cy="52" rx="35" ry="37" fill="#d99a5e"/>
     <path d="M50 15c14 0 30 10 33 28-10 8-28 4-29-10z" fill="#fff0dc"/>
     <path d="M26 20C8 14 1 34 5 56c2 14 16 16 20 3 3-12 8-22 9-32zM74 20c18-6 25 14 21 36-2 14-16 16-20 3-3-12-8-22-9-32z" fill="#8a5230"/>
     <path d="M44 78h12v8a6 6 0 0 1-12 0z" fill="#f2637b"/>
     <ellipse cx="50" cy="69" rx="20" ry="14" fill="#fff0dc"/>${eyes(47, 14, 5.5)}
     <ellipse cx="50" cy="61" rx="8" ry="5.5" fill="${INK}"/>${smile(44, 71, 6, 5)}${smile(56, 71, 6, 5)}` },
  koe: { name: 'de koe', sound: 'Boe!', art:
    `<path d="M28 24C16 22 14 12 18 5c4 8 12 9 18 12zM72 24c12-2 14-12 10-19-4 8-12 9-18 12z" fill="#e9cf9c"/>
     <path d="M26 30C12 20 1 26 2 36c6 10 18 8 26 4zM74 30c14-10 25-4 24 6-6 10-18 8-26 4z" fill="#3c3a5a"/>
     <path d="M24 38c0-28 52-28 52 0l-3 34c-4 22-42 22-46 0z" fill="#fff"/>
     <path d="M52 17c18 0 25 10 24 24l-1 14c-14 4-24-8-23-20z" fill="#3c3a5a"/>
     <ellipse cx="50" cy="76" rx="30" ry="18" fill="#ffb3b8"/>
     <circle cx="65" cy="48" r="9" fill="#fff"/>${eyes(48, 15, 5.5)}
     <ellipse cx="39" cy="72" rx="4" ry="5" fill="#d9707e"/><ellipse cx="61" cy="72" rx="4" ry="5" fill="#d9707e"/>${smile(50, 82, 9, 5)}` },
  varken: { name: 'het varken', sound: 'Knor knor!', art:
    `<path d="M14 42C6 24 10 10 16 10c12 0 22 8 26 18zM86 42c8-18 4-32-2-32-12 0-22 8-26 18z" fill="#f07f9d"/>
     <ellipse cx="50" cy="56" rx="41" ry="36" fill="#ffadc2"/>${blush(66, 30, '#f05f85')}${eyes(48, 20, 5.5)}
     <ellipse cx="50" cy="64" rx="17" ry="12" fill="#f07f9d"/>
     <ellipse cx="44" cy="64" rx="3.4" ry="5" fill="#a83e5f"/><ellipse cx="56" cy="64" rx="3.4" ry="5" fill="#a83e5f"/>${smile(50, 80, 8, 5)}` },
  kikker: { name: 'de kikker', sound: 'Kwaak kwaak!', art:
    `<circle cx="27" cy="28" r="18" fill="#4fbb4a"/><circle cx="73" cy="28" r="18" fill="#4fbb4a"/>
     <ellipse cx="50" cy="60" rx="46" ry="32" fill="#63cf57"/><ellipse cx="50" cy="76" rx="32" ry="14" fill="#c4f09a"/>
     <circle cx="27" cy="27" r="12" fill="#fff"/><circle cx="73" cy="27" r="12" fill="#fff"/>${eye(29, 28, 7)}${eye(71, 28, 7)}
     <path d="M20 58q30 24 60 0" fill="none" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>
     <circle cx="45" cy="50" r="1.8" fill="#2f8a35"/><circle cx="55" cy="50" r="1.8" fill="#2f8a35"/>${blush(62, 37)}` },
  leeuw: { name: 'de leeuw', sound: 'Groaaar!', art:
    `<g fill="#c95f1a">${[...Array(12)].map((_, i) => `<circle cx="${50 + 35 * Math.cos(i * Math.PI / 6)}" cy="${50 + 35 * Math.sin(i * Math.PI / 6)}" r="13"/>`).join('')}<circle cx="50" cy="50" r="38"/></g>
     <circle cx="26" cy="27" r="9" fill="#ffc94d"/><circle cx="74" cy="27" r="9" fill="#ffc94d"/>
     <circle cx="50" cy="52" r="31" fill="#ffc94d"/><ellipse cx="50" cy="66" rx="16" ry="11" fill="#fff3d1"/>
     ${eyes(47, 13, 5.5)}<path d="M43 57h14l-7 8z" fill="#7a3b1c"/>${smile(44, 67, 6, 5)}${smile(56, 67, 6, 5)}` },
  konijn: { name: 'het konijn', sound: 'Snuf snuf!', art:
    `<ellipse cx="34" cy="26" rx="11" ry="25" fill="#cfc4ee" transform="rotate(-8 34 26)"/><ellipse cx="66" cy="26" rx="11" ry="25" fill="#cfc4ee" transform="rotate(8 66 26)"/>
     <ellipse cx="34" cy="27" rx="5" ry="17" fill="#ff9fb4" transform="rotate(-8 34 26)"/><ellipse cx="66" cy="27" rx="5" ry="17" fill="#ff9fb4" transform="rotate(8 66 26)"/>
     <ellipse cx="50" cy="66" rx="33" ry="30" fill="#e6defa"/>${blush(74, 23)}${eyes(61, 14, 5.5)}
     <path d="M45 79h10v8q-5 3-10 0z" fill="#fff"/><path d="M50 79v8" stroke="#b7aada" stroke-width="1.6"/>
     <path d="M45 69h10l-5 5z" fill="#f2637b"/>${smile(45, 76, 5, 4)}${smile(55, 76, 5, 4)}` },
  beer: { name: 'de beer', sound: 'Grom grom!', art:
    `<circle cx="21" cy="24" r="16" fill="#9a5b34"/><circle cx="79" cy="24" r="16" fill="#9a5b34"/>
     <circle cx="21" cy="24" r="8" fill="#e6b283"/><circle cx="79" cy="24" r="8" fill="#e6b283"/>
     <ellipse cx="50" cy="55" rx="40" ry="38" fill="#b06d41"/><ellipse cx="50" cy="68" rx="19" ry="15" fill="#f1cda4"/>
     ${eyes(48, 16, 5.5)}<ellipse cx="50" cy="61" rx="7" ry="5" fill="${INK}"/>${smile(50, 71, 8, 5)}` },
  eend: { name: 'de eend', sound: 'Kwak kwak!', art:
    `<path d="M8 50c-3 30 14 42 40 42s42-13 40-32c-2-15-16-16-26-14-20 4-38 12-54 4z" fill="#ffd22e"/>
     <circle cx="64" cy="33" r="24" fill="#ffd22e"/><path d="M60 11c-3-8 4-10 6-6 4-4 9 1 4 7z" fill="#ffd22e"/>
     <path d="M84 30c6-2 15-1 15 5s-9 9-17 8z" fill="#ff8420"/>${eye(70, 28, 5)}
     <path d="M26 62c10-4 26-4 32 4-4 14-24 16-32-4z" fill="#f2b20d"/><ellipse cx="68" cy="43" rx="6" ry="4" fill="#ff8a6b" opacity=".6"/>` },
  olifant: { name: 'de olifant', sound: 'Toeteretoet!', art:
    `<ellipse cx="20" cy="42" rx="19" ry="27" fill="#7f9bc4"/><ellipse cx="80" cy="42" rx="19" ry="27" fill="#7f9bc4"/>
     <ellipse cx="20" cy="43" rx="11" ry="18" fill="#f3b3c4"/><ellipse cx="80" cy="43" rx="11" ry="18" fill="#f3b3c4"/>
     <circle cx="50" cy="42" r="30" fill="#9db7dc"/>
     <path d="M39 50h22c-1 14 0 24 4 28 3 2 6-1 7-4l9 3c-1 11-9 17-19 15-16-3-22-20-23-42z" fill="#9db7dc"/>
     <path d="M42 62h18M43 70h17M46 78h16" stroke="#7f9bc4" stroke-width="2.6" stroke-linecap="round"/>${blush(50, 22)}${eyes(38, 14, 5.5)}` },
};
const animal = id => svg(ANIMALS[id].art);

const SHAPES = {
  cirkel: { name: 'de cirkel', d: 'M50 8a42 42 0 1 1 0 84 42 42 0 0 1 0-84z', y: 48 },
  vierkant: { name: 'het vierkant', d: 'M20 11h60q9 0 9 9v60q0 9-9 9H20q-9 0-9-9V20q0-9 9-9z', y: 48 },
  driehoek: { name: 'de driehoek', d: 'M44 13q6-10 12 0l37 66q5 11-7 11H14q-12 0-7-11z', y: 62 },
  ster: { name: 'de ster', d: 'M46 8q4-7 8 0l11 23 25 4q8 2 2 8L74 61l4 26q1 8-7 5L50 80 29 92q-8 3-7-5l4-26L8 43q-6-6 2-8l25-4z', y: 50 },
  hart: { name: 'het hart', d: 'M50 90C20 68 6 52 6 34 6 10 38 4 50 26 62 4 94 10 94 34c0 18-14 34-44 56z', y: 44 },
  ruit: { name: 'de ruit', d: 'M45 8q5-6 10 0l33 37q4 5 0 10L55 92q-5 6-10 0L12 55q-4-5 0-10z', y: 47 },
};
const shape = (id, color) => svg(`<path d="${SHAPES[id].d}" fill="${color}"/>
  <path d="${SHAPES[id].d}" fill="none" stroke="#fff" stroke-width="3.5" opacity=".45" transform="translate(9 9) scale(.82)"/>
  ${eyes(SHAPES[id].y, 12, 5.5)}${smile(50, SHAPES[id].y + 10, 7, 6)}`);

const car = c => svg(`<path d="M24 48 33 28q2-5 8-5h20q5 0 8 4l14 21z" fill="${c}"/>
  <path d="M33 46l7-14q1-2 4-2h5v16zM54 46V30h6q3 0 5 3l9 13z" fill="#d9f2ff"/>
  <path d="M6 54q0-9 10-9h66q12 2 12 14v10q0 5-5 5H11q-5 0-5-5z" fill="${c}"/>
  <path d="M6 63h88v6q0 5-5 5H11q-5 0-5-5z" fill="#000" opacity=".16"/><path d="M86 52h7q1 3 1 7h-8z" fill="#fff6c2"/>
  <g fill="${INK}"><circle cx="28" cy="74" r="12"/><circle cx="72" cy="74" r="12"/></g>
  <g fill="#fff"><circle cx="28" cy="74" r="5"/><circle cx="72" cy="74" r="5"/></g>`);
const garage = c => svg(`<path d="M12 40h76v56H12z" fill="${c}"/><path d="M12 40h76v10H12z" fill="#000" opacity=".14"/>
  <path d="M50 4 98 38q2 6-5 6H7q-7 0-5-6z" fill="${c}"/><path d="M50 4 98 38q2 6-5 6H50z" fill="#000" opacity=".16"/>
  <path d="M20 96V58q0-6 6-6h48q6 0 6 6v38z" fill="#33335a"/><circle cx="50" cy="28" r="7" fill="#fff"/>`);
const ring = c => `<span class="ring" style="--c:${c}"></span>`;
const balloon = c => svg(`<path d="M50 116q-10 12 0 22t0 22" fill="none" stroke="#fff" stroke-width="3" opacity=".8"/>
  <path d="M42 118 50 104l8 14z" fill="${c}"/><ellipse cx="50" cy="56" rx="44" ry="52" fill="${c}"/>
  <path d="M84 24c14 30 8 68-26 83 20-20 30-50 26-83z" fill="#000" opacity=".12"/><ellipse cx="31" cy="34" rx="9" ry="15" fill="#fff" opacity=".55" transform="rotate(24 31 34)"/>`, '0 0 100 164');

const THINGS = {
  appel: ['appel', 'appels', svg(`<path d="M50 30C30 14 8 28 10 56c2 26 22 42 40 34 18 8 38-8 40-34 2-28-20-42-40-26z" fill="#ef4444"/><path d="M50 30q-2-14 6-22" fill="none" stroke="#7a4a26" stroke-width="6" stroke-linecap="round"/><path d="M57 20c6-14 20-14 26-10-4 12-16 16-26 10z" fill="#35b45a"/><ellipse cx="27" cy="48" rx="6" ry="11" fill="#fff" opacity=".45" transform="rotate(18 27 48)"/>`)],
  vis: ['vis', 'vissen', svg(`<path d="M72 50 96 26q4 24 0 48z" fill="#ff8a1f"/><path d="M36 26q14-18 26 2zM40 76q12 12 20-2z" fill="#ff8a1f"/><ellipse cx="42" cy="51" rx="38" ry="27" fill="#ffab3d"/><path d="M44 25q12 26 0 52h12q10-26 0-50z" fill="#fff"/>${eye(24, 45, 6)}${smile(17, 57, 5, 4)}`)],
  bloem: ['bloem', 'bloemen', svg(`<path d="M50 50v46M50 84q18-2 22-16-20 0-22 16" stroke="#2f9a4c" stroke-width="6" fill="#35b45a" stroke-linecap="round"/>${[0, 72, 144, 216, 288].map(a => `<circle cx="50" cy="19" r="15" fill="#ff6fae" transform="rotate(${a} 50 38)"/>`).join('')}<circle cx="50" cy="38" r="13" fill="#ffd22e"/>${eye(45, 36, 2.6)}${eye(55, 36, 2.6)}${smile(50, 41, 4, 3)}`)],
  auto: ['auto', "auto's", car(COLORS.blauw)],
  eend: ['eend', 'eenden', animal('eend')],
  ster: ['ster', 'sterren', shape('ster', COLORS.geel)],
};

// Moppie, het figuurtje van de app
const moppie = (cls = '') => svg(`
  <ellipse cx="100" cy="222" rx="66" ry="8" fill="${INK}" opacity=".16"/>
  <path d="M100 42C96 28 100 18 104 12" stroke="#2f9a4c" stroke-width="7" fill="none" stroke-linecap="round"/>
  <path d="M103 18C112-2 134 0 142 6c-6 18-24 24-39 12z" fill="#46c168"/><path d="M102 22C92 8 76 10 70 16c6 14 20 16 32 6z" fill="#35a955"/>
  <g fill="#e8503a"><ellipse cx="68" cy="212" rx="23" ry="13"/><ellipse cx="132" cy="212" rx="23" ry="13"/></g>
  <g class="arm"><path d="M168 122q26-8 24-38" stroke="#ff6d52" stroke-width="21" fill="none" stroke-linecap="round"/></g>
  <path d="M32 126q-24 10-20 36" stroke="#e8503a" stroke-width="21" fill="none" stroke-linecap="round"/>
  <path d="M100 36c46 0 76 34 78 88 2 60-30 88-78 88s-80-28-78-88c2-54 32-88 78-88z" fill="#ff7a5c"/>
  <path d="M150 56c18 16 27 40 28 68 2 60-30 88-78 88-24 0-44-7-58-21 70 14 118-38 108-135z" fill="#e8503a" opacity=".45"/>
  <ellipse cx="96" cy="166" rx="44" ry="36" fill="#ffd9b8"/>
  <circle cx="72" cy="96" r="23" fill="#fff"/><circle cx="126" cy="96" r="23" fill="#fff"/>
  <g class="look">${eye(76, 98, 13)}${eye(122, 98, 13)}</g>
  <path d="M80 126q19 26 40 0z" fill="#7d1f35"/><path d="M90 136q10-6 20 0-10 9-20 0z" fill="#ff8fa3"/>
  <g fill="#ff4f6d" opacity=".45"><ellipse cx="46" cy="122" rx="11" ry="7"/><ellipse cx="152" cy="122" rx="11" ry="7"/></g>`, '0 0 204 232', 'moppie ' + cls);

// Vierkante prent voor de puzzel (400x400). Elke hoek heeft iets herkenbaars.
const SCENES = [
  a => `<path fill="#8fdcff" d="M0 0h400v400H0z"/><circle cx="66" cy="66" r="40" fill="#ffd22e"/><g fill="#fff"><circle cx="300" cy="66" r="26"/><circle cx="332" cy="58" r="34"/><circle cx="364" cy="70" r="22"/></g><path fill="#a8e36b" d="M0 240q120-70 220-20t180-30v210H0z"/><path fill="#63bf4b" d="M0 330q140-50 400 0v70H0z"/><g fill="#ff6fae"><circle cx="50" cy="350" r="16"/><circle cx="94" cy="376" r="13"/></g><g fill="#ffd22e"><circle cx="50" cy="350" r="6"/><circle cx="94" cy="376" r="5"/></g><g fill="#ef4444"><circle cx="350" cy="356" r="18"/><circle cx="316" cy="378" r="14"/></g>${a}`,
  a => `<path fill="#4154b8" d="M0 0h400v400H0z"/><circle cx="330" cy="70" r="42" fill="#fff3b8"/><circle cx="312" cy="58" r="36" fill="#4154b8"/><g fill="#fff3b8"><circle cx="50" cy="50" r="8"/><circle cx="110" cy="90" r="5"/><circle cx="40" cy="140" r="6"/><circle cx="180" cy="36" r="6"/></g><path fill="#7a63d1" d="M0 260q100-80 200-20t200-20v180H0z"/><path fill="#4b3a9e" d="M0 340q200-50 400 10v50H0z"/><path fill="#35b45a" d="M10 380 44 290l34 90z"/><path fill="#ff8a1f" d="M310 340h70v50h-70z"/><path fill="#ef4444" d="M300 344l45-40 45 40z"/>${a}`,
  a => `<path fill="#ffd38a" d="M0 0h400v400H0z"/><path fill="#ff9e6b" d="M0 0h400v90Q200 150 0 80z"/><circle cx="330" cy="80" r="44" fill="#fff6c2"/><path fill="#2fb3c9" d="M0 230h400v170H0z"/><path fill="#ffe7b0" d="M0 330q180-60 400 0v70H0z"/><path fill="#8a5230" d="M44 90h20l14 240H46z"/><g fill="#35b45a"><ellipse cx="86" cy="82" rx="52" ry="18" transform="rotate(18 86 82)"/><ellipse cx="24" cy="86" rx="46" ry="18" transform="rotate(-24 24 86)"/></g><path fill="#ef4444" d="M320 370a34 34 0 0 1 68 0z"/>${a}`,
];
const scene = (i, id) => SCENES[i % SCENES.length](`<g transform="translate(90 120) scale(2.3)">${ANIMALS[id].art}</g>`);

const ICONS = {
  home: '<path d="M12 48 50 14l38 34v34q0 6-6 6H62V62H38v26H18q-6 0-6-6z" fill="currentColor"/>',
  speaker: '<path d="M10 38h20l26-22v68L30 62H10z" fill="currentColor"/><path d="M68 34q14 16 0 32M80 22q24 28 0 56" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round"/>',
  again: '<path d="M80 50a31 31 0 1 1-10-23" fill="none" stroke="currentColor" stroke-width="12" stroke-linecap="round"/><path d="M58 32h30V4z" fill="currentColor"/>',
  parent: '<circle cx="36" cy="28" r="17" fill="currentColor"/><circle cx="74" cy="44" r="12" fill="currentColor"/><path d="M6 90q0-38 30-38 18 0 26 14 26-6 32 24z" fill="currentColor"/>',
  close: '<path d="M22 22l56 56M78 22 22 78" stroke="currentColor" stroke-width="14" stroke-linecap="round"/>',
  trash: '<path d="M22 34h56l-6 50q-1 6-7 6H35q-6 0-7-6zM16 20h22l4-8h16l4 8h22v8H16z" fill="currentColor"/>',
  undo: '<path d="M30 40h30a22 22 0 0 1 0 44H36" fill="none" stroke="currentColor" stroke-width="12" stroke-linecap="round"/><path d="M38 14v52L8 40z" fill="currentColor"/>',
};
const icon = n => svg(ICONS[n]);
