// Funkce se spustí pokaždé, když hráč klikne na tlačítko
function playGame(volbaHrac) {
    // Možné tahy uložené v poli
    const volba = ['kamen', 'nuzky', 'papir'];

    // Počítač náhodně vybere jeden ze tří tahů (index 0, 1 nebo 2)
    const pocitacVolba = volba[Math.floor(Math.random() * volba.length)];

    // Vyhodnocení výsledku kola pomocí podmínek
    let vysledek;
    if (volbaHrac === pocitacVolba) {
        vysledek = 'remiza';
    } else if (
        (volbaHrac === 'kamen' && pocitacVolba === 'nuzky') ||
        (volbaHrac === 'nuzky' && pocitacVolba === 'papir') ||
        (volbaHrac === 'papir' && pocitacVolba === 'kamen')
    ) {
        vysledek = 'vyhra';
    } else {
        vysledek = 'prohra';
    }

    // Výpis do vývojářské konzole (F12) a vyskakovacího okna prohlížeče
    console.log(`Ty: ${volbaHrac} | Počítač: ${pocitacVolba} | Výsledek: ${vysledek}`);
    alert(`Ty: ${volbaHrac}\nPočítač: ${pocitacVolba}\nVýsledek: ${vysledek}`);
}
