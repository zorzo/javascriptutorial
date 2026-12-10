# Fáze 3: První backend v Node.js

## Cíl fáze
Poprvé spouštíme vlastní server (**Backend**) v souboru [`server.js`](server.js). Místo otevírání souboru z disku teď stránku posílá prohlížeči náš server po síti přes protokol HTTP.

## Co je v této fázi nového
- Nový soubor [`server.js`](server.js), který poslouchá na portu `3000` a umí dvě adresy:
  - `GET /` – pošle soubor [`index.html`](index.html),
  - `GET /style.css` – pošle soubor [`style.css`](style.css).
- Každý příchozí požadavek se vypíše do terminálu (`console.log`), takže na vlastní oči uvidíš, že prohlížeč si sám řekne nejdřív o `/` a hned potom o `/style.css`!

## Jak vyzkoušet
1. Otevři terminál ve složce `faze-3-prvni-server` a spusť server:
   ```bash
   node server.js
   ```
2. V prohlížeči otevři `http://localhost:3000`.
3. Podívej se do terminálu (uvidíš `GET /` a `GET /style.css`) i do DevTools (`F12` → záložka **Network**).

## Mini výzva pro rychlíky
- Zkus v prohlížeči zadat neexistující adresu, třeba `http://localhost:3000/ahoj`, a podívej se, jakou odpověď server vrátí (kód `404`).
