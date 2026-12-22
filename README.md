# Spelen met Moppie

Leerspelletjes voor peuters en kleuters (1 tot 5 jaar), in het Nederlands. Geen reclame, geen aankopen, geen accounts.

**Spelletjes:** vormen, kleuren, schaduw, toren, puzzel, memory, ballonnen, tellen, dieren en tekenen. Na vijf rondes krijgt het kind een sticker.

**Voor ouders:** de knop rechtsboven (achter een som) heeft het niveau, geluid, de voorleesstem en stickers wissen.

## Draaien

Er is geen build-stap. Open `index.html`, of start een server om ook installeren en offline spelen te proberen:

    python3 -m http.server 8000

Zet de map op een https-adres (bijvoorbeeld GitHub Pages) en kies op telefoon of tablet "Zet op beginscherm".

## Opbouw

- `js/art.js`: alle tekeningen (SVG)
- `js/games.js`: de spelletjes; een nieuw spel is een extra item in `GAMES`
- `js/app.js`: navigatie, stickers en ouderpagina
- `js/sound.js`: geluidjes en stem
- `sw.js`: offline spelen; voeg nieuwe bestanden toe aan `FILES`

Lettertype: Baloo 2 (SIL Open Font License, zie `fonts/OFL.txt`).
