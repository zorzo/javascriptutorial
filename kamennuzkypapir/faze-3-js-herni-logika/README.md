# Fáze 3: Herní logika v JavaScriptu

## Cíl fáze
V reálném vývoji se nejprve naprogramuje a otestuje **jádro logiky** (prototyp), než se výsledek začne hezky vykreslovat na stránku. Pomocí JavaScriptu naučíme počítač náhodně vybrat tah a vyhodnotit, kdo vyhrál.

## Co je v této fázi nového
- Nový soubor [`kamennuzkypapir.js`](kamennuzkypapir.js) připojený do HTML pomocí `<script src="kamennuzkypapir.js" defer></script>`.
- Událost `onclick="playGame('...')"` přímo na tlačítkách `<button>`, takže kliknutí funguje kdekoli v celém kruhu.
- Funkce `playGame(volbaHrac)`:
  - pole možností `['kamen', 'nuzky', 'papir']`,
  - náhodný výběr počítače přes `Math.random()` a `Math.floor()`,
  - vyhodnocení výhry, prohry nebo remízy pomocí `if / else if / else`.
- Rychlé zobrazení výsledku přes `console.log()` a vyskakovací okno `alert()`.

## Jak vyzkoušet
1. Otevři `kamennuzkypapir.html` v prohlížeči.
2. Klikni na kámen, nůžky nebo papír – vyskočí okno s výsledkem tahu.
3. Otevři vývojářskou konzoli (`F12` nebo pravé tlačítko -> *Prozkoumat* -> záložka *Console*) a sleduj záznamy každého kola.
4. Všimni si, že odklikávat pořád okno `alert` je otravné – přesně proto v další fázi vypíšeme výsledek přímo na stránku!

## Mini výzva pro rychlíky
- Zkus do zprávy v `alert(...)` doplnit přátelštější text, například aby místo `'vyhra'` vyskočilo `'Super, vyhrál jsi!'` (podmínky uvnitř `vysledek` ale neměň, budou se nám hodit v další fázi).
