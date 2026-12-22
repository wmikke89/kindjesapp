// Bewaard op dit apparaat; er gaat niets naar internet.
const settings = { stickers: [], level: 1, sound: true, voice: true };
try { Object.assign(settings, JSON.parse(localStorage.getItem('moppie'))); } catch { /* begin opnieuw */ }
if (!Array.isArray(settings.stickers)) settings.stickers = [];
