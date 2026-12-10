# Společná nástěnka vzkazů (Frontend ↔ Backend)

Co nejjednodušší výuková aplikace bez externích knihoven (`npm install`) a bez databáze, která dětem na jednom místě ukáže rozdíl mezi **Frontendem** (prohlížečem) a **Backendem** (serverem).

## Schéma komunikace

```text
+---------------------------+                              +-----------------------------+
|  FRONTEND (Prohlížeč)     |                              |  BACKEND (Node.js server)   |
|  soubor: index.html       |                              |  soubor: server.js          |
+---------------------------+                              +-----------------------------+
|                           |  1) GET /                    |                             |
|  Zobrazí stránku a formu  | <--------------------------- |  Pošle soubor index.html    |
|                           |                              |                             |
|                           |  2) GET /vzkazy (fetch)      |                             |
|  Vykreslí <li> vzkazy     | <--------------------------- |  Pošle pole vzkazy (JSON)   |
|                           |                              |                             |
|                           |  3) POST /vzkazy (JSON)      |                             |
|  Kliknutí na "Odeslat"    | ---------------------------> |  Přidá vzkaz do pole        |
|  Překreslí seznam         | <--------------------------- |  Vrátí nové vzkazy (JSON)   |
+---------------------------+       HTTP + JSON            +-----------------------------+
```

## Kdo co dělá?

| Část | Soubor | Co má na starosti |
| --- | --- | --- |
| **Frontend** | [`index.html`](index.html) | Struktura stránky, textová pole, tlačítka a volání `fetch()` z prohlížeče. |
| **Styly (Frontend)** | [`style.css`](style.css) | Vzhled formuláře, tlačítek a kartiček se vzkazy. |
| **Backend** | [`server.js`](server.js) | Společná paměť (`vzkazy`), kontrola vstupu a odpovídání na HTTP požadavky (`GET /`, `GET /style.css`, `GET /vzkazy`, `POST /vzkazy`). |

## Vývoj v 5 fázích (pro tutoriál)

Každá fáze je uložená v samostatné složce a dá se spustit nezávisle na ostatních:

| Fáze | Složka | Co je nového | Jak spustit |
| --- | --- | --- | --- |
| 1 | [`faze-1-html-kostra/`](faze-1-html-kostra/) | Čistá HTML kostra v jediném souboru a ukázkové `<li>` | Otevřít `index.html` v prohlížeči |
| 2 | [`faze-2-css-vzhled/`](faze-2-css-vzhled/) | Oddělené styly v `style.css` | Otevřít `index.html` v prohlížeči |
| 3 | [`faze-3-prvni-server/`](faze-3-prvni-server/) | První Node.js server (`GET /` a `GET /style.css` + log v terminálu) | `cd faze-3-prvni-server && node server.js` |
| 4 | [`faze-4-cteni-vzkazu-get/`](faze-4-cteni-vzkazu-get/) | Paměť serveru, `GET /vzkazy` (JSON) a `fetch()` z prohlížeče | `cd faze-4-cteni-vzkazu-get && node server.js` |
| 5 | [`faze-5-odesilani-vzkazu-post/`](faze-5-odesilani-vzkazu-post/) | Odesílání nových vzkazů přes `POST /vzkazy` + validace | `cd faze-5-odesilani-vzkazu-post && node server.js` |

## Jak aplikaci spustit

1. Otevři terminál ve složce `nastenka` a spusť server:
   ```bash
   cd nastenka
   node server.js
   ```
2. V prohlížeči otevři adresu:
   - Na stejném počítači: `http://localhost:3000`
   - Z jiného počítače nebo mobilu ve stejné Wi-Fi / síti: `http://<IP-adresa-lektora>:3000`
3. Zkus napsat vzkaz z jednoho prohlížeče a v druhém kliknout na **Obnovit vzkazy** – uvidíš zprávu od spolužáka!

## Tip pro výuku v učebně (DevTools + Terminál)
1. Nech děti v prohlížeči stisknout `F12` a přepnout na záložku **Network** (Síť).
2. Nech je kliknout na **Obnovit vzkazy** – v seznamu hned naskočí jeden řádek `GET /vzkazy` a v záložce *Response* uvidí čistý JSON.
3. Pak nech je odeslat vzkaz – objeví se `POST /vzkazy` a v lektorově terminálu současně vyskočí `[Nový vzkaz] ...`.

## Mini výzvy na rozšíření
1. **Automatické obnovování:** Přidej do `index.html` příkaz `setInterval(nactiVzkazy, 3000);`, aby se nové vzkazy objevovaly samy každé 3 sekundy.
2. **Čas vzkazu na backendu:** V `server.js` při ukládání přidej `cas: new Date().toLocaleTimeString('cs-CZ')` a vypiš ho v prohlížeči před autorem.
3. **Smazání nástěnky:** Přidej do `server.js` routu `DELETE /vzkazy`, která vyprázdní pole `vzkazy`, a tlačítko *Vymazat vše* do `index.html`.
