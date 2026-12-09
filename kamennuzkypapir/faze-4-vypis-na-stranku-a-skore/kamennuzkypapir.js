// Objekt pro uložení průběžného skóre v paměti prohlížeče (zatím jen do obnovení stránky)
const skore = {
    vyhra: 0,
    prohra: 0,
    remiza: 0
};

function playGame(volbaHrac) {
    const volba = ['kamen', 'nuzky', 'papir'];
    const pocitacVolba = volba[Math.floor(Math.random() * volba.length)];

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

    // Přičteme 1 bod do správné položky v objektu skore
    skore[vysledek]++;

    // Vypíšeme výsledek, tahy i skóre přímo do HTML prvků na stránce (DOM)
    document.querySelector('.jak-jsi-dopadl').textContent = `Jak jsi dopadl: ${vysledek}`;
    document.querySelector('.co-bylo-tazeno').textContent = `----- Ty: ${volbaHrac} ----- Počítač: ${pocitacVolba}`;
    document.querySelector('.vysledky').textContent = `Výsledky – Výhra: ${skore.vyhra}, Prohra: ${skore.prohra}, Remíza: ${skore.remiza}`;
}
