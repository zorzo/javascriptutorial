# Fáze 4: Výpis na stránku (DOM) a počítání skóre

## Cíl fáze
Uživatel nechce odklikávat vyskakovací okna `alert()`. V reálném vývoji teď propojíme herní logiku se stránkou pomocí **DOM manipulace** (`document.querySelector`) a přidáme počítání skóre v JavaScriptovém **objektu**.

## Co je v této fázi nového
- Objekt `skore` s vlastnostmi `vyhra`, `prohra` a `remiza` (počítá stav hry v paměti).
- Přičítání bodů pomocí `skore[vysledek]++`.
- Odstranění `alert()` a přímý zápis textu do odstavců na stránce přes `document.querySelector(...).textContent`.

## Jak vyzkoušet a malý experiment
1. Otevři `kamennuzkypapir.html` v prohlížeči.
2. Zahraj si několik kol a sleduj, jak se okamžitě mění výsledek, tahy i celkové skóre přímo na stránce.
3. **Experiment:** Zkus stisknout `F5` (obnovit stránku) — co se stane se skóre?
   - Všechno skóre se vynuluje! Proměnná `skore` totiž žije jen v dočasné paměti stránky. Jak skóre uložit natrvalo, se naučíme ve Fázi 5.

## Mini výzva pro rychlíky
- Zkus do `.vysledky` dopočítat a zobrazit i celkový počet odehraných her (`skore.vyhra + skore.prohra + skore.remiza`).
