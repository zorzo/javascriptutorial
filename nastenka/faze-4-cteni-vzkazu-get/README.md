# Fáze 4: Čtení vzkazů z backendu (`GET /vzkazy`)

## Cíl fáze
Vzkazy už nejsou napsané napevno v HTML. Přesunuli jsme je do paměti serveru (`server.js`) a prohlížeč si je umí stáhnout přes `fetch('/vzkazy')` ve formátu **JSON**.

## Co je v této fázi nového
- V [`server.js`](server.js) přibylo pole `vzkazy` se dvěma úvodními zprávami a nová adresa `GET /vzkazy`, která vrací data jako JSON.
- V [`index.html`](index.html) zmizely napevno napsané `<li>` položky a přibyl JavaScript:
  - `nactiVzkazy()` zavolá `fetch('/vzkazy')` a přečte JSON,
  - `zobrazVzkazy()` vytvoří kartičky `<li>` přímo v prohlížeči.
- Tlačítko **Obnovit vzkazy** vyvolá nový požadavek na server.

## Jak vyzkoušet
1. Spusť v této složce server:
   ```bash
   node server.js
   ```
2. Otevři `http://localhost:3000/vzkazy` – uvidíš čistý JSON přímo v prohlížeči!
3. Pak otevři `http://localhost:3000`, stiskni `F12` → **Network** a klikni na **Obnovit vzkazy** – uvidíš odcházející požadavek `GET /vzkazy`.

## Mini výzva pro rychlíky
- Přidej v `server.js` do pole `vzkazy` třetí zprávu, restartuj server (`Ctrl+C`, pak `node server.js`) a klikni v prohlížeči na **Obnovit vzkazy** bez obnovení celé stránky!
