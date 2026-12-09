# Fáze 2: Grafika a vzhled (CSS + obrázky)

## Cíl fáze
Když máme hotovou kostru stránky, přichází v reálném vývoji na řadu **UI design**. Vzhled píšeme do samostatného souboru CSS, aby se nám kód nemíchal s HTML. Textová tlačítka navíc vyměníme za obrázky rukou ze složky `img/`.

## Co je v této fázi nového
- Nový soubor [`kamennuzkypapir.css`](kamennuzkypapir.css) připojený v HTML přes `<link rel="stylesheet" href="kamennuzkypapir.css">`.
- Složka `img/` s obrázky `kamen.png`, `nuzky.png` a `papir.png`.
- Kulatá tlačítka `.game-button`, která se při najetí myší (`:hover`) lehce zvětší a změní pozadí.
- Odstavce dostaly CSS třídy (`.jak-jsi-dopadl`, `.co-bylo-tazeno`, `.vysledky`), které se nám budou hodit i v JavaScriptu.

## Jak vyzkoušet
1. Otevři `kamennuzkypapir.html` v prohlížeči.
2. Přejed myší přes jednotlivé ikony – uvidíš efekt přiblížení.
3. Tlačítka teď vypadají jako opravdová hra, ale po kliknutí pořád nic nedělají. V další fázi aplikaci „oživíme“ pomocí JavaScriptu!

## Mini výzva pro rychlíky
- Zkus v `kamennuzkypapir.css` změnit barvu rámečku u `.game-button` (např. na `gold` nebo `#00ffcc`) nebo změnit pozadí při `:hover`.
