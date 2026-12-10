const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const MAX_BODY_BYTES = 4096; // 4 KB limit proti příliš velkým požadavkům

// Paměť serveru (BACKEND): jedno společné pole vzkazů pro všechny uživatele v síti
const vzkazy = [
    { autor: 'Server', text: 'Vítejte na společné nástěnce! Napište první vzkaz.' }
];

// Pomocná funkce pro odeslání JSON odpovědi (HTTP Response)
function posliJson(res, status, data) {
    res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(data));
}

// Vytvoření HTTP serveru: pro každý příchozí HTTP požadavek (Request) připraví odpověď (Response)
const server = http.createServer((req, res) => {
    // Odřízneme případné parametry za otazníkem (např. "/?" po odeslání formuláře -> "/")
    const cesta = req.url.split('?')[0];

    // Prohlížeč si automaticky říká o ikonku záložky – vrátíme 204 (bez obsahu), ať v konzoli není chyba 404
    if (req.method === 'GET' && cesta === '/favicon.ico') {
        res.writeHead(204);
        res.end();
        return;
    }

    // 1) GET / -> pošleme prohlížeči samotnou HTML stránku (Frontend)
    if (req.method === 'GET' && cesta === '/') {
        const htmlCesta = path.join(__dirname, 'index.html');
        fs.readFile(htmlCesta, 'utf8', (err, obsah) => {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
                res.end('Chyba serveru při čtení index.html');
                return;
            }
            res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
            res.end(obsah);
        });
        return;
    }

    // 1b) GET /style.css -> pošleme prohlížeči soubor se styly (CSS)
    if (req.method === 'GET' && cesta === '/style.css') {
        const cssCesta = path.join(__dirname, 'style.css');
        fs.readFile(cssCesta, 'utf8', (err, obsah) => {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
                res.end('Chyba serveru při čtení style.css');
                return;
            }
            res.writeHead(200, { 'Content-Type': 'text/css; charset=utf-8' });
            res.end(obsah);
        });
        return;
    }

    // 2) GET /vzkazy -> pošleme seznam všech vzkazů jako text ve formátu JSON
    if (req.method === 'GET' && cesta === '/vzkazy') {
        posliJson(res, 200, vzkazy);
        return;
    }

    // 3) POST /vzkazy -> přijmeme nový vzkaz z prohlížeče a uložíme ho do paměti serveru
    if (req.method === 'POST' && cesta === '/vzkazy') {
        let telo = '';
        let prilisVelke = false;

        req.on('data', (kus) => {
            telo += kus;
            if (Buffer.byteLength(telo, 'utf8') > MAX_BODY_BYTES) {
                prilisVelke = true;
                posliJson(res, 413, { chyba: 'Požadavek je příliš velký.' });
                req.destroy();
            }
        });

        req.on('end', () => {
            if (prilisVelke) return;

            let data;
            try {
                // Převedeme příchozí JSON text zpět na JavaScriptový objekt
                data = JSON.parse(telo);
            } catch {
                posliJson(res, 400, { chyba: 'Neplatný formát JSON.' });
                return;
            }

            const text = typeof data.text === 'string' ? data.text.trim().slice(0, 200) : '';
            if (!text) {
                posliJson(res, 400, { chyba: 'Text vzkazu nesmí být prázdný.' });
                return;
            }

            const syrovyAutor = typeof data.autor === 'string' ? data.autor.trim().slice(0, 30) : '';
            const autor = syrovyAutor || 'Anonym';

            const novyVzkaz = { autor, text };
            vzkazy.push(novyVzkaz);

            console.log(`[Nový vzkaz] ${autor}: ${text}`);
            // Vrátíme status 201 (Vytvořeno) a celý aktualizovaný seznam vzkazů
            posliJson(res, 201, vzkazy);
        });
        return;
    }

    // 4) Jakákoli jiná adresa neexistuje -> 404 Nenalezeno
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Nenalezeno');
});

// Posloucháme na 0.0.0.0, aby se k serveru mohli připojit i ostatní v učebně přes IP lektora
server.listen(PORT, '0.0.0.0', () => {
    console.log(`Nástěnka běží na http://localhost:${PORT}`);
});
