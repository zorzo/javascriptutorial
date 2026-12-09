(function (root) {
    'use strict';

    const SPECIAL_ANGLES = [
        0, 30, 45, 60, 90,
        120, 135, 150, 180,
        210, 225, 240, 270,
        300, 315, 330, 360
    ];

    const EXACT_TABLE = {
        0:   { radLabel: '0',     sin: '0',      cos: '1',      tan: '0',      cot: 'nedef.' },
        30:  { radLabel: 'π/6',   sin: '1/2',    cos: '√3/2',   tan: '√3/3',   cot: '√3' },
        45:  { radLabel: 'π/4',   sin: '√2/2',   cos: '√2/2',   tan: '1',      cot: '1' },
        60:  { radLabel: 'π/3',   sin: '√3/2',   cos: '1/2',    tan: '√3',     cot: '√3/3' },
        90:  { radLabel: 'π/2',   sin: '1',      cos: '0',      tan: 'nedef.', cot: '0' },
        120: { radLabel: '2π/3',  sin: '√3/2',   cos: '-1/2',   tan: '-√3',    cot: '-√3/3' },
        135: { radLabel: '3π/4',  sin: '√2/2',   cos: '-√2/2',  tan: '-1',     cot: '-1' },
        150: { radLabel: '5π/6',  sin: '1/2',    cos: '-√3/2',  tan: '-√3/3',  cot: '-√3' },
        180: { radLabel: 'π',     sin: '0',      cos: '-1',     tan: '0',      cot: 'nedef.' },
        210: { radLabel: '7π/6',  sin: '-1/2',   cos: '-√3/2',  tan: '√3/3',   cot: '√3' },
        225: { radLabel: '5π/4',  sin: '-√2/2',  cos: '-√2/2',  tan: '1',      cot: '1' },
        240: { radLabel: '4π/3',  sin: '-√3/2',  cos: '-1/2',   tan: '√3',     cot: '√3/3' },
        270: { radLabel: '3π/2',  sin: '-1',     cos: '0',      tan: 'nedef.', cot: '0' },
        300: { radLabel: '5π/3',  sin: '-√3/2',  cos: '1/2',    tan: '-√3',    cot: '-√3/3' },
        315: { radLabel: '7π/4',  sin: '-√2/2',  cos: '√2/2',   tan: '-1',     cot: '-1' },
        330: { radLabel: '11π/6', sin: '-1/2',   cos: '√3/2',   tan: '-√3/3',  cot: '-√3' },
        360: { radLabel: '2π',    sin: '0',      cos: '1',      tan: '0',      cot: 'nedef.' }
    };

    function degToRad(deg) {
        return (deg * Math.PI) / 180;
    }

    function radToDeg(rad) {
        return (rad * 180) / Math.PI;
    }

    function normalizeDeg(deg) {
        const mod = ((deg % 360) + 360) % 360;
        return Math.abs(mod - 360) < 1e-10 ? 0 : mod;
    }

    function snapAngle(deg, threshold = 4) {
        let bestAngle = deg;
        let bestDist = Infinity;
        for (const special of SPECIAL_ANGLES) {
            const dist = Math.abs(deg - special);
            if (dist <= threshold && dist < bestDist) {
                bestDist = dist;
                bestAngle = special;
            }
        }
        return bestAngle;
    }

    function cleanZero(val) {
        return Math.abs(val) < 1e-10 ? 0 : val;
    }

    function getQuadrant(deg) {
        const norm = normalizeDeg(deg);
        if (
            Math.abs(norm) < 1e-7 ||
            Math.abs(norm - 90) < 1e-7 ||
            Math.abs(norm - 180) < 1e-7 ||
            Math.abs(norm - 270) < 1e-7
        ) {
            return 'Osa';
        }
        if (norm > 0 && norm < 90) return 'I.';
        if (norm > 90 && norm < 180) return 'II.';
        if (norm > 180 && norm < 270) return 'III.';
        return 'IV.';
    }

    function evalTrig(deg) {
        const rad = degToRad(deg);
        const sin = cleanZero(Math.sin(rad));
        const cos = cleanZero(Math.cos(rad));
        const tan = Math.abs(cos) < 1e-9 ? null : cleanZero(sin / cos);
        const cot = Math.abs(sin) < 1e-9 ? null : cleanZero(cos / sin);
        return {
            deg,
            rad,
            sin,
            cos,
            tan,
            cot,
            quadrant: getQuadrant(deg)
        };
    }

    function getExactValues(deg) {
        for (const special of SPECIAL_ANGLES) {
            if (Math.abs(deg - special) < 1e-6) {
                return EXACT_TABLE[special];
            }
        }
        return null;
    }

    function evalTransformed(fnName, xRad, A, B, Cdeg, D) {
        const arg = B * xRad + degToRad(Cdeg);
        if (fnName === 'sin') {
            return A * Math.sin(arg) + D;
        }
        if (fnName === 'cos') {
            return A * Math.cos(arg) + D;
        }
        if (fnName === 'tan') {
            const c = Math.cos(arg);
            if (Math.abs(c) < 1e-3) return null;
            return A * (Math.sin(arg) / c) + D;
        }
        return null;
    }

    function formatNumber(val, decimals = 3) {
        if (val === null || val === undefined || Number.isNaN(val)) {
            return 'nedef.';
        }
        const fixed = val.toFixed(decimals);
        return fixed === '-' + (0).toFixed(decimals) ? (0).toFixed(decimals) : fixed;
    }

    function shuffleArray(arr) {
        const copy = arr.slice();
        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            const tmp = copy[i];
            copy[i] = copy[j];
            copy[j] = tmp;
        }
        return copy;
    }

    function pickRandom(arr) {
        return arr[Math.floor(Math.random() * arr.length)];
    }

    function buildFourOptions(correct, pool) {
        const set = new Set([correct]);
        const shuffledPool = shuffleArray(pool);
        for (const candidate of shuffledPool) {
            if (set.size >= 4) break;
            set.add(candidate);
        }
        return shuffleArray(Array.from(set));
    }

    function generateQuizQuestion() {
        const type = Math.floor(Math.random() * 3);

        // Typ 1: Přesná hodnota funkce ve významném úhlu
        if (type === 0) {
            const fns = ['sin', 'cos', 'tan', 'cot'];
            const fn = pickRandom(fns);
            const validAngles = SPECIAL_ANGLES.filter((a) => EXACT_TABLE[a][fn] !== 'nedef.');
            const angle = pickRandom(validAngles);
            const correctAnswer = EXACT_TABLE[angle][fn];

            const valuePool = ['0', '1', '-1', '1/2', '-1/2', '√2/2', '-√2/2', '√3/2', '-√3/2', '√3', '-√3', '√3/3', '-√3/3'];
            const options = buildFourOptions(correctAnswer, valuePool);

            return {
                prompt: `Jaká je přesná hodnota ${fn}(${angle}°)?`,
                options,
                correctAnswer,
                explanation: `Pro úhel ${angle}° (${EXACT_TABLE[angle].radLabel}) platí ${fn}(${angle}°) = ${correctAnswer}.`,
                hintDeg: angle
            };
        }

        // Typ 2: Převod mezi stupni a radiány
        if (type === 1) {
            const angle = pickRandom(SPECIAL_ANGLES);
            const radLabel = EXACT_TABLE[angle].radLabel;
            const toRad = Math.random() < 0.5;

            if (toRad) {
                const radPool = SPECIAL_ANGLES.map((a) => EXACT_TABLE[a].radLabel);
                const options = buildFourOptions(radLabel, radPool);
                return {
                    prompt: `Kolik radiánů je ${angle}°?`,
                    options,
                    correctAnswer: radLabel,
                    explanation: `Vzorec: rad = stupně · π / 180. Pro ${angle}° vychází ${radLabel}.`,
                    hintDeg: angle
                };
            }

            const degPool = SPECIAL_ANGLES.map((a) => `${a}°`);
            const correctAnswer = `${angle}°`;
            const options = buildFourOptions(correctAnswer, degPool);
            return {
                prompt: `Kolik stupňů je ${radLabel} rad?`,
                options,
                correctAnswer,
                explanation: `Vzorec: stupně = rad · 180 / π. Pro ${radLabel} vychází ${angle}°.`,
                hintDeg: angle
            };
        }

        // Typ 3: Určení kvadrantu ze znamének sin a cos
        const quadrants = [
            {
                q: 'I. kvadrant',
                sinSign: '> 0',
                cosSign: '> 0',
                hintDeg: 45,
                expl: 'V I. kvadrantu (0° až 90°) jsou souřadnice x (cos) i y (sin) kladné.'
            },
            {
                q: 'II. kvadrant',
                sinSign: '> 0',
                cosSign: '< 0',
                hintDeg: 135,
                expl: 'Ve II. kvadrantu (90° až 180°) je y (sin) kladné a x (cos) záporné.'
            },
            {
                q: 'III. kvadrant',
                sinSign: '< 0',
                cosSign: '< 0',
                hintDeg: 225,
                expl: 'Ve III. kvadrantu (180° až 270°) jsou obě souřadnice x (cos) i y (sin) záporné.'
            },
            {
                q: 'IV. kvadrant',
                sinSign: '< 0',
                cosSign: '> 0',
                hintDeg: 315,
                expl: 'Ve IV. kvadrantu (270° až 360°) je x (cos) kladné a y (sin) záporné.'
            }
        ];

        const chosen = pickRandom(quadrants);
        const options = shuffleArray(quadrants.map((item) => item.q));
        return {
            prompt: `Ve kterém kvadrantu platí sin α ${chosen.sinSign} a cos α ${chosen.cosSign}?`,
            options,
            correctAnswer: chosen.q,
            explanation: chosen.expl,
            hintDeg: chosen.hintDeg
        };
    }

    const GonioMath = {
        SPECIAL_ANGLES,
        degToRad,
        radToDeg,
        normalizeDeg,
        snapAngle,
        evalTrig,
        getExactValues,
        evalTransformed,
        formatNumber,
        generateQuizQuestion
    };

    root.GonioMath = GonioMath;
    if (typeof module !== 'undefined' && module.exports) {
        module.exports = GonioMath;
    }
})(typeof globalThis !== 'undefined' ? globalThis : this);
