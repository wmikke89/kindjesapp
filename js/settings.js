// Bewaard op dit apparaat; er gaat niets naar internet.
const newKid = (o = {}) => ({ id: Math.random().toString(36).slice(2), name: '', face: 'kat', level: 1, stickers: [], wins: 0, wear: {}, scenes: {}, colored: {}, hidden: [], play: { day: '', sec: 0 }, ...o });

const settings = { sound: true, voice: true, limit: 0, season: 'auto', kids: [], active: '' };
try {
  const old = JSON.parse(localStorage.getItem('moppie')) || {};
  for (const k of Object.keys(settings)) if (k in old) settings[k] = old[k];
  // De eerste versie had nog geen profielen: neem de gespaarde stickers en het niveau mee.
  if (!Array.isArray(settings.kids)) settings.kids = [];
  if (!settings.kids.length && Array.isArray(old.stickers)) settings.kids = [{ level: old.level || 1, stickers: old.stickers, wins: old.stickers.length }];
} catch { /* begin opnieuw */ }
settings.kids = settings.kids.length ? settings.kids.map(newKid) : [newKid()];

let kid = settings.kids.find(k => k.id === settings.active) || settings.kids[0];
const save = () => { settings.active = kid.id; try { localStorage.setItem('moppie', JSON.stringify(settings)); } catch { /* privémodus */ } };
