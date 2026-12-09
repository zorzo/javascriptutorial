# Fáze 5: Ukládání dat (`localStorage`) a finální aplikace

## Cíl fáze
V poslední fázi vývoje přidáme **ukládání dat (persistenci)**, aby uživatel nepřišel o svůj postup po obnovení nebo zavření stránky, a také možnost uložená data **smazat (reset)**. Tím je aplikace kompletní!

## Co je v této fázi nového
- Načtení uloženého skóre při startu pomocí `localStorage.getItem('skore')` a `JSON.parse(...)`.
- Ukládání po každém tahu pomocí `localStorage.setItem('skore', JSON.stringify(skore))`.
- Funkce `zobrazSkore()`, která vypíše skóre hned při otevření stránky i po každém kole.
- Tlačítko **Resetovat skóre** (`.reset-button`) a funkce `resetSkore()`, která skóre vynuluje a vymaže klíč přes `localStorage.removeItem('skore')`.

## Jak vyzkoušet
1. Otevři `kamennuzkypapir.html` v prohlížeči.
2. Odehraj několik her a pak stiskni `F5` (obnovení stránky) – skóre zůstane zachované!
3. Otevři DevTools (`F12`) -> záložka **Application** (v Chrome) nebo **Storage** (ve Firefoxu) -> **Local Storage** a podívej se na uložený klíč `skore`.
4. Klikni na **Resetovat skóre** a sleduj, jak se skóre vynuluje a zmizí z `Local Storage`.

## Nápady na další vylepšení po workshopu
- Přidat hru na vítězné body (např. kdo první získá 5 výher, vyhraje celý zápas).
- Přidat klávesové zkratky (`K` pro kámen, `N` pro nůžky, `P` pro papír).
- Přidat krátké zvukové efekty nebo barevné zvýraznění výhry (zelená) a prohry (červená).
