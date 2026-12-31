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
  schaap: { name: 'het schaap', sound: 'Bèèè!', art:
    `<g fill="#fff">${[...Array(10)].map((_, i) => `<circle cx="${50 + 31 * Math.cos(i * Math.PI / 5)}" cy="${48 + 30 * Math.sin(i * Math.PI / 5)}" r="15"/>`).join('')}<circle cx="50" cy="48" r="32"/></g>
     <path d="M26 46C10 38 2 46 4 56c8 8 18 6 24-2zM74 46c16-8 24 0 22 10-8 8-18 6-24-2z" fill="#6d6488"/>
     <path d="M28 44q22-16 44 0v22q-4 24-22 24T28 66z" fill="#8a80a8"/><g fill="#fff"><circle cx="38" cy="36" r="10"/><circle cx="50" cy="32" r="11"/><circle cx="62" cy="36" r="10"/></g>
     ${eyes(58, 11, 5)}<path d="M45 72h10l-5 5z" fill="${INK}"/>${smile(50, 79, 6, 4)}` },
  muis: { name: 'de muis', sound: 'Piep piep!', art:
    `<circle cx="22" cy="28" r="21" fill="#a9adc4"/><circle cx="78" cy="28" r="21" fill="#a9adc4"/><circle cx="22" cy="28" r="12" fill="#ffb3c6"/><circle cx="78" cy="28" r="12" fill="#ffb3c6"/>
     <path d="M50 24c26 0 36 18 34 34-3 20-22 34-34 36-12-2-31-16-34-36-2-16 8-34 34-34z" fill="#c3c7da"/>${eyes(54, 15, 6)}${blush(68, 22)}
     <path d="M28 72 6 68M28 77 8 82M72 72l22-4M72 77l20 5" stroke="${INK}" stroke-width="2" stroke-linecap="round"/><circle cx="50" cy="76" r="6.5" fill="#f2637b"/>${smile(50, 84, 5, 3)}` },
  uil: { name: 'de uil', sound: 'Oehoe!', art:
    `<path d="M14 6q14 10 36 10T86 6q8 20 4 46c0 26-16 42-40 42S10 78 10 52Q6 26 14 6z" fill="#8c5a3c"/><path d="M28 62q22-12 44 0 2 26-22 28-24-2-22-28z" fill="#e6c199"/>
     <path d="M36 72q4 5 8 0M56 72q4 5 8 0M46 80q4 5 8 0" stroke="#8c5a3c" stroke-width="3" fill="none" stroke-linecap="round"/>
     <circle cx="33" cy="40" r="18" fill="#fff"/><circle cx="67" cy="40" r="18" fill="#fff"/>${eye(35, 41, 9)}${eye(65, 41, 9)}<path d="M43 50h14l-7 13z" fill="#ffa51f"/>` },
  pinguin: { name: 'de pinguïn', sound: 'Kwèk kwèk!', art:
    `<g fill="#ff8a1f"><ellipse cx="36" cy="92" rx="14" ry="6"/><ellipse cx="64" cy="92" rx="14" ry="6"/></g><path d="M20 48Q0 62 6 78q12-2 18-14zM80 48q20 14 14 30-12-2-18-14z" fill="#2c3a66"/>
     <path d="M50 4c24 0 32 20 33 44 1 30-10 44-33 44S16 78 17 48C18 24 26 4 50 4z" fill="#3b4c80"/>
     <path d="M50 34c-4-14-24-12-24 6 0 6 2 8 2 14-2 22 6 34 22 34s24-12 22-34c0-6 2-8 2-14 0-18-20-20-24-6z" fill="#fff"/>${eyes(40, 11, 5)}${blush(54, 17)}<path d="M41 48h18l-9 11z" fill="#ff8a1f"/>` },
};
const animal = id => svg(ANIMALS[id].art);

const SHAPES = {
  cirkel: { name: 'de cirkel', d: 'M50 8a42 42 0 1 1 0 84 42 42 0 0 1 0-84z', y: 48 },
  vierkant: { name: 'het vierkant', d: 'M20 11h60q9 0 9 9v60q0 9-9 9H20q-9 0-9-9V20q0-9 9-9z', y: 48 },
  driehoek: { name: 'de driehoek', d: 'M44 13q6-10 12 0l37 66q5 11-7 11H14q-12 0-7-11z', y: 62 },
  ster: { name: 'de ster', d: 'M46 8q4-7 8 0l11 23 25 4q8 2 2 8L74 61l4 26q1 8-7 5L50 80 29 92q-8 3-7-5l4-26L8 43q-6-6 2-8l25-4z', y: 50 },
  hart: { name: 'het hart', d: 'M50 90C20 68 6 52 6 34 6 10 38 4 50 26 62 4 94 10 94 34c0 18-14 34-44 56z', y: 44 },
  ruit: { name: 'de ruit', d: 'M45 8q5-6 10 0l33 37q4 5 0 10L55 92q-5 6-10 0L12 55q-4-5 0-10z', y: 47 },
  maan: { name: 'de maan', d: 'M66 6A45 45 0 1 0 92 74 38 38 0 0 1 66 6z', y: 56, x: 34, e: 10 },
  wolk: { name: 'de wolk', d: 'M26 82a22 22 0 0 1-4-43 28 28 0 0 1 53-6 25 25 0 0 1 1 49z', y: 54 },
  druppel: { name: 'de druppel', d: 'M46 7q4-6 8 0c14 20 28 34 28 53a32 32 0 0 1-64 0C18 41 32 27 46 7z', y: 56 },
};
const shape = (id, color) => svg(`<path d="${SHAPES[id].d}" fill="${color}"/>
  ${id === 'maan' ? '' : `<path d="${SHAPES[id].d}" fill="none" stroke="#fff" stroke-width="3.5" opacity=".45" transform="translate(9 9) scale(.82)"/>`}
  <g transform="translate(${(SHAPES[id].x || 50) - 50} 0)">${eyes(SHAPES[id].y, SHAPES[id].e || 12, 5.5)}${smile(50, SHAPES[id].y + 10, 7, 6)}</g>`);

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

// Kleren voor Moppie, getekend op zijn eigen maat. need = aantal uitgespeelde spelletjes.
const STAR5 = SHAPES.ster.d;
const feet = f => f(68) + f(132);
const WEAR = [
  { id: 'feest', slot: 'hoed', name: 'de feesthoed', need: 0, art: '<path d="M100-30 64 48q36 14 72 0z" fill="#2f7df6"/><path d="M89-6l24 8 6 14-38-8zM74 26l54 10 5 12q-10 4-22 5l-43-13z" fill="#ffcb1f"/><circle cx="100" cy="-30" r="12" fill="#ff6fae"/>' },
  { id: 'pet', slot: 'hoed', name: 'de pet', need: 1, art: '<path d="M128 42q56-4 66 16-34 10-72 2z" fill="#b92c2c"/><path d="M40 54c0-66 120-66 120 0q-60 12-120 0z" fill="#ef4444"/><circle cx="100" cy="6" r="7" fill="#b92c2c"/><path d="M100 6q-22 20-20 53M100 6q22 20 20 53" stroke="#b92c2c" stroke-width="3" fill="none"/>' },
  { id: 'stro', slot: 'hoed', name: 'de strohoed', need: 3, art: '<ellipse cx="100" cy="50" rx="92" ry="15" fill="#e3ad3c"/><path d="M54 46c0-62 92-62 92 0-26 10-66 10-92 0z" fill="#ffd36b"/><path d="M54 34q46 16 92 0v13q-46 14-92 0z" fill="#ef4444"/>' },
  { id: 'kroon', slot: 'hoed', name: 'de kroon', need: 6, art: '<path d="M48 50 40-6l30 24 30-36 30 36 30-24-8 56q-52 14-104 0z" fill="#ffcb1f"/><path d="M47 40q53 15 106 0l-1 10q-52 14-104 0z" fill="#e09a12"/><circle cx="40" cy="-6" r="7" fill="#ef4444"/><circle cx="100" cy="-18" r="8" fill="#2f7df6"/><circle cx="160" cy="-6" r="7" fill="#35b45a"/><circle cx="100" cy="28" r="8" fill="#ff6fae"/>' },
  { id: 'piraat', slot: 'hoed', name: 'de piratenhoed', need: 10, art: `<path d="M12 48C22-26 178-26 188 48 140 28 60 28 12 48z" fill="${INK}"/><path d="M12 48C60 28 140 28 188 48l-4 8C140 36 60 36 16 56z" fill="#ffcb1f"/><circle cx="100" cy="8" r="13" fill="#fff"/><path d="M93 16h14v10H93z" fill="#fff"/><circle cx="95" cy="8" r="3.5" fill="${INK}"/><circle cx="105" cy="8" r="3.5" fill="${INK}"/>` },
  { id: 'brandweer', slot: 'hoed', name: 'de brandweerhelm', need: 14, art: '<path d="M22 52q78-26 156 0l-4 9Q100 40 26 61z" fill="#b92c2c"/><path d="M44 48c0-68 112-68 112 0-34-12-78-12-112 0z" fill="#ef4444"/><path d="M92-6h16v46H92z" fill="#b92c2c"/><path d="M82 8h36v18q-4 14-18 18-14-4-18-18z" fill="#ffcb1f"/>' },
  { id: 'tover', slot: 'hoed', name: 'de toverhoed', need: 18, art: `<ellipse cx="100" cy="50" rx="82" ry="14" fill="#6b35b8"/><path d="M56 48Q84 20 90-34q34 6 26 24 20 30 28 58-44 14-88 0z" fill="#9350e0"/><g fill="#ffcb1f"><path transform="translate(76 14) scale(.24)" d="${STAR5}"/><path transform="translate(106 22) scale(.18)" d="${STAR5}"/><path transform="translate(94-12) scale(.16)" d="${STAR5}"/></g>` },
  { id: 'muts', slot: 'hoed', name: 'de wintermuts', need: 22, art: '<path d="M44 46c0-66 112-66 112 0z" fill="#17a2a2"/><path d="M52 18q48-16 96 0l5 12Q100 14 47 30z" fill="#fff"/><rect x="36" y="38" width="128" height="21" rx="10" fill="#0d7a7a"/><circle cx="100" cy="-8" r="15" fill="#fff"/>' },
  { id: 'rond', slot: 'bril', name: 'de ronde bril', need: 0, art: '<g fill="#fff" fill-opacity=".15" stroke="#2f7df6" stroke-width="7"><circle cx="72" cy="96" r="25"/><circle cx="126" cy="96" r="25"/><path d="M96 92q3-3 6 0" fill="none"/></g>' },
  { id: 'zon', slot: 'bril', name: 'de zonnebril', need: 4, art: `<path d="M42 78h114v14q-4 28-30 28-22 0-26-26h-4q-4 26-26 26-24 0-28-28z" fill="${INK}"/><path d="M56 86h14l-10 20q-6-8-4-20zM110 86h14l-10 20q-6-8-4-20z" fill="#fff" opacity=".35"/>` },
  { id: 'sterren', slot: 'bril', name: 'de sterrenbril', need: 9, art: `<g fill="#fff" fill-opacity=".2" stroke="#ff4f9a" stroke-width="11" stroke-linejoin="round"><path transform="translate(38 61) scale(.68)" d="${STAR5}"/><path transform="translate(92 61) scale(.68)" d="${STAR5}"/></g>` },
  { id: 'duik', slot: 'bril', name: 'de duikbril', need: 15, art: '<path d="M24 88h152v14H24z" fill="#1c5fc4"/><path d="M58 68h82q20 0 20 24v8q0 24-22 24-16 0-22-12-17-8-34 0-6 12-22 12-22 0-22-24v-8q0-24 20-24z" fill="#8fe0ff" fill-opacity=".45" stroke="#ffcb1f" stroke-width="8"/>' },
  { id: 'laars', slot: 'voeten', name: 'de regenlaarzen', need: 0, art: feet(x => `<path d="M${x - 17} 184h34v24q14 2 14 18h-48z" fill="#ffcb1f"/><path d="M${x - 17} 184h34v8h-34zM${x - 17} 220h48v7h-48z" fill="#e09a12"/>`) },
  { id: 'gym', slot: 'voeten', name: 'de gympen', need: 5, art: feet(x => `<path d="M${x - 22} 198q20-10 28 2 24 2 24 20h-52z" fill="#2f7df6"/><path d="M${x - 24} 217h56q0 10-8 10h-40q-8 0-8-10z" fill="#fff"/><path d="M${x + 2} 203l8 6M${x + 9} 200l7 7" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`) },
  { id: 'slof', slot: 'voeten', name: 'de konijnensloffen', need: 12, art: feet(x => `<ellipse cx="${x - 9}" cy="190" rx="6" ry="15" fill="#ff9fc4" transform="rotate(-14 ${x - 9} 190)"/><ellipse cx="${x + 9}" cy="190" rx="6" ry="15" fill="#ff9fc4" transform="rotate(14 ${x + 9} 190)"/><ellipse cx="${x}" cy="213" rx="27" ry="15" fill="#ffc4dc"/>${eye(x - 8, 210, 3)}${eye(x + 8, 210, 3)}<circle cx="${x}" cy="216" r="3" fill="#ff4f6d"/>`) },
  { id: 'sjaal', slot: 'extra', name: 'de sjaal', need: 2, art: '<path d="M130 156h26l8 50h-30z" fill="#239347"/><path d="M22 144q78 32 156 0l1 20q-79 34-158 0z" fill="#35b45a"/><path d="M50 153l-1 20M80 159v21M112 160v20M144 155l2 19" stroke="#ffcb1f" stroke-width="7"/>' },
  { id: 'strik', slot: 'extra', name: 'de vlinderstrik', need: 7, art: '<path d="M98 158 66 142q-8 16 0 32zM98 158l32-16q8 16 0 32z" fill="#9350e0"/><circle cx="98" cy="158" r="9" fill="#6b35b8"/>' },
  { id: 'medaille', slot: 'extra', name: 'de medaille', need: 11, art: `<path d="M58 146 98 184l40-38" stroke="#2f7df6" stroke-width="10" fill="none"/><circle cx="98" cy="186" r="19" fill="#ffcb1f" stroke="#e09a12" stroke-width="4"/><path transform="translate(86 174) scale(.24)" d="${STAR5}" fill="#fff"/>` },
  { id: 'cape', slot: 'extra', name: 'de heldencape', need: 20, back: '<path d="M46 118-6 216q104 24 212 0L154 118z" fill="#ef4444"/><path d="M46 118-6 216q20 5 42 8z" fill="#b92c2c"/>', art: '<path d="M26 146q72 26 146 0v10q-74 28-147 0z" fill="#ef4444"/><circle cx="98" cy="166" r="10" fill="#ffcb1f"/>' },
];
const WEARBOX = { hoed: '0 -50 200 116', bril: '14 56 170 80', voeten: '30 170 144 62', extra: '10 112 180 100' };

// Moppie, het figuurtje van de app
function moppie({ wear = {}, asleep = false, mouth = '', cls = '' } = {}) {
  const on = Object.values(wear).map(id => WEAR.find(w => w.id === id)).filter(Boolean);
  const part = slot => on.filter(w => w.slot === slot).map(w => w.art).join('');
  const shut = x => `<path d="M${x - 17} 98q17 14 34 0" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  return svg(`
  <ellipse cx="100" cy="222" rx="66" ry="8" fill="${INK}" opacity=".16"/>${on.map(w => w.back || '').join('')}
  ${wear.hoed ? '' : `<path d="M100 42C96 28 100 18 104 12" stroke="#2f9a4c" stroke-width="7" fill="none" stroke-linecap="round"/>
  <path d="M103 18C112-2 134 0 142 6c-6 18-24 24-39 12z" fill="#46c168"/><path d="M102 22C92 8 76 10 70 16c6 14 20 16 32 6z" fill="#35a955"/>`}
  <g fill="#e8503a"><ellipse cx="68" cy="212" rx="23" ry="13"/><ellipse cx="132" cy="212" rx="23" ry="13"/></g>
  <g class="${asleep ? '' : 'arm'}"><path d="${asleep ? 'M166 128q26 10 20 36' : 'M168 122q26-8 24-38'}" stroke="#ff6d52" stroke-width="21" fill="none" stroke-linecap="round"/></g>
  <path d="M32 126q-24 10-20 36" stroke="#e8503a" stroke-width="21" fill="none" stroke-linecap="round"/>
  <path d="M100 36c46 0 76 34 78 88 2 60-30 88-78 88s-80-28-78-88c2-54 32-88 78-88z" fill="#ff7a5c"/>
  <path d="M150 56c18 16 27 40 28 68 2 60-30 88-78 88-24 0-44-7-58-21 70 14 118-38 108-135z" fill="#e8503a" opacity=".45"/>
  <ellipse cx="96" cy="166" rx="44" ry="36" fill="#ffd9b8"/>
  ${asleep ? shut(72) + shut(126) : `<circle cx="72" cy="96" r="23" fill="#fff"/><circle cx="126" cy="96" r="23" fill="#fff"/>${eye(76, 98, 13)}${eye(122, 98, 13)}`}
  ${asleep ? '<ellipse cx="99" cy="131" rx="8" ry="9" fill="#7d1f35"/>' : mouth === 'open'
    ? '<ellipse cx="99" cy="137" rx="24" ry="19" fill="#7d1f35"/><ellipse cx="99" cy="147" rx="14" ry="8" fill="#ff8fa3"/>'
    : '<path d="M80 126q19 26 40 0z" fill="#7d1f35"/><path d="M90 136q10-6 20 0-10 9-20 0z" fill="#ff8fa3"/>'}
  <g fill="#ff4f6d" opacity=".45"><ellipse cx="46" cy="122" rx="11" ry="7"/><ellipse cx="152" cy="122" rx="11" ry="7"/></g>
  ${part('extra')}${part('bril')}${part('voeten')}${part('hoed')}`, '0 0 204 232', 'moppie ' + cls);
}

// Vierkante prent voor de puzzel (400x400). Elke hoek heeft iets herkenbaars.
const SCENES = [
  a => `<path fill="#8fdcff" d="M0 0h400v400H0z"/><circle cx="66" cy="66" r="40" fill="#ffd22e"/><g fill="#fff"><circle cx="300" cy="66" r="26"/><circle cx="332" cy="58" r="34"/><circle cx="364" cy="70" r="22"/></g><path fill="#a8e36b" d="M0 240q120-70 220-20t180-30v210H0z"/><path fill="#63bf4b" d="M0 330q140-50 400 0v70H0z"/><g fill="#ff6fae"><circle cx="50" cy="350" r="16"/><circle cx="94" cy="376" r="13"/></g><g fill="#ffd22e"><circle cx="50" cy="350" r="6"/><circle cx="94" cy="376" r="5"/></g><g fill="#ef4444"><circle cx="350" cy="356" r="18"/><circle cx="316" cy="378" r="14"/></g>${a}`,
  a => `<path fill="#4154b8" d="M0 0h400v400H0z"/><circle cx="330" cy="70" r="42" fill="#fff3b8"/><circle cx="312" cy="58" r="36" fill="#4154b8"/><g fill="#fff3b8"><circle cx="50" cy="50" r="8"/><circle cx="110" cy="90" r="5"/><circle cx="40" cy="140" r="6"/><circle cx="180" cy="36" r="6"/></g><path fill="#7a63d1" d="M0 260q100-80 200-20t200-20v180H0z"/><path fill="#4b3a9e" d="M0 340q200-50 400 10v50H0z"/><path fill="#35b45a" d="M10 380 44 290l34 90z"/><path fill="#ff8a1f" d="M310 340h70v50h-70z"/><path fill="#ef4444" d="M300 344l45-40 45 40z"/>${a}`,
  a => `<path fill="#ffd38a" d="M0 0h400v400H0z"/><path fill="#ff9e6b" d="M0 0h400v90Q200 150 0 80z"/><circle cx="330" cy="80" r="44" fill="#fff6c2"/><path fill="#2fb3c9" d="M0 230h400v170H0z"/><path fill="#ffe7b0" d="M0 330q180-60 400 0v70H0z"/><path fill="#8a5230" d="M44 90h20l14 240H46z"/><g fill="#35b45a"><ellipse cx="86" cy="82" rx="52" ry="18" transform="rotate(18 86 82)"/><ellipse cx="24" cy="86" rx="46" ry="18" transform="rotate(-24 24 86)"/></g><path fill="#ef4444" d="M320 370a34 34 0 0 1 68 0z"/>${a}`,
];
const scene = (i, id) => SCENES[i % SCENES.length](`<g transform="translate(90 120) scale(2.3)">${ANIMALS[id].art}</g>`);

const ICONS = {
  share: '<path d="M34 40H20v50h60V40H66" fill="none" stroke="currentColor" stroke-width="8" stroke-linejoin="round"/><path d="M50 64V12M32 28l18-18 18 18" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>',
  plus: '<rect x="12" y="12" width="76" height="76" rx="18" fill="none" stroke="currentColor" stroke-width="8"/><path d="M50 32v36M32 50h36" stroke="currentColor" stroke-width="8" stroke-linecap="round"/>',
  dots: '<g fill="currentColor"><circle cx="50" cy="18" r="9"/><circle cx="50" cy="50" r="9"/><circle cx="50" cy="82" r="9"/></g>',
  mirror: '<path d="M50 6v88" stroke="currentColor" stroke-width="6" stroke-dasharray="10 8"/><path d="M40 22v56L6 78zM60 22v56l34 0z" fill="currentColor"/>',
  page: '<path d="M18 6h42l24 24v58q0 6-6 6H18q-6 0-6-6V12q0-6 6-6z" fill="currentColor"/><path d="M48 40v36M30 58h36" stroke="#fff" stroke-width="9" stroke-linecap="round"/>',
  frame: '<path fill-rule="evenodd" d="M8 12h84v76H8zM20 24v52h60V24z" fill="currentColor"/><path d="M22 74l20-28 14 16 9-10 13 22z" fill="currentColor"/><circle cx="64" cy="38" r="7" fill="currentColor"/>',
  puzzle: '<path d="M10 24q0-8 8-8h20q-6-14 8-14t8 14h20q8 0 8 8v18q16-6 16 8t-16 8v24q0 8-8 8H18q-8 0-8-8z" fill="currentColor"/>',
  back: '<path d="M66 14 28 50l38 36" fill="none" stroke="currentColor" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>',
  check: '<path d="M16 54l24 24 46-54" fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>',
  rec: '<circle cx="50" cy="50" r="32" fill="#ef4444"/>',
  stop: '<rect x="22" y="22" width="56" height="56" rx="8" fill="currentColor"/>',
  play: '<path d="M26 12 86 50 26 88z" fill="currentColor"/>',
  brush: '<path d="M88 8q8 6 0 16L54 64 38 50 74 12q8-8 14-4z" fill="currentColor"/><path d="M34 54l16 14q0 26-42 24 14-8 12-22 2-14 14-16z" fill="currentColor"/>',
  next: '<path d="M34 14 72 50 34 86" fill="none" stroke="currentColor" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>',
  lock: '<path d="M30 46V32a20 20 0 0 1 40 0v14" fill="none" stroke="currentColor" stroke-width="10"/><rect x="18" y="44" width="64" height="46" rx="10" fill="currentColor"/>',
  song: '<path d="M36 74V20l46-10v54" fill="none" stroke="currentColor" stroke-width="9"/><ellipse cx="25" cy="76" rx="15" ry="12" fill="currentColor"/><ellipse cx="71" cy="66" rx="15" ry="12" fill="currentColor"/>',
  home: '<path d="M12 48 50 14l38 34v34q0 6-6 6H62V62H38v26H18q-6 0-6-6z" fill="currentColor"/>',
  speaker: '<path d="M10 38h20l26-22v68L30 62H10z" fill="currentColor"/><path d="M68 34q14 16 0 32M80 22q24 28 0 56" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round"/>',
  again: '<path d="M80 50a31 31 0 1 1-10-23" fill="none" stroke="currentColor" stroke-width="12" stroke-linecap="round"/><path d="M58 32h30V4z" fill="currentColor"/>',
  parent: '<circle cx="36" cy="28" r="17" fill="currentColor"/><circle cx="74" cy="44" r="12" fill="currentColor"/><path d="M6 90q0-38 30-38 18 0 26 14 26-6 32 24z" fill="currentColor"/>',
  close: '<path d="M22 22l56 56M78 22 22 78" stroke="currentColor" stroke-width="14" stroke-linecap="round"/>',
  trash: '<path d="M22 34h56l-6 50q-1 6-7 6H35q-6 0-7-6zM16 20h22l4-8h16l4 8h22v8H16z" fill="currentColor"/>',
  undo: '<path d="M30 40h30a22 22 0 0 1 0 44H36" fill="none" stroke="currentColor" stroke-width="12" stroke-linecap="round"/><path d="M38 14v52L8 40z" fill="currentColor"/>',
};
const icon = n => svg(ICONS[n]);
