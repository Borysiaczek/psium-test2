/* =========================================================
   PSiUM · Test 2 Mastery — Laboratoria Interaktywne 1-4
   ========================================================= */

(function () {
  const { math, setupCanvas } = window.PSIUM;

  /* ---------------------------------------------------------
     LAB 1: Profilowanie i Wizualizacja (lab-viz)
     --------------------------------------------------------- */
  window.PSIUM.labs['lab-viz'] = function mountLabViz(container) {
    const presets1D = {
      sym: { label: 'Symetryczny (Wzrost)', data: [162, 166, 168, 170, 172, 173, 174, 175, 176, 178, 179, 181, 183, 185, 188] },
      skew: { label: 'Zarobki + Prezes (Skośny)', data: [3.8, 4.1, 4.3, 4.5, 4.8, 5.0, 5.2, 5.5, 5.9, 6.2, 6.8, 7.5, 8.2, 11.0, 28.0] },
      bimodal: { label: 'Dwumodalny (2 grupy)', data: [18, 20, 21, 22, 22, 24, 25, 48, 50, 52, 53, 54, 55, 57, 59] }
    };

    const data4D = [
      { id: 1, cls: 'Kawalerka', metraz: 26, cena: 340, dystans: 1.5, pietro: 4 },
      { id: 2, cls: 'Kawalerka', metraz: 30, cena: 375, dystans: 2.1, pietro: 2 },
      { id: 3, cls: 'Kawalerka', metraz: 32, cena: 390, dystans: 1.8, pietro: 5 },
      { id: 4, cls: 'Kawalerka', metraz: 28, cena: 330, dystans: 3.4, pietro: 1 },
      { id: 5, cls: 'Mieszkanie', metraz: 52, cena: 580, dystans: 3.8, pietro: 3 },
      { id: 6, cls: 'Mieszkanie', metraz: 58, cena: 620, dystans: 4.5, pietro: 6 },
      { id: 7, cls: 'Mieszkanie', metraz: 63, cena: 660, dystans: 4.1, pietro: 4 },
      { id: 8, cls: 'Mieszkanie', metraz: 55, cena: 590, dystans: 5.2, pietro: 2 },
      { id: 9, cls: 'Apartament', metraz: 92, cena: 1120, dystans: 1.1, pietro: 8 },
      { id: 10, cls: 'Apartament', metraz: 105, cena: 1290, dystans: 0.9, pietro: 10 },
      { id: 11, cls: 'Apartament', metraz: 112, cena: 1380, dystans: 1.4, pietro: 9 },
      { id: 12, cls: 'Apartament', metraz: 98, cena: 1190, dystans: 1.8, pietro: 7 }
    ];

    let activeTab = '1d';
    let currentData = presets1D.skew.data.slice();
    let bins = 6;
    let selectedRow = 8; // Apt 1

    container.innerHTML = `
      <div class="lab-box">
        <div class="lab-header">
          <div>
            <span class="lab-badge">Interaktywne Laboratorium 01</span>
            <h3 class="lab-title">Eksplorator Rozkładu & Wielowymiarowych Wykresów</h3>
          </div>
          <div class="lab-tabs">
            <button class="btn active" data-tab="1d">Histogram + Boxplot (1D)</button>
            <button class="btn" data-tab="md">Scatter + Heatmap + Parallel (4D)</button>
          </div>
        </div>

        <div id="viz-panel-1d">
          <div class="lab-controls">
            <div class="control-group">
              <label>Zestaw danych:</label>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <button class="btn" data-preset="sym">Symetryczny</button>
                <button class="btn active" data-preset="skew">Zarobki + Prezes</button>
                <button class="btn" data-preset="bimodal">Dwumodalny</button>
              </div>
            </div>
            <div class="control-group">
              <label>Liczba przedziałów (binów): <strong id="viz-bins-lbl">6</strong></label>
              <input id="viz-bins" type="range" min="3" max="14" value="6">
            </div>
            <div class="control-group">
              <label>Dodaj wartość:</label>
              <div style="display:flex;gap:6px;">
                <input id="viz-add-val" type="number" step="0.5" value="35" style="width:78px;">
                <button id="viz-add-btn" class="btn btn-emerald">+ Dodaj</button>
                <button id="viz-pop-btn" class="btn btn-rose">Cofnij</button>
              </div>
            </div>
          </div>
          <div class="lab-canvas-wrap">
            <canvas id="viz-canvas-1d"></canvas>
          </div>
          <div class="stats-strip" id="viz-stats-1d"></div>
          <div class="lab-log" id="viz-insight-1d"></div>
        </div>

        <div id="viz-panel-md" hidden>
          <div class="lab-controls">
            <div class="control-group inline">
              <label>Podświetl obserwację (wiersz):</label>
              <select id="viz-row-select">
                ${data4D.map((r, i) => `<option value="${i}" ${i === selectedRow ? 'selected' : ''}>#${r.id} ${r.cls} (${r.metraz}m², ${r.cena}k, ${r.dystans}km, p.${r.pietro})</option>`).join('')}
              </select>
            </div>
            <span style="font-size:12.5px;color:var(--text-muted);">Kolory: <span style="color:#38bdf8">● Kawalerka</span> · <span style="color:#10b981">● Mieszkanie</span> · <span style="color:#f59e0b">● Apartament</span></span>
          </div>
          <div class="lab-canvas-wrap">
            <canvas id="viz-canvas-md"></canvas>
          </div>
          <div class="lab-log">
            <strong>Jak czytać powyższe 3 wykresy razem:</strong> Po lewej <strong>Scatter Plot</strong> (Metraż vs Cena) pokazuje silną zależność dodatnią i 3 grupy. W środku <strong>Mapa ciepła korelacji</strong> potwierdza korelację <code>r ≈ +0.99</code> między metrażem a ceną oraz ujemną korelację dystansu z piętrem. Po prawej <strong>Współrzędne równoległe</strong> pokazują cały profil 4D wybranego wiersza na tle reszty (zauważ, jak Apartamenty idą wysoko na Metrażu/Cenie/Piętrze i nisko na Dystansie!).
          </div>
        </div>
      </div>
    `;

    const tabBtns = container.querySelectorAll('[data-tab]');
    const panel1d = container.querySelector('#viz-panel-1d');
    const panelMd = container.querySelector('#viz-panel-md');

    function draw1D() {
      const canvas = container.querySelector('#viz-canvas-1d');
      const { ctx, width } = setupCanvas(canvas, null, 330);
      ctx.clearRect(0, 0, width, 330);

      const sorted = math.sorted(currentData);
      const n = sorted.length;
      const minV = sorted[0];
      const maxV = sorted[n - 1];
      const span = maxV - minV || 1;
      const meanV = math.mean(sorted);
      const medV = math.median(sorted);
      const q1 = math.quantile(sorted, 0.25);
      const q3 = math.quantile(sorted, 0.75);
      const iqr = q3 - q1;
      const sd = math.std(sorted, true);

      // Draw Histogram (top 200px)
      const padL = 42, padR = 24, padT = 22;
      const plotW = width - padL - padR;
      const histH = 165;

      const counts = new Array(bins).fill(0);
      const binW = span / bins;
      for (const v of sorted) {
        let idx = Math.floor((v - minV) / binW);
        if (idx >= bins) idx = bins - 1;
        if (idx < 0) idx = 0;
        counts[idx]++;
      }
      const maxC = Math.max(...counts, 1);

      // Grid lines
      ctx.strokeStyle = '#22222b';
      ctx.lineWidth = 1;
      for (let g = 0; g <= 4; g++) {
        const y = padT + histH - (g / 4) * histH;
        ctx.beginPath();
        ctx.moveTo(padL, y);
        ctx.lineTo(padL + plotW, y);
        ctx.stroke();
      }

      // Bars (touching!)
      const barPxW = plotW / bins;
      counts.forEach((c, i) => {
        const bh = (c / maxC) * (histH - 12);
        const x = padL + i * barPxW;
        const y = padT + histH - bh;
        ctx.fillStyle = 'rgba(99, 102, 241, 0.65)';
        ctx.strokeStyle = '#818cf8';
        ctx.lineWidth = 1;
        ctx.fillRect(x, y, barPxW, bh);
        ctx.strokeRect(x, y, barPxW, bh);
        if (c > 0) {
          ctx.fillStyle = '#e4e4e7';
          ctx.font = '11px Consolas, monospace';
          ctx.textAlign = 'center';
          ctx.fillText(c, x + barPxW / 2, y - 4);
        }
      });

      const toX = v => padL + ((v - minV) / span) * plotW;

      // Mean & Median vertical lines in histogram
      const mx = toX(meanV);
      const medx = toX(medV);
      ctx.setLineDash([5, 4]);
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(mx, padT); ctx.lineTo(mx, padT + histH); ctx.stroke();

      ctx.strokeStyle = '#10b981';
      ctx.beginPath(); ctx.moveTo(medx, padT); ctx.lineTo(medx, padT + histH); ctx.stroke();
      ctx.setLineDash([]);

      // Legend
      ctx.font = '12px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillStyle = '#f59e0b';
      ctx.fillText(`--- Średnia: ${math.round(meanV, 2)}`, padL + 6, 15);
      ctx.fillStyle = '#10b981';
      ctx.fillText(`--- Mediana: ${math.round(medV, 2)}`, padL + 150, 15);

      // Draw Boxplot (bottom area y=225..290)
      const boxY = 248;
      const boxH = 34;
      const lowFence = q1 - 1.5 * iqr;
      const highFence = q3 + 1.5 * iqr;
      const inliers = sorted.filter(v => v >= lowFence && v <= highFence);
      const outliers = sorted.filter(v => v < lowFence || v > highFence);
      const whiskerLow = inliers.length ? inliers[0] : q1;
      const whiskerHigh = inliers.length ? inliers[inliers.length - 1] : q3;

      ctx.fillStyle = '#71717a';
      ctx.font = '11.5px sans-serif';
      ctx.fillText('Boxplot (IQR):', padL, 218);

      // Whisker line
      ctx.strokeStyle = '#a1a1aa';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(toX(whiskerLow), boxY);
      ctx.lineTo(toX(q1), boxY);
      ctx.moveTo(toX(q3), boxY);
      ctx.lineTo(toX(whiskerHigh), boxY);
      ctx.stroke();

      // Whisker caps
      ctx.beginPath();
      ctx.moveTo(toX(whiskerLow), boxY - 10); ctx.lineTo(toX(whiskerLow), boxY + 10);
      ctx.moveTo(toX(whiskerHigh), boxY - 10); ctx.lineTo(toX(whiskerHigh), boxY + 10);
      ctx.stroke();

      // Box Q1..Q3
      const q1x = toX(q1), q3x = toX(q3);
      ctx.fillStyle = 'rgba(56, 189, 248, 0.22)';
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.fillRect(q1x, boxY - boxH / 2, Math.max(2, q3x - q1x), boxH);
      ctx.strokeRect(q1x, boxY - boxH / 2, Math.max(2, q3x - q1x), boxH);

      // Median in box
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(medx, boxY - boxH / 2);
      ctx.lineTo(medx, boxY + boxH / 2);
      ctx.stroke();

      // Outliers
      outliers.forEach(o => {
        ctx.fillStyle = '#f43f5e';
        ctx.beginPath();
        ctx.arc(toX(o), boxY, 5, 0, Math.PI * 2);
        ctx.fill();
      });

      // Axis ticks
      ctx.strokeStyle = '#373743';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(padL, 295);
      ctx.lineTo(padL + plotW, 295);
      ctx.stroke();

      ctx.fillStyle = '#a1a1aa';
      ctx.font = '11px Consolas, monospace';
      ctx.textAlign = 'center';
      for (let t = 0; t <= 5; t++) {
        const v = minV + (t / 5) * span;
        const x = padL + (t / 5) * plotW;
        ctx.fillText(math.round(v, 1), x, 312);
      }

      // Stats strip
      container.querySelector('#viz-stats-1d').innerHTML = `
        <div class="stat-tile"><div class="stat-tile-label">Średnia</div><div class="stat-tile-val" style="color:#fbbf24">${math.round(meanV, 2)}</div></div>
        <div class="stat-tile"><div class="stat-tile-label">Mediana (Q2)</div><div class="stat-tile-val" style="color:#34d399">${math.round(medV, 2)}</div></div>
        <div class="stat-tile"><div class="stat-tile-label">Odch. std (s)</div><div class="stat-tile-val">${math.round(sd, 2)}</div></div>
        <div class="stat-tile"><div class="stat-tile-label">Q1 / Q3</div><div class="stat-tile-val">${math.round(q1, 1)} / ${math.round(q3, 1)}</div></div>
        <div class="stat-tile"><div class="stat-tile-label">IQR (Q3−Q1)</div><div class="stat-tile-val" style="color:#38bdf8">${math.round(iqr, 2)}</div></div>
        <div class="stat-tile"><div class="stat-tile-label">Outliery (1.5·IQR)</div><div class="stat-tile-val" style="color:#fb7185">${outliers.length ? outliers.join(', ') : 'Brak'}</div></div>
      `;

      const skewMsg = Math.abs(meanV - medV) < 0.08 * sd
        ? 'Średnia ≈ Mediana — rozkład jest niemal symetryczny.'
        : (meanV > medV
          ? 'Średnia > Mediana — rozkład ciągnie ogon w prawo (skośność dodatnia). Zobacz, jak boxplot przesunął pudełko w lewo!'
          : 'Średnia < Mediana — rozkład ciągnie ogon w lewo (skośność ujemna).');
      container.querySelector('#viz-insight-1d').innerHTML = `<strong>Diagnoza:</strong> n = ${n}. ${skewMsg}`;
    }

    function drawMD() {
      const canvas = container.querySelector('#viz-canvas-md');
      const { ctx, width } = setupCanvas(canvas, null, 330);
      ctx.clearRect(0, 0, width, 330);

      const colColors = { Kawalerka: '#38bdf8', Mieszkanie: '#10b981', Apartament: '#f59e0b' };
      const padY = 38;
      const h = 250;

      // Divide into 3 subpanels
      const w1 = width * 0.31;
      const w2 = width * 0.31;
      const w3 = width * 0.34;
      const x1 = 16;
      const x2 = x1 + w1 + 22;
      const x3 = x2 + w2 + 24;

      // --- Panel 1: Scatter (Metraz vs Cena) ---
      ctx.fillStyle = '#e4e4e7';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('1. Scatter: Metraż vs Cena', x1, 20);

      ctx.strokeStyle = '#373743';
      ctx.strokeRect(x1, padY, w1, h);
      data4D.forEach((r, idx) => {
        const px = x1 + 14 + ((r.metraz - 20) / 100) * (w1 - 28);
        const py = padY + h - 14 - ((r.cena - 250) / 1200) * (h - 28);
        ctx.fillStyle = colColors[r.cls];
        ctx.beginPath();
        ctx.arc(px, py, idx === selectedRow ? 7 : 4.5, 0, Math.PI * 2);
        ctx.fill();
        if (idx === selectedRow) {
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 2;
          ctx.stroke();
        }
      });

      // --- Panel 2: Correlation Heatmap ---
      ctx.fillStyle = '#e4e4e7';
      ctx.font = 'bold 12px sans-serif';
      ctx.fillText('2. Mapa ciepła korelacji', x2, 20);

      const keys = ['metraz', 'cena', 'dystans', 'pietro'];
      const shortKeys = ['Metr', 'Cena', 'Dyst', 'Pięt'];
      const cellS = Math.min(w2 / 4.8, h / 4.8);
      const hmX = x2 + 34;
      const hmY = padY + 26;

      keys.forEach((k1, i) => {
        ctx.fillStyle = '#a1a1aa';
        ctx.font = '11px sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText(shortKeys[i], hmX - 6, hmY + i * cellS + cellS / 2 + 4);
        ctx.textAlign = 'center';
        ctx.fillText(shortKeys[i], hmX + i * cellS + cellS / 2, hmY - 6);

        keys.forEach((k2, j) => {
          const r = math.pearson(data4D.map(d => d[k1]), data4D.map(d => d[k2]));
          let bg;
          if (r >= 0) {
            bg = `rgba(99, 102, 241, ${0.15 + 0.75 * r})`;
          } else {
            bg = `rgba(244, 63, 94, ${0.15 + 0.75 * Math.abs(r)})`;
          }
          const cx = hmX + j * cellS;
          const cy = hmY + i * cellS;
          ctx.fillStyle = bg;
          ctx.fillRect(cx, cy, cellS - 2, cellS - 2);
          ctx.fillStyle = '#f4f4f5';
          ctx.font = '10.5px Consolas, monospace';
          ctx.fillText(r.toFixed(2), cx + cellS / 2 - 1, cy + cellS / 2 + 4);
        });
      });

      // --- Panel 3: Parallel Coordinates ---
      ctx.fillStyle = '#e4e4e7';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('3. Współrzędne równoległe (4D)', x3, 20);

      const mins = {}, maxs = {};
      keys.forEach(k => {
        const vals = data4D.map(d => d[k]);
        mins[k] = Math.min(...vals);
        maxs[k] = Math.max(...vals);
      });

      const axisStep = (w3 - 30) / (keys.length - 1);
      const axisXs = keys.map((_, i) => x3 + 15 + i * axisStep);

      // Draw axes
      keys.forEach((k, i) => {
        ctx.strokeStyle = '#525263';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(axisXs[i], padY + 12);
        ctx.lineTo(axisXs[i], padY + h - 14);
        ctx.stroke();
        ctx.fillStyle = '#a1a1aa';
        ctx.font = '11px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(shortKeys[i], axisXs[i], padY + h + 4);
      });

      // Draw lines (non-selected first, selected last)
      const drawPoly = (r, isSel) => {
        ctx.strokeStyle = isSel ? '#ffffff' : colColors[r.cls];
        ctx.globalAlpha = isSel ? 1 : 0.45;
        ctx.lineWidth = isSel ? 3 : 1.5;
        ctx.beginPath();
        keys.forEach((k, i) => {
          const norm = (r[k] - mins[k]) / (maxs[k] - mins[k] || 1);
          const py = padY + h - 14 - norm * (h - 26);
          if (i === 0) ctx.moveTo(axisXs[i], py);
          else ctx.lineTo(axisXs[i], py);
        });
        ctx.stroke();
        ctx.globalAlpha = 1;
      };

      data4D.forEach((r, idx) => { if (idx !== selectedRow) drawPoly(r, false); });
      drawPoly(data4D[selectedRow], true);
    }

    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeTab = btn.dataset.tab;
        panel1d.hidden = activeTab !== '1d';
        panelMd.hidden = activeTab !== 'md';
        if (activeTab === '1d') draw1D(); else drawMD();
      });
    });

    container.querySelectorAll('[data-preset]').forEach(btn => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('[data-preset]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentData = presets1D[btn.dataset.preset].data.slice();
        draw1D();
      });
    });

    container.querySelector('#viz-bins').addEventListener('input', e => {
      bins = parseInt(e.target.value, 10);
      container.querySelector('#viz-bins-lbl').textContent = bins;
      draw1D();
    });

    container.querySelector('#viz-add-btn').addEventListener('click', () => {
      const val = parseFloat(container.querySelector('#viz-add-val').value);
      if (!isNaN(val)) {
        currentData.push(val);
        draw1D();
      }
    });

    container.querySelector('#viz-pop-btn').addEventListener('click', () => {
      if (currentData.length > 4) {
        currentData.pop();
        draw1D();
      }
    });

    container.querySelector('#viz-row-select').addEventListener('change', e => {
      selectedRow = parseInt(e.target.value, 10);
      drawMD();
    });

    draw1D();
  };

  /* ---------------------------------------------------------
     LAB 2: Czyszczenie danych (lab-clean)
     --------------------------------------------------------- */
  window.PSIUM.labs['lab-clean'] = function mountLabClean(container) {
    // Base dataset: [Metraż, Cena_tys] with missing & extreme outlier
    const baseRows = [
      { id: 1, m2: 32, cena: 350 },
      { id: 2, m2: 38, cena: 410 },
      { id: 3, m2: 45, cena: 470 },
      { id: 4, m2: 50, cena: null }, // MISSING!
      { id: 5, m2: 54, cena: 550 },
      { id: 6, m2: 60, cena: 610 },
      { id: 7, m2: 65, cena: null }, // MISSING!
      { id: 8, m2: 72, cena: 730 },
      { id: 9, m2: 48, cena: 495 },
      { id: 10, m2: 52, cena: 3200 } // EXTREME OUTLIER (error: 3200k instead of 520k!)
    ];

    let imputeMethod = 'median';
    let outlierMethod = 'iqr';
    let iqrMult = 1.5;
    let zThresh = 3.0;
    let includeSecondOutlier = false;

    container.innerHTML = `
      <div class="lab-box">
        <div class="lab-header">
          <div>
            <span class="lab-badge">Interaktywne Laboratorium 02</span>
            <h3 class="lab-title">Symulator Imputacji Braków i Efektu Maskowania</h3>
          </div>
          <button id="clean-toggle-out2" class="btn btn-amber">+ Dodaj drugi błąd (4500 tys.)</button>
        </div>

        <div class="lab-controls">
          <div class="control-group">
            <label>Metoda imputacji braków (wiersze #4 i #7):</label>
            <select id="clean-impute">
              <option value="drop">Usuń wiersze z brakiem (Listwise)</option>
              <option value="mean">Średnia arytmetyczna</option>
              <option value="median" selected>Mediana (odporna)</option>
              <option value="knn">KNN (k=2 wg Metrażu!)</option>
            </select>
          </div>
          <div class="control-group">
            <label>Detektor outlierów:</label>
            <select id="clean-out-method">
              <option value="iqr" selected>Reguła IQR (Tukey)</option>
              <option value="zscore">Z-score (|z| &gt; próg)</option>
            </select>
          </div>
          <div class="control-group" id="clean-iqr-wrap">
            <label>Mnożnik IQR: <strong id="clean-iqr-lbl">1.5</strong></label>
            <input id="clean-iqr-k" type="range" min="1.0" max="3.0" step="0.5" value="1.5">
          </div>
          <div class="control-group" id="clean-z-wrap" hidden>
            <label>Próg |Z|: <strong id="clean-z-lbl">3.0</strong></label>
            <input id="clean-z-k" type="range" min="1.5" max="3.5" step="0.5" value="3.0">
          </div>
        </div>

        <div class="table-wrap" id="clean-table-wrap"></div>
        <div class="stats-strip" id="clean-stats"></div>
        <div class="lab-log" id="clean-log"></div>
      </div>
    `;

    function render() {
      let rows = baseRows.map(r => Object.assign({}, r, { wasMissing: r.cena === null }));
      if (includeSecondOutlier) {
        rows.push({ id: 11, m2: 40, cena: 4500, wasMissing: false });
      }

      const validVals = rows.filter(r => r.cena !== null).map(r => r.cena);
      const rawMean = math.mean(validVals);
      const rawMed = math.median(validVals);

      // Imputation step
      let imputedNote = '';
      if (imputeMethod === 'drop') {
        rows = rows.filter(r => r.cena !== null);
        imputedNote = 'Usunięto 2 wiersze z brakami (strata 20% obserwacji!).';
      } else if (imputeMethod === 'mean') {
        rows.forEach(r => { if (r.wasMissing) r.cena = Math.round(rawMean); });
        imputedNote = `Uzupełniono średnią (${Math.round(rawMean)} tys.) — zauważ, jak bardzo błąd 3200 zatruł średnią imputację!`;
      } else if (imputeMethod === 'median') {
        rows.forEach(r => { if (r.wasMissing) r.cena = Math.round(rawMed); });
        imputedNote = `Uzupełniono medianą (${Math.round(rawMed)} tys.) — outlier nie popsuł imputacji.`;
      } else if (imputeMethod === 'knn') {
        const known = rows.filter(r => !r.wasMissing);
        rows.forEach(r => {
          if (r.wasMissing) {
            const nearest = known
              .slice()
              .sort((a, b) => Math.abs(a.m2 - r.m2) - Math.abs(b.m2 - r.m2))
              .slice(0, 2);
            r.cena = Math.round(math.mean(nearest.map(x => x.cena)));
          }
        });
        imputedNote = 'KNN znalazł 2 najbliższe mieszkania pod względem metrażu (~50m² i ~65m²) — wyliczył bardzo realistyczne ceny!';
      }

      // Outlier detection after imputation
      const vals = rows.map(r => r.cena);
      const sorted = math.sorted(vals);
      const q1 = math.quantile(sorted, 0.25);
      const q3 = math.quantile(sorted, 0.75);
      const iqr = q3 - q1;
      const lowFence = q1 - iqrMult * iqr;
      const highFence = q3 + iqrMult * iqr;
      const meanAfter = math.mean(vals);
      const sdAfter = math.std(vals, true);

      let flaggedCount = 0;
      rows.forEach(r => {
        const z = sdAfter ? (r.cena - meanAfter) / sdAfter : 0;
        r.z = z;
        if (outlierMethod === 'iqr') {
          r.isOutlier = r.cena < lowFence || r.cena > highFence;
        } else {
          r.isOutlier = Math.abs(z) > zThresh;
        }
        if (r.isOutlier) flaggedCount++;
      });

      container.querySelector('#clean-table-wrap').innerHTML = `
        <table class="data-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Metraż [m²]</th>
              <th>Cena [tys. zł]</th>
              <th>Status imputacji</th>
              <th>Z-score</th>
              <th>Werdykt detektora</th>
            </tr>
          </thead>
          <tbody>
            ${rows.map(r => `
              <tr>
                <td>${r.id}</td>
                <td>${r.m2} m²</td>
                <td><strong>${r.cena}</strong></td>
                <td>${r.wasMissing ? '<span style="color:#38bdf8">Uzupełniono</span>' : 'Oryginał'}</td>
                <td style="font-family:var(--font-mono)">${r.z.toFixed(2)}</td>
                <td>${r.isOutlier
                  ? '<span style="color:#fb7185;font-weight:700;">⚠️ OUTLIER!</span>'
                  : '<span style="color:#34d399;">OK</span>'}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      `;

      container.querySelector('#clean-stats').innerHTML = `
        <div class="stat-tile"><div class="stat-tile-label">Średnia po imp.</div><div class="stat-tile-val">${Math.round(meanAfter)}</div></div>
        <div class="stat-tile"><div class="stat-tile-label">Odch. std (s)</div><div class="stat-tile-val">${Math.round(sdAfter)}</div></div>
        <div class="stat-tile"><div class="stat-tile-label">Górny płot IQR</div><div class="stat-tile-val">${Math.round(highFence)}</div></div>
        <div class="stat-tile"><div class="stat-tile-label">Złapanych outlierów</div><div class="stat-tile-val" style="color:${flaggedCount ? '#fb7185' : '#fbbf24'}">${flaggedCount}</div></div>
      `;

      let maskAlert = '';
      if (outlierMethod === 'zscore' && flaggedCount === 0) {
        maskAlert = '<br><span style="color:#fb7185;font-weight:600;">EFEKT MASKOWANIA ZADZIAŁAŁ!</span> Z-score nie złapał ANI JEDNEGO błędu (3200 / 4500), bo same outliery napompowały odchylenie standardowe <code>s</code>! Przełącz na IQR!';
      }
      container.querySelector('#clean-log').innerHTML = `<strong>Imputacja:</strong> ${imputedNote}${maskAlert}`;
    }

    container.querySelector('#clean-impute').addEventListener('change', e => { imputeMethod = e.target.value; render(); });
    container.querySelector('#clean-out-method').addEventListener('change', e => {
      outlierMethod = e.target.value;
      container.querySelector('#clean-iqr-wrap').hidden = outlierMethod !== 'iqr';
      container.querySelector('#clean-z-wrap').hidden = outlierMethod !== 'zscore';
      render();
    });
    container.querySelector('#clean-iqr-k').addEventListener('input', e => {
      iqrMult = parseFloat(e.target.value);
      container.querySelector('#clean-iqr-lbl').textContent = iqrMult.toFixed(1);
      render();
    });
    container.querySelector('#clean-z-k').addEventListener('input', e => {
      zThresh = parseFloat(e.target.value);
      container.querySelector('#clean-z-lbl').textContent = zThresh.toFixed(1);
      render();
    });
    container.querySelector('#clean-toggle-out2').addEventListener('click', e => {
      includeSecondOutlier = !includeSecondOutlier;
      e.target.textContent = includeSecondOutlier ? '− Usuń drugi błąd (4500)' : '+ Dodaj drugi błąd (4500 tys.)';
      render();
    });

    render();
  };

  /* ---------------------------------------------------------
     LAB 3: Przekształcanie danych (lab-transform)
     --------------------------------------------------------- */
  window.PSIUM.labs['lab-transform'] = function mountLabTransform(container) {
    let activeTab = 'scale';
    let values = [10, 20, 30, 40, 50];
    let discMode = 'width';
    let discBins = 3;
    const discSample = [18, 19, 21, 22, 23, 25, 28, 34, 42, 58, 65, 95];

    container.innerHTML = `
      <div class="lab-box">
        <div class="lab-header">
          <div>
            <span class="lab-badge">Interaktywne Laboratorium 03</span>
            <h3 class="lab-title">Skalowanie (Min-Max vs Z-score vs Robust) & Dyskretyzacja</h3>
          </div>
          <div class="lab-tabs">
            <button class="btn active" data-ttab="scale">Skalowanie cech</button>
            <button class="btn" data-ttab="disc">Dyskretyzacja (Binning)</button>
          </div>
        </div>

        <div id="tr-panel-scale">
          <div class="lab-controls">
            <div class="control-group" style="flex:1;min-width:220px;">
              <label>Liczby wejściowe (oddzielone przecinkami):</label>
              <input id="tr-input" type="text" value="10, 20, 30, 40, 50">
            </div>
            <button id="tr-add-out" class="btn btn-rose">+ Dodaj ekstremalnego outliera (500)</button>
            <button id="tr-reset" class="btn">Reset [10..50]</button>
          </div>
          <div class="lab-canvas-wrap">
            <canvas id="tr-canvas-scale"></canvas>
          </div>
          <div class="table-wrap" id="tr-table-wrap"></div>
        </div>

        <div id="tr-panel-disc" hidden>
          <div class="lab-controls">
            <div class="control-group">
              <label>Strategia dyskretyzacji:</label>
              <div style="display:flex;gap:6px;">
                <button class="btn active" data-dmode="width">Równa szerokość (Equal-Width)</button>
                <button class="btn" data-dmode="freq">Równa liczebność (Equal-Freq)</button>
              </div>
            </div>
            <div class="control-group">
              <label>Liczba koszyków (k): <strong id="tr-bins-lbl">3</strong></label>
              <input id="tr-bins" type="range" min="2" max="5" value="3">
            </div>
          </div>
          <div class="lab-canvas-wrap">
            <canvas id="tr-canvas-disc"></canvas>
          </div>
          <div class="lab-log" id="tr-disc-log"></div>
        </div>
      </div>
    `;

    function renderScale() {
      const n = values.length;
      if (n < 2) return;
      const minV = Math.min(...values);
      const maxV = Math.max(...values);
      const meanV = math.mean(values);
      const sdV = math.std(values, true) || 1;
      const sorted = math.sorted(values);
      const medV = math.median(sorted);
      const iqrV = (math.quantile(sorted, 0.75) - math.quantile(sorted, 0.25)) || 1;

      const rows = values.map(v => ({
        raw: v,
        minmax: maxV === minV ? 0 : (v - minV) / (maxV - minV),
        zscore: (v - meanV) / sdV,
        robust: (v - medV) / iqrV
      }));

      // Canvas comparison of 3 number lines
      const canvas = container.querySelector('#tr-canvas-scale');
      const { ctx, width } = setupCanvas(canvas, null, 210);
      ctx.clearRect(0, 0, width, 210);

      const padL = 120, padR = 30;
      const w = width - padL - padR;

      const drawAxis = (y, label, vals, fixedMin, fixedMax, color) => {
        ctx.fillStyle = '#e4e4e7';
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(label, 14, y + 4);

        ctx.strokeStyle = '#373743';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(padL, y);
        ctx.lineTo(padL + w, y);
        ctx.stroke();

        const mn = fixedMin !== null ? fixedMin : Math.min(...vals);
        const mx = fixedMax !== null ? fixedMax : Math.max(...vals);
        const sp = mx - mn || 1;

        vals.forEach(val => {
          const px = padL + ((val - mn) / sp) * w;
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(px, y, 5.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#a1a1aa';
          ctx.font = '10px Consolas, monospace';
          ctx.textAlign = 'center';
          ctx.fillText(math.round(val, 2), px, y - 10);
        });
      };

      drawAxis(45, 'Min-Max [0..1]', rows.map(r => r.minmax), 0, 1, '#38bdf8');
      drawAxis(105, 'Z-score', rows.map(r => r.zscore), null, null, '#a855f7');
      drawAxis(165, 'RobustScaler', rows.map(r => r.robust), null, null, '#10b981');

      container.querySelector('#tr-table-wrap').innerHTML = `
        <table class="data-table">
          <thead>
            <tr><th>Oryginał x</th><th>Min-Max [0, 1]</th><th>Z-score (x̄=${math.round(meanV,1)}, s=${math.round(sdV,1)})</th><th>Robust (Me=${math.round(medV,1)}, IQR=${math.round(iqrV,1)})</th></tr>
          </thead>
          <tbody>
            ${rows.map(r => `
              <tr>
                <td><strong>${r.raw}</strong></td>
                <td style="font-family:var(--font-mono);color:#38bdf8">${r.minmax.toFixed(3)}</td>
                <td style="font-family:var(--font-mono);color:#c084fc">${r.zscore.toFixed(3)}</td>
                <td style="font-family:var(--font-mono);color:#34d399">${r.robust.toFixed(3)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      `;
    }

    function renderDisc() {
      const canvas = container.querySelector('#tr-canvas-disc');
      const { ctx, width } = setupCanvas(canvas, null, 240);
      ctx.clearRect(0, 0, width, 240);

      const sorted = math.sorted(discSample);
      const minV = sorted[0], maxV = sorted[sorted.length - 1];
      const padL = 36, padR = 26, w = width - padL - padR;

      const cuts = [minV];
      if (discMode === 'width') {
        const step = (maxV - minV) / discBins;
        for (let i = 1; i < discBins; i++) cuts.push(minV + i * step);
      } else {
        for (let i = 1; i < discBins; i++) {
          const idx = Math.round((i * sorted.length) / discBins);
          cuts.push((sorted[idx - 1] + sorted[idx]) / 2);
        }
      }
      cuts.push(maxV + 0.01);

      const binColors = ['#6366f1', '#10b981', '#f59e0b', '#38bdf8', '#f43f5e'];
      const binCounts = new Array(discBins).fill(0);
      const toX = v => padL + ((v - minV) / (maxV - minV)) * w;

      // Shaded bin regions
      for (let b = 0; b < discBins; b++) {
        const xA = toX(cuts[b]);
        const xB = toX(Math.min(cuts[b + 1], maxV));
        ctx.fillStyle = binColors[b % binColors.length];
        ctx.globalAlpha = 0.14;
        ctx.fillRect(xA, 34, Math.max(4, xB - xA), 130);
        ctx.globalAlpha = 1;
        ctx.strokeStyle = binColors[b % binColors.length];
        ctx.strokeRect(xA, 34, Math.max(4, xB - xA), 130);
      }

      // Draw points
      sorted.forEach((v, i) => {
        let b = 0;
        for (let j = 0; j < discBins; j++) {
          if (v >= cuts[j] && v <= cuts[j + 1]) { b = j; break; }
        }
        binCounts[b]++;
        const px = toX(v);
        const py = 100 + ((i % 3) - 1) * 20;
        ctx.fillStyle = binColors[b % binColors.length];
        ctx.beginPath();
        ctx.arc(px, py, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#e4e4e7';
        ctx.font = '10px Consolas, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(v, px, py - 10);
      });

      // Cut labels
      ctx.fillStyle = '#a1a1aa';
      ctx.font = '11px Consolas, monospace';
      cuts.forEach((c, idx) => {
        const px = toX(Math.min(c, maxV));
        ctx.fillText(math.round(c, 1), px, 185);
        if (idx < discBins) {
          const nextX = toX(Math.min(cuts[idx + 1], maxV));
          ctx.fillStyle = '#f4f4f5';
          ctx.fillText(`Kosz ${idx + 1}: ${binCounts[idx]} szt.`, (px + nextX) / 2, 212);
          ctx.fillStyle = '#a1a1aa';
        }
      });

      container.querySelector('#tr-disc-log').innerHTML = discMode === 'width'
        ? `<strong>Equal-Width:</strong> Zauważ, jak wartość <code>95</code> (outlier) rozciągnęła zakres — w pierwszym koszyku tłoczy się aż ${binCounts[0]} obserwacji, a ostatni koszyk jest prawie pusty!`
        : `<strong>Equal-Frequency (Kwantyle):</strong> Każdy koszyk dostał po ~${Math.round(sorted.length / discBins)} obserwacji (liczebności: ${binCounts.join(', ')}), mimo obecności wartości 95!`;
    }

    container.querySelectorAll('[data-ttab]').forEach(btn => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('[data-ttab]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeTab = btn.dataset.ttab;
        container.querySelector('#tr-panel-scale').hidden = activeTab !== 'scale';
        container.querySelector('#tr-panel-disc').hidden = activeTab !== 'disc';
        if (activeTab === 'scale') renderScale(); else renderDisc();
      });
    });

    container.querySelector('#tr-input').addEventListener('input', e => {
      const parsed = e.target.value.split(',').map(s => parseFloat(s.trim())).filter(x => !isNaN(x));
      if (parsed.length >= 2) {
        values = parsed;
        renderScale();
      }
    });

    container.querySelector('#tr-add-out').addEventListener('click', () => {
      if (!values.includes(500)) values.push(500);
      container.querySelector('#tr-input').value = values.join(', ');
      renderScale();
    });

    container.querySelector('#tr-reset').addEventListener('click', () => {
      values = [10, 20, 30, 40, 50];
      container.querySelector('#tr-input').value = values.join(', ');
      renderScale();
    });

    container.querySelectorAll('[data-dmode]').forEach(btn => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('[data-dmode]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        discMode = btn.dataset.dmode;
        renderDisc();
      });
    });

    container.querySelector('#tr-bins').addEventListener('input', e => {
      discBins = parseInt(e.target.value, 10);
      container.querySelector('#tr-bins-lbl').textContent = discBins;
      renderDisc();
    });

    renderScale();
  };

  /* ---------------------------------------------------------
     LAB 4: Selekcja cech (lab-selection)
     --------------------------------------------------------- */
  window.PSIUM.labs['lab-selection'] = function mountLabSelection(container) {
    // 5 candidate features predicting Price: Metraż (strong), Lokalizacja (medium),
    // Liczba_pokoi (redundant with Metraż), Kolor_zasłon (noise), Numer_buta (noise)
    const features = [
      { key: 'metraz', name: 'Metraż [m²]', role: 'Silna' },
      { key: 'lok', name: 'Bliskość centrum', role: 'Istotna' },
      { key: 'pokoje', name: 'Liczba pokoi', role: 'Redundantna (z Metrażem)' },
      { key: 'zaslony', name: 'Kolor zasłon', role: 'Szum' },
      { key: 'but', name: 'Numer buta sprzedawcy', role: 'Szum' }
    ];

    // Precomputed realistic R² and R²_adj (n=25) for subsets by bitmask / sorted keys
    function evalSubset(selectedKeys) {
      const k = selectedKeys.length;
      if (k === 0) return { r2: 0, adj: 0 };
      const hasM = selectedKeys.includes('metraz');
      const hasL = selectedKeys.includes('lok');
      const hasP = selectedKeys.includes('pokoje');
      const noiseCount = (selectedKeys.includes('zaslony') ? 1 : 0) + (selectedKeys.includes('but') ? 1 : 0);

      let r2 = 0;
      if (hasM) r2 += 0.72;
      else if (hasP) r2 += 0.61; // Pokoje alone carry info from metraz!
      if (hasL) r2 += hasM || hasP ? 0.17 : 0.34;
      if (hasM && hasP) r2 += 0.008; // Tiny redundant boost
      r2 += noiseCount * 0.004; // Noise always nudges plain R2 slightly up!
      r2 = Math.min(0.95, r2);

      const n = 25;
      const adj = 1 - (1 - r2) * ((n - 1) / (n - k - 1));
      return { r2: math.round(r2, 4), adj: math.round(adj, 4) };
    }

    let mode = 'forward';
    let selected = [];
    let history = [];
    let activeTab = 'stepwise';

    function resetStepwise(newMode) {
      mode = newMode;
      selected = mode === 'forward' ? [] : features.map(f => f.key);
      const ev = evalSubset(selected);
      history = [`Start (${mode === 'forward' ? 'pusty model' : 'pełny model 5 cech'}): R² = ${ev.r2.toFixed(3)}, R²_adj = ${ev.adj.toFixed(3)}`];
    }
    resetStepwise('forward');

    container.innerHTML = `
      <div class="lab-box">
        <div class="lab-header">
          <div>
            <span class="lab-badge">Interaktywne Laboratorium 04</span>
            <h3 class="lab-title">Selekcja Naprzód / Wstecz & Ważność w Drzewie Decyzyjnym</h3>
          </div>
          <div class="lab-tabs">
            <button class="btn active" data-stab="stepwise">Forward vs Backward</button>
            <button class="btn" data-stab="tree">Ważność Drzewa (Gini)</button>
          </div>
        </div>

        <div id="sel-panel-stepwise">
          <div class="lab-controls">
            <div class="control-group inline">
              <label>Algorytm:</label>
              <button class="btn active" data-smode="forward">Selekcja naprzód (Forward)</button>
              <button class="btn" data-smode="backward">Selekcja wstecz (Backward)</button>
            </div>
            <button id="sel-next-step" class="btn btn-primary">▶ Wykonaj następny krok</button>
            <button id="sel-reset-btn" class="btn">↺ Reset</button>
          </div>
          <div class="stats-strip" id="sel-stats"></div>
          <div class="table-wrap" id="sel-features-table"></div>
          <div class="lab-log" id="sel-history"></div>
        </div>

        <div id="sel-panel-tree" hidden>
          <p class="lab-desc">Poniżej drzewo decyzyjne klasyfikujące klientów (Kupuje / Nie kupuje) na podstawie 3 cech: <strong>Dochód</strong>, <strong>Wiek</strong> i losowy <strong>Kolor_oka</strong>. Zobacz spadek nieczystości Giniego na każdym podziale i końcowe ważności MDI!</p>
          <div class="lab-canvas-wrap">
            <canvas id="sel-canvas-tree"></canvas>
          </div>
        </div>
      </div>
    `;

    function renderStepwise() {
      const cur = evalSubset(selected);
      container.querySelector('#sel-stats').innerHTML = `
        <div class="stat-tile"><div class="stat-tile-label">Aktywne cechy</div><div class="stat-tile-val">${selected.length} / 5</div></div>
        <div class="stat-tile"><div class="stat-tile-label">Zwykłe R²</div><div class="stat-tile-val">${cur.r2.toFixed(3)}</div></div>
        <div class="stat-tile"><div class="stat-tile-label">Skorygowane R²_adj</div><div class="stat-tile-val" style="color:#34d399">${cur.adj.toFixed(3)}</div></div>
      `;

      container.querySelector('#sel-features-table').innerHTML = `
        <table class="data-table">
          <thead><tr><th>Cecha</th><th>Prawdziwa rola</th><th>Status w modelu</th></tr></thead>
          <tbody>
            ${features.map(f => {
              const active = selected.includes(f.key);
              return `<tr>
                <td><strong>${f.name}</strong></td>
                <td>${f.role}</td>
                <td>${active
                  ? '<span style="color:#34d399;font-weight:700;">✅ W modelu</span>'
                  : '<span style="color:#71717a;">— Odrzucona</span>'}</td>
              </tr>`;
            }).join('')}
          </tbody>
        </table>
      `;
      container.querySelector('#sel-history').innerHTML = history.map(h => `<div>• ${h}</div>`).join('');
    }

    function stepOnce() {
      const cur = evalSubset(selected);
      if (mode === 'forward') {
        const remaining = features.filter(f => !selected.includes(f.key));
        if (!remaining.length) {
          history.push('Koniec: wszystkie cechy są już w modelu.');
          renderStepwise();
          return;
        }
        let bestFeat = null, bestEval = { adj: -999, r2: 0 };
        remaining.forEach(f => {
          const ev = evalSubset([...selected, f.key]);
          if (ev.adj > bestEval.adj) { bestEval = ev; bestFeat = f; }
        });
        if (bestEval.adj > cur.adj) {
          selected.push(bestFeat.key);
          history.push(`Dodano <strong>${bestFeat.name}</strong> &rarr; R²=${bestEval.r2.toFixed(3)}, R²_adj wzrosło z ${cur.adj.toFixed(3)} do <strong>${bestEval.adj.toFixed(3)}</strong>.`);
        } else {
          history.push(`<strong>STOP!</strong> Najlepszy kandydat (${bestFeat.name}) obniżyłby R²_adj z ${cur.adj.toFixed(3)} do ${bestEval.adj.toFixed(3)}. Wybrano optymalny podzbiór!`);
        }
      } else {
        if (selected.length <= 1) {
          history.push('Stop: została tylko jedna cecha.');
          renderStepwise();
          return;
        }
        let dropFeat = null, bestEval = { adj: -999, r2: 0 };
        selected.forEach(k => {
          const cand = selected.filter(x => x !== k);
          const ev = evalSubset(cand);
          if (ev.adj > bestEval.adj) {
            bestEval = ev;
            dropFeat = features.find(f => f.key === k);
          }
        });
        if (bestEval.adj >= cur.adj) {
          selected = selected.filter(x => x !== dropFeat.key);
          history.push(`Usunięto najsłabszą cechę <strong>${dropFeat.name}</strong> &rarr; R²_adj wzrosło do <strong>${bestEval.adj.toFixed(3)}</strong>!`);
        } else {
          history.push(`<strong>STOP!</strong> Usunięcie jakiejkolwiek z pozostałych cech (${selected.join(', ')}) pogorszyłoby R²_adj!`);
        }
      }
      renderStepwise();
    }

    function renderTree() {
      const canvas = container.querySelector('#sel-canvas-tree');
      const { ctx, width } = setupCanvas(canvas, null, 280);
      ctx.clearRect(0, 0, width, 280);

      // Left half: tiny tree diagram
      const drawNode = (x, y, title, sub, col) => {
        ctx.fillStyle = '#16161b';
        ctx.strokeStyle = col;
        ctx.lineWidth = 2;
        ctx.fillRect(x - 74, y - 22, 148, 44);
        ctx.strokeRect(x - 74, y - 22, 148, 44);
        ctx.fillStyle = '#f4f4f5';
        ctx.font = 'bold 11.5px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(title, x, y - 4);
        ctx.fillStyle = '#a1a1aa';
        ctx.font = '10.5px Consolas, monospace';
        ctx.fillText(sub, x, y + 13);
      };

      const cx = width * 0.30;
      ctx.strokeStyle = '#525263';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(cx, 56); ctx.lineTo(cx - 90, 120);
      ctx.moveTo(cx, 56); ctx.lineTo(cx + 90, 120);
      ctx.moveTo(cx + 90, 164); ctx.lineTo(cx + 30, 224);
      ctx.moveTo(cx + 90, 164); ctx.lineTo(cx + 150, 224);
      ctx.stroke();

      drawNode(cx, 44, 'Dochód > 7k ?', 'N=100 · Gini=0.50', '#6366f1');
      drawNode(cx - 90, 142, 'Liść: NIE (45/50)', 'Gini=0.18', '#f43f5e');
      drawNode(cx + 90, 142, 'Wiek > 30 ?', 'N=50 · Gini=0.42', '#38bdf8');
      drawNode(cx + 30, 236, 'Liść: NIE (15/18)', 'Gini=0.28', '#f43f5e');
      drawNode(cx + 150, 236, 'Liść: TAK (30/32)', 'Gini=0.12', '#10b981');

      // Right half: MDI Importance Bar Chart
      const bx = width * 0.62;
      const bw = width * 0.33;
      ctx.fillStyle = '#f4f4f5';
      ctx.font = 'bold 13px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('Ważność cech (MDI / spadek Gini):', bx, 35);

      const imps = [
        { name: 'Dochód (korzeń)', val: 0.69, col: '#6366f1' },
        { name: 'Wiek (2. poziom)', val: 0.31, col: '#38bdf8' },
        { name: 'Kolor_oka (nieużyta)', val: 0.00, col: '#71717a' }
      ];
      imps.forEach((im, idx) => {
        const y = 75 + idx * 62;
        ctx.fillStyle = '#e4e4e7';
        ctx.font = '12px sans-serif';
        ctx.fillText(`${im.name}: ${(im.val * 100).toFixed(0)}%`, bx, y);
        ctx.fillStyle = '#1e1e24';
        ctx.fillRect(bx, y + 8, bw, 20);
        ctx.fillStyle = im.col;
        ctx.fillRect(bx, y + 8, Math.max(3, bw * im.val), 20);
      });
    }

    container.querySelectorAll('[data-stab]').forEach(btn => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('[data-stab]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeTab = btn.dataset.stab;
        container.querySelector('#sel-panel-stepwise').hidden = activeTab !== 'stepwise';
        container.querySelector('#sel-panel-tree').hidden = activeTab !== 'tree';
        if (activeTab === 'stepwise') renderStepwise(); else renderTree();
      });
    });

    container.querySelectorAll('[data-smode]').forEach(btn => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('[data-smode]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        resetStepwise(btn.dataset.smode);
        renderStepwise();
      });
    });

    container.querySelector('#sel-next-step').addEventListener('click', stepOnce);
    container.querySelector('#sel-reset-btn').addEventListener('click', () => {
      resetStepwise(mode);
      renderStepwise();
    });

    renderStepwise();
  };
})();
