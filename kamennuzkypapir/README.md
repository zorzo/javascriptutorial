# Workshop: Kámen, nůžky, papír v 5 fázích

Tento projekt rozděluje vývoj webové hry **Kámen, nůžky, papír** do 5 samostatných složek tak, aby simuloval postupný vznik reálné webové aplikace – od hrubé kostry (wireframe) přes vzhled a herní logiku až po práci se stránkou a ukládání dat.

## Přehled fází

| Fáze | Složka | Co simuluje v reálném vývoji | Nové koncepty | Doporučený čas |
| --- | --- | --- | --- | --- |
| 1 | [`faze-1-html-kostra/`](faze-1-html-kostra/) | Hrubá stavba / wireframe | HTML5 kostra, `<h1>`, `<button>`, `<p>` | 10–15 min |
| 2 | [`faze-2-css-design/`](faze-2-css-design/) | UI design a grafika | Oddělené CSS, třídy, obrázky, `:hover` | 15–20 min |
| 3 | [`faze-3-js-herni-logika/`](faze-3-js-herni-logika/) | Prototyp herní logiky | JavaScript, `onclick`, pole, `Math.random()`, `if/else`, `console.log`, `alert` | 20–25 min |
| 4 | [`faze-4-vypis-na-stranku-a-skore/`](faze-4-vypis-na-stranku-a-skore/) | Propojení s rozhraním (DOM) a stav | Objekt `skore`, `document.querySelector(...).textContent` | 20–25 min |
| 5 | [`faze-5-ulozeni-dat-a-finalni-apka/`](faze-5-ulozeni-dat-a-finalni-apka/) | Persistence dat a finální produkt | `localStorage`, `JSON.stringify` / `JSON.parse`, `resetSkore()` | 15–20 min |

## Jak workshop vést (návod pro lektora)
- **Každá složka funguje samostatně:** Stačí v libovolné složce otevřít `kamennuzkypapir.html` v prohlížeči. Pokud se některé dítě zasekne nebo udělá chybu, kterou nestíhá najít, může bez stresu pokračovat z další fáze jako ze „záchytného bodu“.
- **Práce s původním projektem:** Kořenové soubory (`kamennuzkypapir.html`, `kamennuzkypapir.css`, `kamennuzkypapir.js`, `img/`) zůstaly v původním stavu jako reference.
- **Doporučené momenty k zastavení a diskusi:**
  - Po **Fázi 2**: Proč oddělujeme HTML (obsah) a CSS (vzhled) do dvou souborů?
  - Po **Fázi 3**: Proč jsme logiku nejdřív vyzkoušeli přes `alert` a `console.log` a proč to pro hráče není pohodlné?
  - Po **Fázi 4**: Nechte děti stisknout `F5` a zeptejte se, kam zmizelo skóre – přirozený oslí můstek k `localStorage` ve **Fázi 5**.
