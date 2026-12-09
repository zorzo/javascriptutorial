(function () {
    'use strict';

    const M = window.GonioMath;

    const COLORS = {
        sin: '#f43f5e',
        cos: '#38bdf8',
        tan: '#22c55e',
        cot: '#f59e0b',
        grid: 'rgba(148, 163, 184, 0.12)',
        axis: 'rgba(148, 163, 184, 0.45)',
        text: '#cbd5e1',
        muted: '#64748b',
        circle: '#94a3b8',
        arc: '#a78bfa'
    };

    const state = {
        activeTab: 'circle',
        angleDeg: 45,
        animating: false,
        animSpeed: 40,
        lastFrameTime: null,
        snapEnabled: true,
        xUnit: 'deg',
        visible: {
            sin: true,
            cos: true,
            tan: true,
            cot: false
        },
        transform: {
            fn: 'sin',
            A: 1,
            B: 1,
            C: 0,
            D: 0
        },
        quiz: {
            score: 0,
            total: 0,
            streak: 0,
            current: null,
            answered: false
        }
    };

    // Odkazy na DOM prvky
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');

    const angleSlider = document.getElementById('angle-slider');
    const angleDegDisplay = document.getElementById('angle-deg-display');
    const angleRadDisplay = document.getElementById('angle-rad-display');
    const quadrantDisplay = document.getElementById('quadrant-display');

    const btnAnimate = document.getElementById('btn-animate');
    const speedSlider = document.getElementById('speed-slider');
    const snapToggle = document.getElementById('snap-toggle');
    const unitToggle = document.getElementById('unit-toggle');
    const quickAngleButtons = document.querySelectorAll('.angle-chip');

    const toggleSin = document.getElementById('toggle-sin');
    const toggleCos = document.getElementById('toggle-cos');
    const toggleTan = document.getElementById('toggle-tan');
    const toggleCot = document.getElementById('toggle-cot');

    const valSin = document.getElementById('val-sin');
    const valCos = document.getElementById('val-cos');
    const valTan = document.getElementById('val-tan');
    const valCot = document.getElementById('val-cot');
    const exactSin = document.getElementById('exact-sin');
    const exactCos = document.getElementById('exact-cos');
    const exactTan = document.getElementById('exact-tan');
    const exactCot = document.getElementById('exact-cot');
    const identityDisplay = document.getElementById('identity-display');

    const unitCanvas = document.getElementById('unit-circle-canvas');
    const waveCanvas = document.getElementById('wave-graph-canvas');
    const transformCanvas = document.getElementById('transform-canvas');

    // Transformace DOM
    const transformFn = document.getElementById('transform-fn');
    const paramA = document.getElementById('param-a');
    const paramB = document.getElementById('param-b');
    const paramC = document.getElementById('param-c');
    const paramD = document.getElementById('param-d');
    const valA = document.getElementById('val-a');
    const valB = document.getElementById('val-b');
    const valC = document.getElementById('val-c');
    const valD = document.getElementById('val-d');
    const transformFormula = document.getElementById('transform-formula');
    const transformInfo = document.getElementById('transform-info');
    const btnResetTransform = document.getElementById('btn-reset-transform');

    // Kvíz DOM
    const quizScore = document.getElementById('quiz-score');
    const quizStreak = document.getElementById('quiz-streak');
    const quizQuestion = document.getElementById('quiz-question');
    const quizOptions = document.getElementById('quiz-options');
    const quizFeedback = document.getElementById('quiz-feedback');
    const btnQuizNext = document.getElementById('btn-quiz-next');
    const btnQuizShowCircle = document.getElementById('btn-quiz-show-circle');

    function setupCanvas(canvas) {
        const rect = canvas.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return null;
        const dpr = window.devicePixelRatio || 1;
        const targetW = Math.round(rect.width * dpr);
        const targetH = Math.round(rect.height * dpr);
        if (canvas.width !== targetW || canvas.height !== targetH) {
            canvas.width = targetW;
            canvas.height = targetH;
        }
        const ctx = canvas.getContext('2d');
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        return { ctx, width: rect.width, height: rect.height };
    }

    // --- ZÁLOŽKA 1: KRUŽNICE & GRAFY ---

    function updateCircleUI() {
        const deg = state.angleDeg;
        const trig = M.evalTrig(deg);
        const exact = M.getExactValues(deg);

        angleSlider.value = deg;
        angleDegDisplay.textContent = `${deg.toFixed(1)}°`;
        const radStr = trig.rad.toFixed(3);
        angleRadDisplay.textContent = exact ? `${radStr} rad (${exact.radLabel})` : `${radStr} rad`;
        quadrantDisplay.textContent = trig.quadrant === 'Osa'
            ? 'Poloha: na ose'
            : `Kvadrant: ${trig.quadrant}`;

        valSin.textContent = M.formatNumber(trig.sin);
        valCos.textContent = M.formatNumber(trig.cos);
        valTan.textContent = M.formatNumber(trig.tan);
        valCot.textContent = M.formatNumber(trig.cot);

        exactSin.textContent = exact ? `Přesně: ${exact.sin}` : '';
        exactCos.textContent = exact ? `Přesně: ${exact.cos}` : '';
        exactTan.textContent = exact ? `Přesně: ${exact.tan}` : '';
        exactCot.textContent = exact ? `Přesně: ${exact.cot}` : '';

        const sin2 = trig.sin * trig.sin;
        const cos2 = trig.cos * trig.cos;
        identityDisplay.textContent =
            `sin²(${deg.toFixed(0)}°) + cos²(${deg.toFixed(0)}°) = ${sin2.toFixed(3)} + ${cos2.toFixed(3)} = ${(sin2 + cos2).toFixed(3)}`;

        quickAngleButtons.forEach((btn) => {
            const target = Number(btn.dataset.angle);
            btn.classList.toggle('active', Math.abs(deg - target) < 0.05);
        });
    }

    function getUnitCircleMetrics(width, height) {
        const cx = width / 2;
        const cy = height / 2;
        const radius = Math.min(width, height) * 0.34;
        return { cx, cy, radius };
    }

    function drawUnitCircle() {
        const setup = setupCanvas(unitCanvas);
        if (!setup) return;
        const { ctx, width, height } = setup;
        const { cx, cy, radius } = getUnitCircleMetrics(width, height);

        ctx.clearRect(0, 0, width, height);

        // Pomocná mřížka po 0.5 jednotky
        ctx.strokeStyle = COLORS.grid;
        ctx.lineWidth = 1;
        for (let k = -3; k <= 3; k++) {
            const offset = k * 0.5 * radius;
            ctx.beginPath();
            ctx.moveTo(cx + offset, 0);
            ctx.lineTo(cx + offset, height);
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(0, cy + offset);
            ctx.lineTo(width, cy + offset);
            ctx.stroke();
        }

        // Osy x a y
        ctx.strokeStyle = COLORS.axis;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(0, cy);
        ctx.lineTo(width, cy);
        ctx.moveTo(cx, 0);
        ctx.lineTo(cx, height);
        ctx.stroke();

        // Popisky os a kvadrantů
        ctx.fillStyle = COLORS.muted;
        ctx.font = '12px sans-serif';
        ctx.fillText('1', cx + radius + 5, cy + 14);
        ctx.fillText('-1', cx - radius - 18, cy + 14);
        ctx.fillText('1', cx + 6, cy - radius - 6);
        ctx.fillText('-1', cx + 6, cy + radius + 14);

        ctx.fillStyle = 'rgba(148, 163, 184, 0.35)';
        ctx.font = 'bold 13px sans-serif';
        ctx.fillText('I.', cx + radius * 0.72, cy - radius * 0.72);
        ctx.fillText('II.', cx - radius * 0.85, cy - radius * 0.72);
        ctx.fillText('III.', cx - radius * 0.88, cy + radius * 0.8);
        ctx.fillText('IV.', cx + radius * 0.72, cy + radius * 0.8);

        // Jednotková kružnice
        ctx.strokeStyle = COLORS.circle;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.stroke();

        // Tečky významných úhlů na obvodu
        ctx.fillStyle = 'rgba(148, 163, 184, 0.5)';
        for (const angle of M.SPECIAL_ANGLES) {
            if (angle === 360) continue;
            const r = M.degToRad(angle);
            const sx = cx + Math.cos(r) * radius;
            const sy = cy - Math.sin(r) * radius;
            ctx.beginPath();
            ctx.arc(sx, sy, 2.5, 0, Math.PI * 2);
            ctx.fill();
        }

        const trig = M.evalTrig(state.angleDeg);
        const rad = trig.rad;
        const px = cx + trig.cos * radius;
        const py = cy - trig.sin * radius;

        // Úhlový oblouk (proti směru hodinových ručiček = anticlockwise true v canvasu)
        if (state.angleDeg > 0.5) {
            ctx.fillStyle = 'rgba(167, 139, 250, 0.16)';
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.arc(cx, cy, radius * 0.24, 0, -rad, true);
            ctx.closePath();
            ctx.fill();

            ctx.strokeStyle = COLORS.arc;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(cx, cy, radius * 0.24, 0, -rad, true);
            ctx.stroke();
        }

        // Polopřímka ze středu k bodu P
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(px, py);
        ctx.stroke();

        // Kosinus = vodorovná úsečka na ose x
        if (state.visible.cos) {
            ctx.strokeStyle = COLORS.cos;
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(px, cy);
            ctx.stroke();
        }

        // Sinus = svislá úsečka z osy x k bodu P
        if (state.visible.sin) {
            ctx.strokeStyle = COLORS.sin;
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(px, cy);
            ctx.lineTo(px, py);
            ctx.stroke();
        }

        // Tangens = svislá tečna v x = 1
        if (state.visible.tan) {
            ctx.save();
            ctx.strokeStyle = 'rgba(34, 197, 94, 0.35)';
            ctx.setLineDash([4, 4]);
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(cx + radius, 0);
            ctx.lineTo(cx + radius, height);
            ctx.stroke();
            ctx.restore();

            if (trig.tan !== null && Math.abs(trig.cos) > 0.03 && Math.abs(trig.tan) <= 4) {
                const tx = cx + radius;
                const ty = cy - trig.tan * radius;

                ctx.save();
                ctx.strokeStyle = 'rgba(34, 197, 94, 0.55)';
                ctx.setLineDash([4, 4]);
                ctx.lineWidth = 1.5;
                ctx.beginPath();
                ctx.moveTo(cx, cy);
                ctx.lineTo(tx, ty);
                ctx.stroke();
                ctx.restore();

                ctx.strokeStyle = COLORS.tan;
                ctx.lineWidth = 4;
                ctx.beginPath();
                ctx.moveTo(tx, cy);
                ctx.lineTo(tx, ty);
                ctx.stroke();

                ctx.fillStyle = COLORS.tan;
                ctx.beginPath();
                ctx.arc(tx, ty, 4.5, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        // Kotangens = vodorovná tečna v y = 1
        if (state.visible.cot) {
            ctx.save();
            ctx.strokeStyle = 'rgba(245, 158, 11, 0.35)';
            ctx.setLineDash([4, 4]);
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(0, cy - radius);
            ctx.lineTo(width, cy - radius);
            ctx.stroke();
            ctx.restore();

            if (trig.cot !== null && Math.abs(trig.sin) > 0.03 && Math.abs(trig.cot) <= 4) {
                const kx = cx + trig.cot * radius;
                const ky = cy - radius;

                ctx.save();
                ctx.strokeStyle = 'rgba(245, 158, 11, 0.55)';
                ctx.setLineDash([4, 4]);
                ctx.lineWidth = 1.5;
                ctx.beginPath();
                ctx.moveTo(cx, cy);
                ctx.lineTo(kx, ky);
                ctx.stroke();
                ctx.restore();

                ctx.strokeStyle = COLORS.cot;
                ctx.lineWidth = 4;
                ctx.beginPath();
                ctx.moveTo(cx, ky);
                ctx.lineTo(kx, ky);
                ctx.stroke();

                ctx.fillStyle = COLORS.cot;
                ctx.beginPath();
                ctx.arc(kx, ky, 4.5, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        // Interaktivní bod P na kružnici
        ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
        ctx.beginPath();
        ctx.arc(px, py, 12, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(px, py, 6.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 13px sans-serif';
        ctx.fillText('P', px + 11, py - 10);
    }

    function getWaveGraphPadding() {
        return { left: 44, right: 20, top: 20, bottom: 32 };
    }

    function drawWaveGraph() {
        const setup = setupCanvas(waveCanvas);
        if (!setup) return;
        const { ctx, width, height } = setup;
        const pad = getWaveGraphPadding();
        const plotW = width - pad.left - pad.right;
        const plotH = height - pad.top - pad.bottom;
        const yMin = -2.5;
        const yMax = 2.5;

        const degToX = (deg) => pad.left + (deg / 360) * plotW;
        const valToY = (v) => pad.top + ((yMax - v) / (yMax - yMin)) * plotH;

        ctx.clearRect(0, 0, width, height);

        // Vodorovná mřížka a popisky osy Y
        ctx.font = '12px sans-serif';
        for (let yVal = -2; yVal <= 2; yVal += 0.5) {
            const y = valToY(yVal);
            ctx.strokeStyle = yVal === 0 ? COLORS.axis : COLORS.grid;
            ctx.lineWidth = yVal === 0 ? 1.5 : 1;
            ctx.beginPath();
            ctx.moveTo(pad.left, y);
            ctx.lineTo(pad.left + plotW, y);
            ctx.stroke();

            if (Number.isInteger(yVal)) {
                ctx.fillStyle = COLORS.muted;
                ctx.fillText(String(yVal), 12, y + 4);
            }
        }

        // Svislá mřížka a popisky osy X
        const xTicks = [
            { deg: 0, degLabel: '0°', radLabel: '0' },
            { deg: 90, degLabel: '90°', radLabel: 'π/2' },
            { deg: 180, degLabel: '180°', radLabel: 'π' },
            { deg: 270, degLabel: '270°', radLabel: '3π/2' },
            { deg: 360, degLabel: '360°', radLabel: '2π' }
        ];
        for (const tick of xTicks) {
            const x = degToX(tick.deg);
            ctx.strokeStyle = tick.deg === 0 ? COLORS.axis : COLORS.grid;
            ctx.lineWidth = tick.deg === 0 ? 1.5 : 1;
            ctx.beginPath();
            ctx.moveTo(x, pad.top);
            ctx.lineTo(x, pad.top + plotH);
            ctx.stroke();

            ctx.fillStyle = COLORS.muted;
            const label = state.xUnit === 'rad' ? tick.radLabel : tick.degLabel;
            ctx.fillText(label, x - 10, height - 10);
        }

        // Svislé čárkované asymptoty pro tan a cot
        function drawAsymptotes(angles, color) {
            ctx.save();
            ctx.strokeStyle = color;
            ctx.globalAlpha = 0.25;
            ctx.setLineDash([5, 5]);
            ctx.lineWidth = 1.2;
            for (const a of angles) {
                const x = degToX(a);
                ctx.beginPath();
                ctx.moveTo(x, pad.top);
                ctx.lineTo(x, pad.top + plotH);
                ctx.stroke();
            }
            ctx.restore();
        }

        if (state.visible.tan) drawAsymptotes([90, 270], COLORS.tan);
        if (state.visible.cot) drawAsymptotes([0, 180, 360], COLORS.cot);

        // Vykreslení křivky se správným přerušením u asymptot
        function plotFunction(fnKey, color) {
            ctx.save();
            ctx.beginPath();
            ctx.rect(pad.left, pad.top, plotW, plotH);
            ctx.clip();

            ctx.strokeStyle = color;
            ctx.lineWidth = 2.5;
            ctx.beginPath();

            const steps = 420;
            let prevVal = null;
            let drawing = false;

            for (let i = 0; i <= steps; i++) {
                const deg = (i / steps) * 360;
                const val = M.evalTrig(deg)[fnKey];

                if (val === null || Math.abs(val) > 6) {
                    drawing = false;
                    prevVal = null;
                    continue;
                }

                if (prevVal !== null && Math.abs(val - prevVal) > 3) {
                    drawing = false;
                }

                const x = degToX(deg);
                const y = valToY(val);

                if (!drawing) {
                    ctx.moveTo(x, y);
                    drawing = true;
                } else {
                    ctx.lineTo(x, y);
                }
                prevVal = val;
            }
            ctx.stroke();
            ctx.restore();
        }

        if (state.visible.cos) plotFunction('cos', COLORS.cos);
        if (state.visible.sin) plotFunction('sin', COLORS.sin);
        if (state.visible.tan) plotFunction('tan', COLORS.tan);
        if (state.visible.cot) plotFunction('cot', COLORS.cot);

        // Svislá kurzorová přímka aktuálního úhlu
        const cursorX = degToX(state.angleDeg);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(cursorX, pad.top);
        ctx.lineTo(cursorX, pad.top + plotH);
        ctx.stroke();

        // Body na aktivních křivkách pro aktuální úhel
        const current = M.evalTrig(state.angleDeg);
        for (const key of ['cos', 'sin', 'tan', 'cot']) {
            if (!state.visible[key]) continue;
            const v = current[key];
            if (v === null || v < yMin || v > yMax) continue;
            const cy = valToY(v);
            ctx.fillStyle = COLORS[key];
            ctx.beginPath();
            ctx.arc(cursorX, cy, 5.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#080d1a';
            ctx.lineWidth = 1.5;
            ctx.stroke();
        }
    }

    function renderCircleTab() {
        updateCircleUI();
        drawUnitCircle();
        drawWaveGraph();
    }

    function setAngle(rawDeg, allowSnap = true) {
        let deg = Math.max(0, Math.min(360, rawDeg));
        if (allowSnap && state.snapEnabled) {
            deg = M.snapAngle(deg, 4);
        }
        state.angleDeg = Math.round(deg * 2) / 2;
        renderCircleTab();
    }

    function stopAnimation() {
        state.animating = false;
        state.lastFrameTime = null;
        btnAnimate.textContent = 'Spustit animaci';
    }

    function animationLoop(timestamp) {
        if (!state.animating) return;
        if (state.lastFrameTime !== null) {
            const dt = (timestamp - state.lastFrameTime) / 1000;
            let next = state.angleDeg + state.animSpeed * dt;
            if (next >= 360) next -= 360;
            state.angleDeg = next;
            renderCircleTab();
        }
        state.lastFrameTime = timestamp;
        requestAnimationFrame(animationLoop);
    }

    // Tažení na jednotkové kružnici
    let draggingCircle = false;
    function updateAngleFromCirclePointer(clientX, clientY) {
        const rect = unitCanvas.getBoundingClientRect();
        const x = clientX - rect.left;
        const y = clientY - rect.top;
        const { cx, cy } = getUnitCircleMetrics(rect.width, rect.height);
        let deg = M.radToDeg(Math.atan2(cy - y, x - cx));
        deg = M.normalizeDeg(deg);
        setAngle(deg, true);
    }

    unitCanvas.addEventListener('pointerdown', (e) => {
        stopAnimation();
        draggingCircle = true;
        unitCanvas.setPointerCapture(e.pointerId);
        updateAngleFromCirclePointer(e.clientX, e.clientY);
    });
    unitCanvas.addEventListener('pointermove', (e) => {
        if (!draggingCircle) return;
        updateAngleFromCirclePointer(e.clientX, e.clientY);
    });
    unitCanvas.addEventListener('pointerup', () => { draggingCircle = false; });
    unitCanvas.addEventListener('pointercancel', () => { draggingCircle = false; });

    // Tažení v grafu funkcí
    let draggingWave = false;
    function updateAngleFromWavePointer(clientX) {
        const rect = waveCanvas.getBoundingClientRect();
        const pad = getWaveGraphPadding();
        const plotW = rect.width - pad.left - pad.right;
        const rel = (clientX - rect.left - pad.left) / plotW;
        const deg = Math.max(0, Math.min(360, rel * 360));
        setAngle(deg, true);
    }

    waveCanvas.addEventListener('pointerdown', (e) => {
        stopAnimation();
        draggingWave = true;
        waveCanvas.setPointerCapture(e.pointerId);
        updateAngleFromWavePointer(e.clientX);
    });
    waveCanvas.addEventListener('pointermove', (e) => {
        if (!draggingWave) return;
        updateAngleFromWavePointer(e.clientX);
    });
    waveCanvas.addEventListener('pointerup', () => { draggingWave = false; });
    waveCanvas.addEventListener('pointercancel', () => { draggingWave = false; });

    // Ovládací prvky Záložky 1
    angleSlider.addEventListener('input', (e) => {
        stopAnimation();
        setAngle(Number(e.target.value), true);
    });

    btnAnimate.addEventListener('click', () => {
        if (state.animating) {
            stopAnimation();
        } else {
            state.animating = true;
            state.lastFrameTime = null;
            btnAnimate.textContent = 'Pozastavit animaci';
            requestAnimationFrame(animationLoop);
        }
    });

    speedSlider.addEventListener('input', (e) => {
        state.animSpeed = Number(e.target.value);
    });

    snapToggle.addEventListener('change', (e) => {
        state.snapEnabled = e.target.checked;
    });

    unitToggle.addEventListener('change', (e) => {
        state.xUnit = e.target.value;
        drawWaveGraph();
    });

    quickAngleButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            stopAnimation();
            setAngle(Number(btn.dataset.angle), false);
        });
    });

    [
        [toggleSin, 'sin'],
        [toggleCos, 'cos'],
        [toggleTan, 'tan'],
        [toggleCot, 'cot']
    ].forEach(([el, key]) => {
        el.addEventListener('change', (e) => {
            state.visible[key] = e.target.checked;
            drawUnitCircle();
            drawWaveGraph();
        });
    });

    // --- ZÁLOŽKA 2: TRANSFORMACE GRAFU ---

    function updateTransformUI() {
        const { fn, A, B, C, D } = state.transform;
        valA.textContent = A.toFixed(1);
        valB.textContent = B.toFixed(2);
        valC.textContent = `${C}°`;
        valD.textContent = D.toFixed(2);

        const cSign = C >= 0 ? `+ ${C}°` : `- ${Math.abs(C)}°`;
        const dPart = D === 0 ? '' : (D > 0 ? ` + ${D.toFixed(2)}` : ` - ${Math.abs(D).toFixed(2)}`);
        const inner = C === 0 ? `${B.toFixed(2)}·x` : `${B.toFixed(2)}·x ${cSign}`;
        transformFormula.textContent = `y = ${A.toFixed(1)} · ${fn}(${inner})${dPart}`;

        const basePeriodDeg = fn === 'tan' ? 180 : 360;
        const periodDeg = basePeriodDeg / Math.abs(B);
        if (fn === 'tan') {
            transformInfo.textContent = `Perioda: ${periodDeg.toFixed(1)}° | Obor hodnot: (-∞, ∞)`;
        } else {
            const minY = D - Math.abs(A);
            const maxY = D + Math.abs(A);
            transformInfo.textContent = `Perioda: ${periodDeg.toFixed(1)}° | Obor hodnot: [${minY.toFixed(2)}, ${maxY.toFixed(2)}]`;
        }
    }

    function drawTransformGraph() {
        const setup = setupCanvas(transformCanvas);
        if (!setup) return;
        const { ctx, width, height } = setup;
        const pad = { left: 46, right: 20, top: 20, bottom: 32 };
        const plotW = width - pad.left - pad.right;
        const plotH = height - pad.top - pad.bottom;

        const xMin = -2 * Math.PI;
        const xMax = 2 * Math.PI;
        const yMin = -4;
        const yMax = 4;

        const radToX = (r) => pad.left + ((r - xMin) / (xMax - xMin)) * plotW;
        const valToY = (v) => pad.top + ((yMax - v) / (yMax - yMin)) * plotH;

        ctx.clearRect(0, 0, width, height);

        // Vodorovná mřížka
        ctx.font = '12px sans-serif';
        for (let yVal = -4; yVal <= 4; yVal++) {
            const y = valToY(yVal);
            ctx.strokeStyle = yVal === 0 ? COLORS.axis : COLORS.grid;
            ctx.lineWidth = yVal === 0 ? 1.5 : 1;
            ctx.beginPath();
            ctx.moveTo(pad.left, y);
            ctx.lineTo(pad.left + plotW, y);
            ctx.stroke();

            ctx.fillStyle = COLORS.muted;
            ctx.fillText(String(yVal), 14, y + 4);
        }

        // Svislá mřížka po π/2
        const xTicks = [
            { r: -2 * Math.PI, label: '-2π' },
            { r: -1.5 * Math.PI, label: '-3π/2' },
            { r: -Math.PI, label: '-π' },
            { r: -0.5 * Math.PI, label: '-π/2' },
            { r: 0, label: '0' },
            { r: 0.5 * Math.PI, label: 'π/2' },
            { r: Math.PI, label: 'π' },
            { r: 1.5 * Math.PI, label: '3π/2' },
            { r: 2 * Math.PI, label: '2π' }
        ];
        for (const tick of xTicks) {
            const x = radToX(tick.r);
            ctx.strokeStyle = tick.r === 0 ? COLORS.axis : COLORS.grid;
            ctx.lineWidth = tick.r === 0 ? 1.5 : 1;
            ctx.beginPath();
            ctx.moveTo(x, pad.top);
            ctx.lineTo(x, pad.top + plotH);
            ctx.stroke();

            ctx.fillStyle = COLORS.muted;
            ctx.fillText(tick.label, x - 12, height - 10);
        }

        function drawCurve(fn, A, B, C, D, color, dashed) {
            ctx.save();
            ctx.beginPath();
            ctx.rect(pad.left, pad.top, plotW, plotH);
            ctx.clip();

            ctx.strokeStyle = color;
            ctx.lineWidth = dashed ? 1.8 : 3;
            if (dashed) ctx.setLineDash([6, 5]);
            ctx.beginPath();

            const steps = 600;
            let prevVal = null;
            let drawing = false;

            for (let i = 0; i <= steps; i++) {
                const xRad = xMin + (i / steps) * (xMax - xMin);
                const val = M.evalTransformed(fn, xRad, A, B, C, D);
                if (val === null || Math.abs(val) > 8) {
                    drawing = false;
                    prevVal = null;
                    continue;
                }
                if (prevVal !== null && Math.abs(val - prevVal) > 4) {
                    drawing = false;
                }
                const x = radToX(xRad);
                const y = valToY(val);
                if (!drawing) {
                    ctx.moveTo(x, y);
                    drawing = true;
                } else {
                    ctx.lineTo(x, y);
                }
                prevVal = val;
            }
            ctx.stroke();
            ctx.restore();
        }

        const { fn, A, B, C, D } = state.transform;
        const color = COLORS[fn];
        // Základní funkce čárkovaně
        drawCurve(fn, 1, 1, 0, 0, 'rgba(148, 163, 184, 0.5)', true);
        // Transformovaná funkce plnou barvou
        drawCurve(fn, A, B, C, D, color, false);
    }

    function renderTransformTab() {
        updateTransformUI();
        drawTransformGraph();
    }

    transformFn.addEventListener('change', (e) => {
        state.transform.fn = e.target.value;
        renderTransformTab();
    });
    paramA.addEventListener('input', (e) => {
        state.transform.A = Number(e.target.value);
        renderTransformTab();
    });
    paramB.addEventListener('input', (e) => {
        state.transform.B = Number(e.target.value);
        renderTransformTab();
    });
    paramC.addEventListener('input', (e) => {
        state.transform.C = Number(e.target.value);
        renderTransformTab();
    });
    paramD.addEventListener('input', (e) => {
        state.transform.D = Number(e.target.value);
        renderTransformTab();
    });
    btnResetTransform.addEventListener('click', () => {
        state.transform = { fn: 'sin', A: 1, B: 1, C: 0, D: 0 };
        transformFn.value = 'sin';
        paramA.value = '1';
        paramB.value = '1';
        paramC.value = '0';
        paramD.value = '0';
        renderTransformTab();
    });

    // --- ZÁLOŽKA 3: KVÍZ ---

    function updateQuizStats() {
        quizScore.textContent = `Skóre: ${state.quiz.score} / ${state.quiz.total}`;
        quizStreak.textContent = `Série: ${state.quiz.streak}`;
    }

    function loadNewQuizQuestion() {
        const q = M.generateQuizQuestion();
        state.quiz.current = q;
        state.quiz.answered = false;

        quizQuestion.textContent = q.prompt;
        quizFeedback.textContent = '';
        quizFeedback.className = 'quiz-feedback';
        btnQuizShowCircle.classList.add('hidden');
        quizOptions.textContent = '';

        for (const option of q.options) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'quiz-opt-btn';
            btn.textContent = option;
            btn.addEventListener('click', () => handleQuizAnswer(btn, option));
            quizOptions.appendChild(btn);
        }
    }

    function handleQuizAnswer(clickedBtn, chosen) {
        if (state.quiz.answered) return;
        state.quiz.answered = true;
        state.quiz.total++;

        const q = state.quiz.current;
        const isCorrect = chosen === q.correctAnswer;

        if (isCorrect) {
            state.quiz.score++;
            state.quiz.streak++;
            clickedBtn.classList.add('correct');
            quizFeedback.textContent = `Správně! ${q.explanation}`;
            quizFeedback.className = 'quiz-feedback ok';
        } else {
            state.quiz.streak = 0;
            clickedBtn.classList.add('wrong');
            for (const btn of quizOptions.querySelectorAll('.quiz-opt-btn')) {
                if (btn.textContent === q.correctAnswer) {
                    btn.classList.add('correct');
                }
            }
            quizFeedback.textContent = `Špatně. Správná odpověď je ${q.correctAnswer}. ${q.explanation}`;
            quizFeedback.className = 'quiz-feedback err';
        }

        for (const btn of quizOptions.querySelectorAll('.quiz-opt-btn')) {
            btn.disabled = true;
        }

        btnQuizShowCircle.classList.remove('hidden');
        updateQuizStats();
    }

    btnQuizNext.addEventListener('click', loadNewQuizQuestion);
    btnQuizShowCircle.addEventListener('click', () => {
        if (!state.quiz.current) return;
        stopAnimation();
        state.angleDeg = state.quiz.current.hintDeg;
        switchTab('circle');
    });

    // --- PŘEPÍNÁNÍ ZÁLOŽEK A RESIZE ---

    function switchTab(tabName) {
        state.activeTab = tabName;
        if (tabName !== 'circle') {
            stopAnimation();
        }
        tabButtons.forEach((btn) => {
            btn.classList.toggle('active', btn.dataset.tab === tabName);
        });
        tabPanels.forEach((panel) => {
            panel.classList.toggle('active', panel.id === `tab-${tabName}`);
        });

        if (tabName === 'circle') renderCircleTab();
        if (tabName === 'transform') renderTransformTab();
    }

    tabButtons.forEach((btn) => {
        btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    window.addEventListener('resize', () => {
        if (state.activeTab === 'circle') renderCircleTab();
        if (state.activeTab === 'transform') renderTransformTab();
    });

    // Počáteční vykreslení aplikace
    renderCircleTab();
    renderTransformTab();
    updateQuizStats();
    loadNewQuizQuestion();
})();
