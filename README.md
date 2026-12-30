# Spelen met Moppie

Leerspelletjes voor peuters en kleuters (1 tot 5 jaar), in het Nederlands. Geen reclame, geen aankopen, geen accounts.

**Spelletjes:** vormen, kleuren, schaduw, toren, puzzel, memory, ballonnen, tellen, dieren, tekenen, kleurplaat, muziek, verzorgen, aankleden, trein, letters, stickers plakken en een spel dat bij het seizoen past. Een uitgespeeld spel levert een sticker op, en soms nieuwe kleren voor Moppie.

**Voor ouders:** de knop rechtsboven (achter een som) heeft een profiel per kind (naam, dier, niveau), de speeltijd per dag, het seizoen, geluid en de voorleesstem. Alles staat in `localStorage` op het apparaat.

## Draaien

Er is geen build-stap. Open `index.html`, of start een server om ook installeren en offline spelen te proberen:

    python3 -m http.server 8000

Zet de map op een https-adres (bijvoorbeeld GitHub Pages) en kies op telefoon of tablet "Zet op beginscherm".

## Opbouw

- `js/art.js`: alle tekeningen (SVG)
- `js/settings.js`: profielen en instellingen bewaren
- `js/games.js`: de eerste spelletjes en de sleepmotor; een nieuw spel is een extra item in `GAMES`
- `js/more.js`: de latere spelletjes en de seizoenen
- `js/app.js`: navigatie, stickers en ouderpagina
- `js/sound.js`: geluidjes en stem
- `sw.js`: offline spelen; voeg nieuwe bestanden toe aan `FILES`, en verhoog bij een nieuwe versie `CACHE` en de `?v=` in `index.html`

Lettertype: Baloo 2 (SIL Open Font License, zie `fonts/OFL.txt`).
