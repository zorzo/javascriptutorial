const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;

// Vytvoření prvního jednoduchého HTTP serveru (BACKEND)
const server = http.createServer((req, res) => {
    // Vypíšeme do terminálu každý požadavek, který prohlížeč pošle
    console.log(`${req.method} ${req.url}`);

    // Odřízneme případné parametry za otazníkem (např. "/?" po odeslání formuláře -> "/")
    const cesta = req.url.split('?')[0];

    // Prohlížeč si automaticky říká o ikonku záložky – vrátíme 204 (bez obsahu), ať v konzoli není chyba 404
    if (req.method === 'GET' && cesta === '/favicon.ico') {
        res.writeHead(204);
        res.end();
        return;
    }

    // 1) GET / -> pošleme prohlížeči HTML stránku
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

    // 2) GET /style.css -> pošleme prohlížeči soubor se styly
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

    // 3) Jakákoli jiná adresa neexistuje -> 404 Nenalezeno
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Nenalezeno');
});

server.listen(PORT, '0.0.0.0', () => {
    console.log(`Server (Fáze 3) běží na http://localhost:${PORT}`);
});
