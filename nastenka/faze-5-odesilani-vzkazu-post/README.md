# Fáze 5: Odesílání vzkazů (`POST /vzkazy`) a finální aplikace

## Cíl fáze
Ve finální fázi propojíme kompletní obousměrnou komunikaci **Frontend ↔ Backend**. Prohlížeč už vzkazy nejen čte (`GET /vzkazy`), ale umí je také odesílat na server (`POST /vzkazy`), odkud si je přečtou všichni ostatní.

## Co je v této fázi nového
- V [`server.js`](server.js) přibyla routa `POST /vzkazy`:
  - přečte příchozí data (s limitem 4 KB),
  - převede JSON na objekt (`JSON.parse`),
  - zkontroluje, že text není prázdný (případně vrátí chybu `400`),
  - uloží `{ autor, text }` do společného pole `vzkazy` a vrátí status `201` s celým seznamem.
- V [`index.html`](index.html) přibyla funkce `odesliVzkaz(event)`, která odešle JSON přes `fetch('/vzkazy', { method: 'POST', ... })`.

## Jak vyzkoušet
1. Spusť server v této složce:
   ```bash
   node server.js
   ```
2. Otevři `http://localhost:3000` ve dvou různých oknech prohlížeče (nebo z jiného počítače v učebně na `http://<IP-adresa-lektora>:3000`).
3. V jednom okně napiš vzkaz a klikni na **Odeslat**. V druhém okně klikni na **Obnovit vzkazy** – zpráva se objeví!

## Mini výzvy na rozšíření
1. Přidej do `index.html` automatické obnovování (`setInterval(nactiVzkazy, 3000);`).
2. Přidej na backendu ke každému vzkazu čas (`cas: new Date().toLocaleTimeString('cs-CZ')`).
3. Přidej routu `DELETE /vzkazy` pro vymazání celé nástěnky.
