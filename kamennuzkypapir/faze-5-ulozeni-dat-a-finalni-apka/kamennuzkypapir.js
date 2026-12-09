// Načteme uložené skóre z localStorage (nebo začneme od nuly, pokud tam ještě nic není)
let skore = JSON.parse(localStorage.getItem('skore')) || {
    vyhra: 0,
    prohra: 0,
    remiza: 0
};

// Pomocná funkce, která vypíše aktuální skóre na stránku
function zobrazSkore() {
    document.querySelector('.vysledky').textContent =
        `Výsledky – Výhra: ${skore.vyhra}, Prohra: ${skore.prohra}, Remíza: ${skore.remiza}`;
}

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

    skore[vysledek]++;

    // Převedeme objekt skore na text (JSON) a uložíme do paměti prohlížeče
    localStorage.setItem('skore', JSON.stringify(skore));

    document.querySelector('.jak-jsi-dopadl').textContent = `Jak jsi dopadl: ${vysledek}`;
    document.querySelector('.co-bylo-tazeno').textContent = `----- Ty: ${volbaHrac} ----- Počítač: ${pocitacVolba}`;
    zobrazSkore();
}

// Vynuluje skóre v paměti, smaže uložená data v localStorage a vyčistí texty
function resetSkore() {
    skore = {
        vyhra: 0,
        prohra: 0,
        remiza: 0
    };
    localStorage.removeItem('skore');
    document.querySelector('.jak-jsi-dopadl').textContent = '';
    document.querySelector('.co-bylo-tazeno').textContent = '';
    zobrazSkore();
}

// Hned po načtení stránky zobrazíme uložené skóre
zobrazSkore();
