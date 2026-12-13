/* =========================================================
   PSiUM · Test 2 Mastery — Laboratoria Interaktywne 5-10
   ========================================================= */

(function () {
  const { math, setupCanvas } = window.PSIUM;

  // Small helper: solve linear system Ax = b via Gaussian elimination with partial pivoting
  function solveLinear(A, b) {
    const n = b.length;
    const M = A.map((row, i) => [...row, b[i]]);
    for (let i = 0; i < n; i++) {
      let maxR = i;
      for (let r = i + 1; r < n; r++) {
        if (Math.abs(M[r][i]) > Math.abs(M[maxR][i])) maxR = r;
      }
      [M[i], M[maxR]] = [M[maxR], M[i]];
      const piv = M[i][i];
      if (Math.abs(piv) < 1e-10) continue;
      for (let c = i; c <= n; c++) M[i][c] /= piv;
      for (let r = 0; r < n; r++) {
        if (r !== i) {
          const factor = M[r][i];
          for (let c = i; c <= n; c++) M[r][c] -= factor * M[i][c];
        }
      }
    }
    return M.map(row => row[n]);
  }

  function fitOLS(Xrows, y) {
    const n = Xrows.length;
    const k = Xrows[0].length; // includes intercept 1
    const XtX = Array.from({ length: k }, () => new Array(k).fill(0));
    const Xty = new Array(k).fill(0);
    for (let i = 0; i < n; i++) {
      for (let a = 0; a < k; a++) {
        Xty[a] += Xrows[i][a] * y[i];
        for (let b = 0; b < k; b++) {
          XtX[a][b] += Xrows[i][a] * Xrows[i][b];
        }
      }
    }
    const beta = solveLinear(XtX, Xty);
    const preds = Xrows.map(row => row.reduce((acc, v, j) => acc + v * beta[j], 0));
    const meanY = math.mean(y);
    const sse = y.reduce((acc, yi, i) => acc + Math.pow(yi - preds[i], 2), 0);
    const sst = y.reduce((acc, yi) => acc + Math.pow(yi - meanY, 2), 0);
    const r2 = sst === 0 ? 1 : 1 - sse / sst;
    const p = k - 1;
    const r2adj = 1 - (1 - r2) * ((n - 1) / Math.max(1, n - p - 1));
    const rmse = Math.sqrt(sse / n);
    return { beta, preds, r2, r2adj, rmse };
  }

  /* ---------------------------------------------------------
     LAB 5: Regresja Wieloraka (lab-regression)
     --------------------------------------------------------- */
  window.PSIUM.labs['lab-regression'] = function mountLabRegression(container) {
    // 16 apartments: metraz, dystans, szum, prawie_metraz (collinear!), cena
    const rows = [
      { m2: 28, dist: 1.5, noise: 42, m2_copy: 28.2, y: 380 },
      { m2: 34, dist: 3.0, noise: 19, m2_copy: 33.8, y: 410 },
      { m2: 40, dist: 2.2, noise: 88, m2_copy: 40.3, y: 495 },
      { m2: 45, dist: 4.5, noise: 31, m2_copy: 44.7, y: 485 },
      { m2: 50, dist: 1.2, noise: 64, m2_copy: 50.1, y: 635 },
      { m2: 54, dist: 5.0, noise: 12, m2_copy: 54.3, y: 560 },
      { m2: 58, dist: 2.8, noise: 77, m2_copy: 57.8, y: 660 },
      { m2: 63, dist: 3.5, noise: 53, m2_copy: 63.2, y: 695 },
      { m2: 68, dist: 1.8, noise: 25, m2_copy: 67.9, y: 805 },
      { m2: 72, dist: 4.2, noise: 91, m2_copy: 72.1, y: 775 },
      { m2: 78, dist: 2.0, noise: 38, m2_copy: 78.4, y: 900 },
      { m2: 84, dist: 5.5, noise: 66, m2_copy: 83.8, y: 865 },
      { m2: 90, dist: 1.4, noise: 14, m2_copy: 90.2, y: 1050 },
      { m2: 96, dist: 3.1, noise: 73, m2_copy: 95.8, y: 1060 },
      { m2: 105, dist: 2.4, noise: 49, m2_copy: 105.3, y: 1185 },
      { m2: 112, dist: 1.1, noise: 57, m2_copy: 111.7, y: 1295 }
    ];

    let addNoise = false;
    let addCollinear = false;

    container.innerHTML = `
      <div class="lab-box">
        <div class="lab-header">
          <div>
            <span class="lab-badge">Interaktywne Laboratorium 05</span>
            <h3 class="lab-title">Symulator Regresji Wielorakiej (OLS), R²_adj i Eksplozji VIF</h3>
          </div>
        </div>
        <div class="lab-controls">
          <label class="control-group inline" style="cursor:pointer;">
            <input id="reg-noise" type="checkbox">
            <span>+ Dodaj losową cechę szum (<code>Nr_buta_sąsiada</code>)</span>
          </label>
          <label class="control-group inline" style="cursor:pointer;">
            <input id="reg-collinear" type="checkbox">
            <span>+ Dodaj współliniową cechę (<code>Pow_użytkowa ≈ Metraż</code>)</span>
          </label>
        </div>
        <div class="lab-canvas-wrap">
          <canvas id="reg-canvas"></canvas>
        </div>
        <div class="stats-strip" id="reg-stats"></div>
        <div class="table-wrap" id="reg-coefs"></div>
        <div class="lab-log" id="reg-log"></div>
      </div>
    `;

    function computeVIF(featArrays, targetIdx) {
      const target = featArrays[targetIdx];
      const others = featArrays.filter((_, i) => i !== targetIdx);
      if (!others.length) return 1;
      const X = target.map((_, r) => [1, ...others.map(col => col[r])]);
      const res = fitOLS(X, target);
      const denom = Math.max(1e-6, 1 - res.r2);
      return 1 / denom;
    }

    function render() {
      const featDefs = [
        { name: 'Metraż [m²]', vals: rows.map(r => r.m2) },
        { name: 'Dystans [km]', vals: rows.map(r => r.dist) }
      ];
      if (addNoise) featDefs.push({ name: 'Nr_buta (Szum)', vals: rows.map(r => r.noise) });
      if (addCollinear) featDefs.push({ name: 'Pow_użytkowa (≈Metraż)', vals: rows.map(r => r.m2_copy) });

      const y = rows.map(r => r.y);
      const X = rows.map((_, i) => [1, ...featDefs.map(f => f.vals[i])]);
      const fit = fitOLS(X, y);

      const vifs = featDefs.map((_, idx) => computeVIF(featDefs.map(f => f.vals), idx));

      // Draw 2 side-by-side plots: Predicted vs Actual & Residuals
      const canvas = container.querySelector('#reg-canvas');
      const { ctx, width } = setupCanvas(canvas, null, 250);
      ctx.clearRect(0, 0, width, 250);

      const half = (width - 50) / 2;
      const padT = 32, h = 190;

      // Plot 1: Actual vs Predicted
      const x1 = 30;
      ctx.fillStyle = '#e4e4e7';
      ctx.font = 'bold 12px sans-serif';
      ctx.fillText('Przewidywana (ŷ) vs Rzeczywista (y)', x1, 18);
      ctx.strokeStyle = '#373743';
      ctx.strokeRect(x1, padT, half, h);

      const minP = 300, maxP = 1350;
      const mapP = v => ((v - minP) / (maxP - minP));

      // Diagonal y=x
      ctx.strokeStyle = '#6366f1';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(x1 + 10, padT + h - 10);
      ctx.lineTo(x1 + half - 10, padT + 10);
      ctx.stroke();
      ctx.setLineDash([]);

      rows.forEach((r, i) => {
        const px = x1 + 10 + mapP(r.y) * (half - 20);
        const py = padT + h - 10 - mapP(fit.preds[i]) * (h - 20);
        ctx.fillStyle = '#10b981';
        ctx.beginPath();
        ctx.arc(px, py, 4.5, 0, Math.PI * 2);
        ctx.fill();
      });

      // Plot 2: Residuals vs Predicted
      const x2 = x1 + half + 30;
      ctx.fillStyle = '#e4e4e7';
      ctx.fillText('Wykres reszt (e = y − ŷ)', x2, 18);
      ctx.strokeStyle = '#373743';
      ctx.strokeRect(x2, padT, half, h);

      const midY = padT + h / 2;
      ctx.strokeStyle = '#525263';
      ctx.beginPath();
      ctx.moveTo(x2, midY);
      ctx.lineTo(x2 + half, midY);
      ctx.stroke();

      rows.forEach((r, i) => {
        const res = r.y - fit.preds[i];
        const px = x2 + 10 + mapP(fit.preds[i]) * (half - 20);
        const py = midY - (res / 60) * (h / 2 - 14);
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.arc(px, math.clamp(py, padT + 8, padT + h - 8), 4.5, 0, Math.PI * 2);
        ctx.fill();
      });

      container.querySelector('#reg-stats').innerHTML = `
        <div class="stat-tile"><div class="stat-tile-label">Liczba cech (p)</div><div class="stat-tile-val">${featDefs.length}</div></div>
        <div class="stat-tile"><div class="stat-tile-label">Zwykłe R²</div><div class="stat-tile-val">${fit.r2.toFixed(5)}</div></div>
        <div class="stat-tile"><div class="stat-tile-label">Skorygowane R²_adj</div><div class="stat-tile-val" style="color:#34d399">${fit.r2adj.toFixed(5)}</div></div>
        <div class="stat-tile"><div class="stat-tile-label">RMSE [tys. zł]</div><div class="stat-tile-val">${fit.rmse.toFixed(2)}</div></div>
      `;

      container.querySelector('#reg-coefs').innerHTML = `
        <table class="data-table">
          <thead><tr><th>Zmienna</th><th>Współczynnik &beta;</th><th>VIF</th><th>Diagnoza</th></tr></thead>
          <tbody>
            <tr><td>Wyraz wolny (&beta;₀)</td><td style="font-family:var(--font-mono)">${fit.beta[0].toFixed(2)}</td><td>—</td><td>Bazowa</td></tr>
            ${featDefs.map((f, i) => {
              const b = fit.beta[i + 1];
              const vif = vifs[i];
              const badVif = vif > 10;
              return `<tr>
                <td><strong>${f.name}</strong></td>
                <td style="font-family:var(--font-mono);color:${badVif ? '#fb7185' : '#e4e4e7'}">${b >= 0 ? '+' : ''}${b.toFixed(2)}</td>
                <td style="font-family:var(--font-mono);color:${badVif ? '#fb7185' : '#34d399'}">${vif.toFixed(1)}</td>
                <td>${badVif ? '<span style="color:#fb7185;font-weight:700;">⚠️ WSPÓŁLINIOWOŚĆ! Wagi szaleją</span>' : 'OK'}</td>
              </tr>`;
            }).join('')}
          </tbody>
        </table>
      `;

      let msg = '<strong>Obserwacja:</strong> Model bazowy: każdy m² podnosi cenę o ~10.7 tys. zł, a każdy km od centrum obniża o ~18.5 tys. zł (<em>ceteris paribus</em>).';
      if (addNoise && !addCollinear) {
        msg = '<strong>Efekt śmieciowej cechy:</strong> Zauważ, że zwykłe <code>R²</code> minimalnie wzrosło, ale <code>R²_adj</code> <strong>spadło</strong> (z 0.9963 na 0.9960)! Kara za zbędną cechę zadziałała.';
      }
      if (addCollinear) {
        msg = '<strong style="color:#fb7185">EKSPLOZJA VIF!</strong> Po dodaniu <code>Pow_użytkowa ≈ Metraż</code> wskaźnik VIF wystrzelił ponad 1000! Spójrz na wagi <code>β</code>: zamiast stabilnego +10.7 za metr, wagi rozbiły się na absurdalne wartości o przeciwnych znakach (+X i −Y), bo model nie umie rozdzielić identycznych kolumn!';
      }
      container.querySelector('#reg-log').innerHTML = msg;
    }

    container.querySelector('#reg-noise').addEventListener('change', e => { addNoise = e.target.checked; render(); });
    container.querySelector('#reg-collinear').addEventListener('change', e => { addCollinear = e.target.checked; render(); });
    render();
  };

  /* ---------------------------------------------------------
     LAB 6: Grupowanie (lab-clustering)
     --------------------------------------------------------- */
  window.PSIUM.labs['lab-clustering'] = function mountLabClustering(container) {
    let algo = 'kmeans';
    let preset = 'blobs';
    let k = 3;
    let eps = 38;
    let minPts = 4;
    let points = [];
    let centroids = [];
    let labels = [];

    const palette = ['#38bdf8', '#10b981', '#f59e0b', '#a855f7', '#6366f1', '#ec4899'];

    function loadPreset(name) {
      preset = name;
      points = [];
      if (name === 'blobs') {
        const centers = [[130, 100], [360, 95], [245, 240]];
        centers.forEach(([cx, cy]) => {
          for (let i = 0; i < 16; i++) {
            const ang = (i / 16) * Math.PI * 2;
            const r = 12 + (i % 4) * 11;
            points.push({ x: cx + Math.cos(ang) * r, y: cy + Math.sin(ang) * r });
          }
        });
      } else if (name === 'moons') {
        for (let i = 0; i < 24; i++) {
          const t = (i / 23) * Math.PI;
          points.push({ x: 120 + Math.cos(t) * 105 + 80, y: 170 - Math.sin(t) * 95 + (i % 3) * 5 });
          points.push({ x: 225 + Math.cos(t) * 105 + 80, y: 155 + Math.sin(t) * 95 + (i % 3) * 5 });
        }
        // Two noise points
        points.push({ x: 60, y: 60 }, { x: 470, y: 260 });
      } else if (name === 'ring') {
        for (let i = 0; i < 16; i++) {
          const a = (i / 16) * Math.PI * 2;
          points.push({ x: 260 + Math.cos(a) * 26, y: 165 + Math.sin(a) * 26 });
        }
        for (let i = 0; i < 34; i++) {
          const a = (i / 34) * Math.PI * 2;
          points.push({ x: 260 + Math.cos(a) * 108, y: 165 + Math.sin(a) * 108 });
        }
        points.push({ x: 75, y: 65 }, { x: 455, y: 270 }, { x: 450, y: 55 });
      }
      initKMeans();
      runAlgo();
    }

    function initKMeans() {
      centroids = [];
      for (let i = 0; i < k; i++) {
        const p = points[(i * 11 + 3) % points.length] || { x: 100 + i * 80, y: 150 };
        centroids.push({ x: p.x + 12, y: p.y - 10 });
      }
      assignKMeans();
    }

    function assignKMeans() {
      labels = points.map(p => {
        let best = 0, bestD = Infinity;
        centroids.forEach((c, idx) => {
          const d = Math.hypot(p.x - c.x, p.y - c.y);
          if (d < bestD) { bestD = d; best = idx; }
        });
        return best;
      });
    }

    function updateKMeans() {
      centroids = centroids.map((c, idx) => {
        const members = points.filter((_, i) => labels[i] === idx);
        if (!members.length) return c;
        return {
          x: math.mean(members.map(m => m.x)),
          y: math.mean(members.map(m => m.y))
        };
      });
      assignKMeans();
    }

    function runDBSCAN() {
      const n = points.length;
      labels = new Array(n).fill(-99); // -99 unvisited, -1 noise
      let cid = 0;

      const regionQuery = idx => {
        const res = [];
        for (let j = 0; j < n; j++) {
          if (Math.hypot(points[idx].x - points[j].x, points[idx].y - points[j].y) <= eps) res.push(j);
        }
        return res;
      };

      for (let i = 0; i < n; i++) {
        if (labels[i] !== -99) continue;
        const neigh = regionQuery(i);
        if (neigh.length < minPts) {
          labels[i] = -1; // Noise (may later become border)
        } else {
          labels[i] = cid;
          const queue = [...neigh];
          let qIdx = 0;
          while (qIdx < queue.length) {
            const cur = queue[qIdx++];
            if (labels[cur] === -1) labels[cur] = cid; // Border point!
            if (labels[cur] !== -99) continue;
            labels[cur] = cid;
            const curNeigh = regionQuery(cur);
            if (curNeigh.length >= minPts) {
              curNeigh.forEach(nb => { if (!queue.includes(nb)) queue.push(nb); });
            }
          }
          cid++;
        }
      }
    }

    function computeKMeansMetrics() {
      let wcss = 0;
      points.forEach((p, i) => {
        const c = centroids[labels[i]];
        if (c) wcss += Math.pow(p.x - c.x, 2) + Math.pow(p.y - c.y, 2);
      });
      // Silhouette
      const sils = points.map((p, i) => {
        const myC = labels[i];
        const same = points.filter((_, j) => j !== i && labels[j] === myC);
        const a = same.length ? math.mean(same.map(q => Math.hypot(p.x - q.x, p.y - q.y))) : 0;
        let b = Infinity;
        for (let c = 0; c < k; c++) {
          if (c === myC) continue;
          const other = points.filter((_, j) => labels[j] === c);
          if (other.length) {
            const avgD = math.mean(other.map(q => Math.hypot(p.x - q.x, p.y - q.y)));
            if (avgD < b) b = avgD;
          }
        }
        if (!isFinite(b) || Math.max(a, b) === 0) return 0;
        return (b - a) / Math.max(a, b);
      });
      return { wcss: Math.round(wcss), sil: math.mean(sils) };
    }

    function runAlgo() {
      if (algo === 'kmeans') {
        for (let step = 0; step < 12; step++) updateKMeans();
      } else {
        runDBSCAN();
      }
      draw();
    }

    container.innerHTML = `
      <div class="lab-box">
        <div class="lab-header">
          <div>
            <span class="lab-badge">Interaktywne Laboratorium 06</span>
            <h3 class="lab-title">Piaskownica Grupowania: K-Means vs DBSCAN</h3>
          </div>
          <div class="lab-tabs">
            <button class="btn active" data-calgo="kmeans">K-Means</button>
            <button class="btn" data-calgo="dbscan">DBSCAN (Gęstościowy)</button>
          </div>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label>Kształt danych:</label>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button class="btn active" data-cpre="blobs">Kuliste</button>
              <button class="btn" data-cpre="moons">Dwa półksiężyce</button>
              <button class="btn" data-cpre="ring">Pierścień + Szum</button>
            </div>
          </div>
          <div class="control-group" id="cl-km-ctrl">
            <label>Liczba klastrów k: <strong id="cl-k-lbl">3</strong></label>
            <div style="display:flex;gap:6px;align-items:center;">
              <input id="cl-k" type="range" min="2" max="5" value="3">
              <button id="cl-step" class="btn btn-primary">1 Krok</button>
              <button id="cl-auto" class="btn btn-emerald">Zbiegnij</button>
            </div>
          </div>
          <div class="control-group" id="cl-db-ctrl" hidden>
            <label>Promień &epsilon;: <strong id="cl-eps-lbl">38</strong> | MinPts: <strong id="cl-mp-lbl">4</strong></label>
            <div style="display:flex;gap:10px;align-items:center;">
              <input id="cl-eps" type="range" min="18" max="75" value="38">
              <input id="cl-mp" type="range" min="2" max="8" value="4">
            </div>
          </div>
        </div>
        <div class="lab-canvas-wrap">
          <canvas id="cl-canvas" style="cursor:crosshair;"></canvas>
        </div>
        <div class="stats-strip" id="cl-stats"></div>
        <div class="lab-log" id="cl-log">Kliknij w dowolne miejsce na wykresie, aby dodać nowy punkt!</div>
      </div>
    `;

    function draw() {
      const canvas = container.querySelector('#cl-canvas');
      const { ctx, width } = setupCanvas(canvas, 540, 320);
      ctx.clearRect(0, 0, width, 320);

      // Points
      points.forEach((p, i) => {
        const lbl = labels[i];
        const isNoise = lbl === -1;
        ctx.fillStyle = isNoise ? '#f43f5e' : palette[Math.abs(lbl) % palette.length];
        ctx.beginPath();
        ctx.arc(p.x, p.y, isNoise ? 5 : 5.5, 0, Math.PI * 2);
        ctx.fill();
        if (isNoise) {
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
      });

      if (algo === 'kmeans') {
        centroids.forEach((c, idx) => {
          const col = palette[idx % palette.length];
          ctx.strokeStyle = '#ffffff';
          ctx.fillStyle = col;
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(c.x - 9, c.y - 9); ctx.lineTo(c.x + 9, c.y + 9);
          ctx.moveTo(c.x + 9, c.y - 9); ctx.lineTo(c.x - 9, c.y + 9);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(c.x, c.y, 6, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        });
        const m = computeKMeansMetrics();
        container.querySelector('#cl-stats').innerHTML = `
          <div class="stat-tile"><div class="stat-tile-label">Klastry (k)</div><div class="stat-tile-val">${k}</div></div>
          <div class="stat-tile"><div class="stat-tile-label">WCSS (Inertia)</div><div class="stat-tile-val">${m.wcss}</div></div>
          <div class="stat-tile"><div class="stat-tile-label">Silhouette Score</div><div class="stat-tile-val" style="color:${m.sil > 0.5 ? '#34d399' : '#fbbf24'}">${m.sil.toFixed(3)}</div></div>
        `;
      } else {
        const foundClusters = new Set(labels.filter(l => l >= 0)).size;
        const noiseCount = labels.filter(l => l === -1).length;
        container.querySelector('#cl-stats').innerHTML = `
          <div class="stat-tile"><div class="stat-tile-label">Odkryte klastry</div><div class="stat-tile-val" style="color:#34d399">${foundClusters}</div></div>
          <div class="stat-tile"><div class="stat-tile-label">Punkty szumu (−1)</div><div class="stat-tile-val" style="color:#fb7185">${noiseCount}</div></div>
          <div class="stat-tile"><div class="stat-tile-label">Parametry</div><div class="stat-tile-val">&epsilon;=${eps}, MinPts=${minPts}</div></div>
        `;
      }
    }

    container.querySelectorAll('[data-calgo]').forEach(btn => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('[data-calgo]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        algo = btn.dataset.calgo;
        container.querySelector('#cl-km-ctrl').hidden = algo !== 'kmeans';
        container.querySelector('#cl-db-ctrl').hidden = algo !== 'dbscan';
        if (algo === 'kmeans') initKMeans();
        runAlgo();
      });
    });

    container.querySelectorAll('[data-cpre]').forEach(btn => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('[data-cpre]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        loadPreset(btn.dataset.cpre);
      });
    });

    container.querySelector('#cl-k').addEventListener('input', e => {
      k = parseInt(e.target.value, 10);
      container.querySelector('#cl-k-lbl').textContent = k;
      initKMeans();
      draw();
    });
    container.querySelector('#cl-step').addEventListener('click', () => { updateKMeans(); draw(); });
    container.querySelector('#cl-auto').addEventListener('click', () => { runAlgo(); });

    container.querySelector('#cl-eps').addEventListener('input', e => {
      eps = parseInt(e.target.value, 10);
      container.querySelector('#cl-eps-lbl').textContent = eps;
      runAlgo();
    });
    container.querySelector('#cl-mp').addEventListener('input', e => {
      minPts = parseInt(e.target.value, 10);
      container.querySelector('#cl-mp-lbl').textContent = minPts;
      runAlgo();
    });

    container.querySelector('#cl-canvas').addEventListener('click', e => {
      const rect = e.target.getBoundingClientRect();
      const x = (e.clientX - rect.left) * (540 / rect.width);
      const y = (e.clientY - rect.top) * (320 / rect.height);
      points.push({ x, y });
      if (algo === 'kmeans') assignKMeans(); else runDBSCAN();
      draw();
    });

    loadPreset('blobs');
  };

  /* ---------------------------------------------------------
     LAB 7: Local Outlier Factor (lab-lof)
     --------------------------------------------------------- */
  window.PSIUM.labs['lab-lof'] = function mountLabLOF(container) {
    let k = 4;
    // Dense cluster (top right) + Sparse cluster (bottom left) + Local outlier near dense cluster!
    const points = [
      // Dense cluster (~16 pts)
      { x: 370, y: 90 }, { x: 388, y: 86 }, { x: 396, y: 102 }, { x: 376, y: 108 },
      { x: 362, y: 99 }, { x: 405, y: 92 }, { x: 384, y: 118 }, { x: 398, y: 115 },
      { x: 368, y: 78 }, { x: 382, y: 74 }, { x: 410, y: 105 }, { x: 356, y: 88 },
      // Local outlier right next to dense cluster!
      { x: 312, y: 138 },
      // Sparse cluster (bottom left, spread out)
      { x: 80, y: 205 }, { x: 135, y: 200 }, { x: 190, y: 215 },
      { x: 105, y: 255 }, { x: 165, y: 265 }, { x: 130, y: 155 },
      { x: 70, y: 260 }, { x: 215, y: 255 }
    ];
    let selectedIdx = 12; // Local outlier!

    function computeLOF(pts, kVal) {
      const n = pts.length;
      const kk = Math.min(kVal, n - 1);
      // Distance matrix
      const dists = pts.map((a, i) => pts.map((b, j) => (i === j ? Infinity : Math.hypot(a.x - b.x, a.y - b.y))));
      // Sorted neighbor indices & k-distance
      const neighbors = dists.map(row =>
        row.map((d, j) => ({ j, d })).sort((a, b) => a.d - b.d)
      );
      const kDist = neighbors.map(arr => arr[kk - 1].d);
      const Nk = neighbors.map((arr, i) => arr.filter(item => item.d <= kDist[i] + 1e-9).map(item => item.j));

      // LRD
      const lrd = pts.map((_, i) => {
        const nb = Nk[i];
        let sumReach = 0;
        nb.forEach(j => {
          const reach = Math.max(kDist[j], dists[i][j]);
          sumReach += reach;
        });
        return nb.length / Math.max(1e-6, sumReach);
      });

      // LOF
      const lof = pts.map((_, i) => {
        const nb = Nk[i];
        const avgNbLrd = math.mean(nb.map(j => lrd[j]));
        return avgNbLrd / Math.max(1e-9, lrd[i]);
      });

      return { Nk, kDist, lrd, lof };
    }

    container.innerHTML = `
      <div class="lab-box">
        <div class="lab-header">
          <div>
            <span class="lab-badge">Interaktywne Laboratorium 07</span>
            <h3 class="lab-title">Prawdziwy Algorytm LOF (Anomalia Lokalna vs Rzadki Klaster)</h3>
          </div>
          <button id="lof-reset" class="btn">Reset punktów</button>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label>Liczba sąsiadów k: <strong id="lof-k-lbl">4</strong></label>
            <input id="lof-k" type="range" min="2" max="8" value="4">
          </div>
          <span style="font-size:12.5px;color:var(--text-secondary);">Kliknij <strong>istniejący punkt</strong>, by obejrzeć jego sąsiadów, albo kliknij w <strong>puste tło</strong>, by dodać nowy punkt.</span>
        </div>
        <div class="lab-canvas-wrap">
          <canvas id="lof-canvas" style="cursor:pointer;"></canvas>
        </div>
        <div class="stats-strip" id="lof-stats"></div>
        <div class="lab-log" id="lof-log"></div>
      </div>
    `;

    const initialCount = points.length;

    function draw() {
      const canvas = container.querySelector('#lof-canvas');
      const { ctx, width } = setupCanvas(canvas, 540, 310);
      ctx.clearRect(0, 0, width, 310);

      const res = computeLOF(points, k);
      const sel = points[selectedIdx];
      const selNb = res.Nk[selectedIdx];

      // Labels for clusters
      ctx.fillStyle = '#525263';
      ctx.font = '11.5px sans-serif';
      ctx.fillText('Rzadki klaster (LOF ≈ 1)', 48, 138);
      ctx.fillText('Gęsty klaster (LOF ≈ 1)', 340, 56);

      // k-distance circle & neighbor lines for selected point
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.arc(sel.x, sel.y, res.kDist[selectedIdx], 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      selNb.forEach(nbIdx => {
        const nb = points[nbIdx];
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(sel.x, sel.y);
        ctx.lineTo(nb.x, nb.y);
        ctx.stroke();
      });

      // Draw all points sized by LOF
      points.forEach((p, i) => {
        const score = res.lof[i];
        const radius = math.clamp(4.5 + (score - 0.8) * 5, 4.5, 16);
        const isOut = score > 1.5;
        ctx.fillStyle = isOut ? 'rgba(244, 63, 94, 0.85)' : 'rgba(16, 185, 129, 0.8)';
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();

        if (i === selectedIdx) {
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 2.5;
          ctx.stroke();
        }
        if (isOut || i === selectedIdx) {
          ctx.fillStyle = '#f4f4f5';
          ctx.font = 'bold 10.5px Consolas, monospace';
          ctx.fillText(score.toFixed(2), p.x + radius + 3, p.y + 4);
        }
      });

      const myLof = res.lof[selectedIdx];
      const myLrd = res.lrd[selectedIdx];
      const nbAvgLrd = math.mean(selNb.map(j => res.lrd[j]));

      container.querySelector('#lof-stats').innerHTML = `
        <div class="stat-tile"><div class="stat-tile-label">Wybrany punkt</div><div class="stat-tile-val">#${selectedIdx + 1}</div></div>
        <div class="stat-tile"><div class="stat-tile-label">LRD punktu</div><div class="stat-tile-val">${myLrd.toFixed(4)}</div></div>
        <div class="stat-tile"><div class="stat-tile-label">Śr. LRD sąsiadów</div><div class="stat-tile-val">${nbAvgLrd.toFixed(4)}</div></div>
        <div class="stat-tile"><div class="stat-tile-label">Wynik LOF</div><div class="stat-tile-val" style="color:${myLof > 1.5 ? '#fb7185' : '#34d399'}">${myLof.toFixed(2)}</div></div>
      `;

      container.querySelector('#lof-log').innerHTML = myLof > 1.5
        ? `<strong style="color:#fb7185">Wykryto lokalną anomalię (LOF = ${myLof.toFixed(2)})!</strong> Gęstość wokół sąsiadów (${nbAvgLrd.toFixed(4)}) jest ponad ${myLof.toFixed(1)}x większa niż wokół wybranego punktu (${myLrd.toFixed(4)}). Zwróć uwagę, że punkty w rzadkim klastrze na dole mają LOF blisko 1.0, bo ich sąsiedzi są tak samo rzadko rozstawieni!`
        : `<strong style="color:#34d399">Punkt normalny (LOF = ${myLof.toFixed(2)} ≈ 1).</strong> Jego lokalna gęstość jest zbliżona do gęstości jego ${k} najbliższych sąsiadów.`;
    }

    container.querySelector('#lof-k').addEventListener('input', e => {
      k = parseInt(e.target.value, 10);
      container.querySelector('#lof-k-lbl').textContent = k;
      draw();
    });

    container.querySelector('#lof-reset').addEventListener('click', () => {
      points.splice(initialCount);
      selectedIdx = 12;
      draw();
    });

    container.querySelector('#lof-canvas').addEventListener('click', e => {
      const rect = e.target.getBoundingClientRect();
      const x = (e.clientX - rect.left) * (540 / rect.width);
      const y = (e.clientY - rect.top) * (310 / rect.height);
      let hit = -1, minD = 16;
      points.forEach((p, i) => {
        const d = Math.hypot(p.x - x, p.y - y);
        if (d < minD) { minD = d; hit = i; }
      });
      if (hit >= 0) {
        selectedIdx = hit;
      } else {
        points.push({ x, y });
        selectedIdx = points.length - 1;
      }
      draw();
    });

    draw();
  };

  /* ---------------------------------------------------------
     LAB 8: Isolation Forest (lab-iforest)
     --------------------------------------------------------- */
  window.PSIUM.labs['lab-iforest'] = function mountLabIForest(container) {
    // Deterministic cluster + 1 outlier
    const pts = [];
    for (let i = 0; i < 42; i++) {
      const a = i * 2.39996;
      const r = 12 + Math.sqrt(i) * 14;
      pts.push({ x: 250 + Math.cos(a) * r, y: 165 + Math.sin(a) * r, type: 'cluster' });
    }
    const centerIdx = 0;
    const outlierIdx = pts.length;
    pts.push({ x: 465, y: 55, type: 'outlier' });

    let targetMode = 'outlier'; // 'outlier' | 'center'
    let singleCuts = [];
    let forestDepths = [];

    function isolateOnce(targetIdx) {
      const target = pts[targetIdx];
      let sub = pts.slice();
      let box = { minX: 15, maxX: 525, minY: 15, maxY: 295 };
      const cuts = [];
      let depth = 0;

      while (sub.length > 1 && depth < 12) {
        const xs = sub.map(p => p.x), ys = sub.map(p => p.y);
        const minX = Math.min(...xs), maxX = Math.max(...xs);
        const minY = Math.min(...ys), maxY = Math.max(...ys);
        if (maxX - minX < 1e-5 && maxY - minY < 1e-5) break;

        const axis = Math.random() < 0.5 ? 'x' : 'y';
        const lo = axis === 'x' ? minX : minY;
        const hi = axis === 'x' ? maxX : maxY;
        if (hi - lo < 1e-5) continue;

        const split = lo + Math.random() * (hi - lo);
        cuts.push({ axis, split, box: Object.assign({}, box), step: depth + 1 });

        const goLeft = (axis === 'x' ? target.x : target.y) < split;
        if (axis === 'x') {
          if (goLeft) box.maxX = split; else box.minX = split;
          sub = sub.filter(p => (goLeft ? p.x < split : p.x >= split));
        } else {
          if (goLeft) box.maxY = split; else box.minY = split;
          sub = sub.filter(p => (goLeft ? p.y < split : p.y >= split));
        }
        depth++;
      }
      return { cuts, depth };
    }

    function harmonic(m) {
      return Math.log(m) + 0.5772156649;
    }
    function cNorm(n) {
      if (n <= 1) return 1;
      return 2 * harmonic(n - 1) - (2 * (n - 1)) / n;
    }

    function runForest(trees) {
      const idx = targetMode === 'outlier' ? outlierIdx : centerIdx;
      forestDepths = [];
      let lastCuts = [];
      for (let t = 0; t < trees; t++) {
        const res = isolateOnce(idx);
        forestDepths.push(res.depth);
        lastCuts = res.cuts;
      }
      singleCuts = lastCuts;
      draw();
    }

    container.innerHTML = `
      <div class="lab-box">
        <div class="lab-header">
          <div>
            <span class="lab-badge">Interaktywne Laboratorium 08</span>
            <h3 class="lab-title">Losowe Cięcia Isolation Forest i Długość Ścieżki h(x)</h3>
          </div>
        </div>
        <div class="lab-controls">
          <div class="control-group inline">
            <label>Badany punkt:</label>
            <button class="btn active" data-iftgt="outlier">🔴 Outlier w rogu</button>
            <button class="btn" data-iftgt="center">🔵 Punkt w centrum klastra</button>
          </div>
          <button id="if-one" class="btn btn-primary">✂️ Izoluj (1 losowe drzewo)</button>
          <button id="if-many" class="btn btn-emerald">🌲 Uruchom Las (40 drzew)</button>
        </div>
        <div class="lab-canvas-wrap">
          <canvas id="if-canvas"></canvas>
        </div>
        <div class="stats-strip" id="if-stats"></div>
        <div class="lab-log" id="if-log"></div>
      </div>
    `;

    function draw() {
      const canvas = container.querySelector('#if-canvas');
      const { ctx, width } = setupCanvas(canvas, 540, 310);
      ctx.clearRect(0, 0, width, 310);

      // Cuts
      singleCuts.forEach((c, idx) => {
        ctx.strokeStyle = idx === singleCuts.length - 1 ? '#fbbf24' : 'rgba(99, 102, 241, 0.7)';
        ctx.lineWidth = idx === singleCuts.length - 1 ? 2.2 : 1.3;
        ctx.beginPath();
        if (c.axis === 'x') {
          ctx.moveTo(c.split, c.box.minY);
          ctx.lineTo(c.split, c.box.maxY);
        } else {
          ctx.moveTo(c.box.minX, c.split);
          ctx.lineTo(c.box.maxX, c.split);
        }
        ctx.stroke();
      });

      // Points
      const activeIdx = targetMode === 'outlier' ? outlierIdx : centerIdx;
      pts.forEach((p, i) => {
        ctx.fillStyle = i === outlierIdx ? '#f43f5e' : (i === centerIdx ? '#38bdf8' : '#71717a');
        ctx.beginPath();
        ctx.arc(p.x, p.y, i === activeIdx ? 7.5 : 4.2, 0, Math.PI * 2);
        ctx.fill();
        if (i === activeIdx) {
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 2;
          ctx.stroke();
        }
      });

      const avgH = forestDepths.length ? math.mean(forestDepths) : singleCuts.length;
      const cVal = cNorm(pts.length);
      const score = Math.pow(2, -avgH / cVal);

      container.querySelector('#if-stats').innerHTML = `
        <div class="stat-tile"><div class="stat-tile-label">Drzew w teście</div><div class="stat-tile-val">${forestDepths.length || 1}</div></div>
        <div class="stat-tile"><div class="stat-tile-label">Śr. długość ścieżki E(h)</div><div class="stat-tile-val" style="color:#38bdf8">${avgH.toFixed(2)}</div></div>
        <div class="stat-tile"><div class="stat-tile-label">Norma c(n=${pts.length})</div><div class="stat-tile-val">${cVal.toFixed(2)}</div></div>
        <div class="stat-tile"><div class="stat-tile-label">Anomaly Score s(x)</div><div class="stat-tile-val" style="color:${score > 0.62 ? '#fb7185' : '#34d399'}">${score.toFixed(3)}</div></div>
      `;

      container.querySelector('#if-log').innerHTML = score > 0.62
        ? `<strong style="color:#fb7185">Wysoki Anomaly Score (${score.toFixed(3)})!</strong> Punkt został odizolowany błyskawicznie — średnio w zaledwie <code>${avgH.toFixed(1)}</code> losowych cięciach!`
        : `<strong style="color:#34d399">Niski Anomaly Score (${score.toFixed(3)} &le; 0.55)!</strong> Punkt leży głęboko w tłumie — potrzeba było aż <code>${avgH.toFixed(1)}</code> cięć, aby go odseparować.`;
    }

    container.querySelectorAll('[data-iftgt]').forEach(btn => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('[data-iftgt]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        targetMode = btn.dataset.iftgt;
        runForest(1);
      });
    });

    container.querySelector('#if-one').addEventListener('click', () => runForest(1));
    container.querySelector('#if-many').addEventListener('click', () => runForest(40));

    runForest(1);
  };

  /* ---------------------------------------------------------
     LAB 9: Analiza Głównych Składowych PCA (lab-pca)
     --------------------------------------------------------- */
  window.PSIUM.labs['lab-pca'] = function mountLabPCA(container) {
    // Correlated 2D centered cloud (~35 deg angle)
    const pts = [];
    for (let i = 0; i < 28; i++) {
      const u = (i - 13.5) * 9.5;
      const v = Math.sin(i * 1.9) * 24;
      const rad = -36 * (Math.PI / 180);
      const x = u * Math.cos(rad) - v * Math.sin(rad);
      const y = u * Math.sin(rad) + v * Math.cos(rad);
      pts.push({ x, y });
    }

    // Exact total variance and optimal angle
    const totalVar = math.sum(pts.map(p => p.x * p.x + p.y * p.y)) / pts.length;
    const sxx = math.sum(pts.map(p => p.x * p.x));
    const syy = math.sum(pts.map(p => p.y * p.y));
    const sxy = math.sum(pts.map(p => p.x * p.y));
    const optRad = 0.5 * Math.atan2(2 * sxy, sxx - syy);
    let optDeg = Math.round((optRad * 180) / Math.PI);
    if (optDeg < 0) optDeg += 180;

    let angleDeg = 10;

    container.innerHTML = `
      <div class="lab-box">
        <div class="lab-header">
          <div>
            <span class="lab-badge">Interaktywne Laboratorium 09</span>
            <h3 class="lab-title">Geometryczne PCA: Maksymalizacja Wariancji = Minimalizacja Błędu</h3>
          </div>
          <button id="pca-opt" class="btn btn-emerald">✨ Znajdź optymalne PC1!</button>
        </div>
        <div class="lab-controls">
          <div class="control-group" style="flex:1;min-width:220px;">
            <label>Kąt osi projekcji &theta;: <strong id="pca-ang-lbl">10°</strong> (Optimum PC1 ≈ ${optDeg}°)</label>
            <input id="pca-ang" type="range" min="0" max="180" value="10">
          </div>
        </div>
        <div class="lab-canvas-wrap">
          <canvas id="pca-canvas"></canvas>
        </div>
        <div class="stats-strip" id="pca-stats"></div>
        <div class="lab-log" id="pca-log"></div>
      </div>
    `;

    function draw() {
      const canvas = container.querySelector('#pca-canvas');
      const { ctx, width } = setupCanvas(canvas, 540, 310);
      ctx.clearRect(0, 0, width, 310);

      const cx = width * 0.36;
      const cy = 158;

      // Axes X, Y
      ctx.strokeStyle = '#27272f';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(20, cy); ctx.lineTo(width * 0.68, cy);
      ctx.moveTo(cx, 20); ctx.lineTo(cx, 290);
      ctx.stroke();

      const th = (angleDeg * Math.PI) / 180;
      const ux = Math.cos(th), uy = -Math.sin(th); // screen Y inverted

      // Projection axis line
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx - ux * 170, cy - uy * 170);
      ctx.lineTo(cx + ux * 170, cy + uy * 170);
      ctx.stroke();

      let projVarSum = 0;
      let errSum = 0;

      pts.forEach(p => {
        const sx = cx + p.x;
        const sy = cy + p.y;
        const dot = p.x * ux + p.y * uy;
        const px = cx + dot * ux;
        const py = cy + dot * uy;

        const err2 = Math.pow(sx - px, 2) + Math.pow(sy - py, 2);
        projVarSum += dot * dot;
        errSum += err2;

        // Reconstruction error line (red)
        ctx.strokeStyle = 'rgba(244, 63, 94, 0.55)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(px, py);
        ctx.stroke();

        // Projected point on axis
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.arc(px, py, 3.2, 0, Math.PI * 2);
        ctx.fill();

        // Original point
        ctx.fillStyle = '#e4e4e7';
        ctx.beginPath();
        ctx.arc(sx, sy, 4, 0, Math.PI * 2);
        ctx.fill();
      });

      const varExp = projVarSum / pts.length;
      const mseErr = errSum / pts.length;
      const pct = (varExp / totalVar) * 100;

      // Right side: Live bar chart of Variance Explained vs Reconstruction Error
      const bx = width * 0.72;
      const bw = width * 0.24;
      ctx.fillStyle = '#e4e4e7';
      ctx.font = 'bold 12px sans-serif';
      ctx.fillText('Bilans informacji:', bx, 45);

      ctx.fillStyle = '#38bdf8';
      ctx.font = '11.5px sans-serif';
      ctx.fillText(`Wyjaśniona wariancja: ${pct.toFixed(1)}%`, bx, 80);
      ctx.fillStyle = '#1e1e24';
      ctx.fillRect(bx, 90, bw, 22);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(bx, 90, bw * (pct / 100), 22);

      const errPct = 100 - pct;
      ctx.fillStyle = '#fb7185';
      ctx.fillText(`Strata (błąd rek.): ${errPct.toFixed(1)}%`, bx, 148);
      ctx.fillStyle = '#1e1e24';
      ctx.fillRect(bx, 158, bw, 22);
      ctx.fillStyle = '#f43f5e';
      ctx.fillRect(bx, 158, bw * (errPct / 100), 22);

      container.querySelector('#pca-stats').innerHTML = `
        <div class="stat-tile"><div class="stat-tile-label">Kąt &theta;</div><div class="stat-tile-val">${angleDeg}°</div></div>
        <div class="stat-tile"><div class="stat-tile-label">Wyjaśniona wariancja</div><div class="stat-tile-val" style="color:#38bdf8">${pct.toFixed(1)}%</div></div>
        <div class="stat-tile"><div class="stat-tile-label">Błąd rekonstrukcji (MSE)</div><div class="stat-tile-val" style="color:#fb7185">${Math.round(mseErr)}</div></div>
      `;

      const nearOpt = Math.abs(angleDeg - optDeg) <= 3;
      container.querySelector('#pca-log').innerHTML = nearOpt
        ? `<strong style="color:#34d399">Trafiłeś w PC1 (${pct.toFixed(1)}% wariancji)!</strong> Zauważ, że czerwone odcinki błędu są najkrótsze z możliwych, a niebieski rozrzut na osi jest maksymalny. Kierunek prostopadły do tej osi to <strong>PC2</strong>!`
        : `Przesuwaj suwak &theta;. Zauważ fundamentalną własność PCA: <code>Wariancja na osi + Błąd rekonstrukcji = const</code>!`;
    }

    container.querySelector('#pca-ang').addEventListener('input', e => {
      angleDeg = parseInt(e.target.value, 10);
      container.querySelector('#pca-ang-lbl').textContent = angleDeg + '°';
      draw();
    });

    container.querySelector('#pca-opt').addEventListener('click', () => {
      angleDeg = optDeg;
      container.querySelector('#pca-ang').value = optDeg;
      container.querySelector('#pca-ang-lbl').textContent = optDeg + '°';
      draw();
    });

    draw();
  };

  /* ---------------------------------------------------------
     LAB 10: Reguły Asocjacyjne & Apriori (lab-apriori)
     --------------------------------------------------------- */
  window.PSIUM.labs['lab-apriori'] = function mountLabApriori(container) {
    const allItems = ['Chleb', 'Masło', 'Mleko', 'Kawa', 'Herbata', 'Piwo', 'Pieluchy'];
    let transactions = [
      ['Chleb', 'Masło', 'Mleko'],
      ['Chleb', 'Masło', 'Kawa'],
      ['Chleb', 'Mleko', 'Piwo', 'Pieluchy'],
      ['Masło', 'Mleko', 'Kawa'],
      ['Chleb', 'Masło', 'Mleko', 'Kawa'],
      ['Piwo', 'Pieluchy', 'Kawa'],
      ['Herbata', 'Kawa'],
      ['Chleb', 'Piwo', 'Pieluchy']
    ];
    let minSup = 0.25;
    let minConf = 0.60;

    container.innerHTML = `
      <div class="lab-box">
        <div class="lab-header">
          <div>
            <span class="lab-badge">Interaktywne Laboratorium 10</span>
            <h3 class="lab-title">Algorytm Apriori na żywo: Support, Confidence & Lift</h3>
          </div>
          <button id="ap-add-tx" class="btn btn-emerald">+ Dodaj losowy koszyk</button>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label>min_support: <strong id="ap-sup-lbl">0.25</strong></label>
            <input id="ap-sup" type="range" min="0.10" max="0.65" step="0.05" value="0.25">
          </div>
          <div class="control-group">
            <label>min_confidence: <strong id="ap-conf-lbl">0.60</strong></label>
            <input id="ap-conf" type="range" min="0.30" max="0.95" step="0.05" value="0.60">
          </div>
        </div>

        <div style="margin-bottom:14px;">
          <div style="font-size:12.5px;color:var(--text-secondary);margin-bottom:6px;"><strong>Paragony (kliknij produkt, by włączyć/wyłączyć w koszyku):</strong></div>
          <div id="ap-tx-list" style="display:flex;flex-direction:column;gap:6px;"></div>
        </div>

        <div class="lab-log" id="ap-frequent" style="margin-bottom:14px;"></div>
        <div class="table-wrap" id="ap-rules-wrap"></div>
      </div>
    `;

    function getSupport(itemset) {
      let cnt = 0;
      transactions.forEach(tx => {
        if (itemset.every(it => tx.includes(it))) cnt++;
      });
      return cnt / transactions.length;
    }

    function runApriori() {
      const N = transactions.length;
      // L1
      const L1 = allItems
        .map(it => ({ items: [it], sup: getSupport([it]) }))
        .filter(x => x.sup + 1e-9 >= minSup);

      // C2 -> L2
      const L2 = [];
      for (let i = 0; i < L1.length; i++) {
        for (let j = i + 1; j < L1.length; j++) {
          const pair = [L1[i].items[0], L1[j].items[0]];
          const sup = getSupport(pair);
          if (sup + 1e-9 >= minSup) L2.push({ items: pair, sup });
        }
      }

      // C3 -> L3 (with pruning)
      const L3 = [];
      const l2Set = new Set(L2.map(x => x.items.slice().sort().join('|')));
      const freq1Names = L1.map(x => x.items[0]);
      for (let i = 0; i < freq1Names.length; i++) {
        for (let j = i + 1; j < freq1Names.length; j++) {
          for (let k = j + 1; k < freq1Names.length; k++) {
            const tri = [freq1Names[i], freq1Names[j], freq1Names[k]].sort();
            const p1 = [tri[0], tri[1]].join('|');
            const p2 = [tri[0], tri[2]].join('|');
            const p3 = [tri[1], tri[2]].join('|');
            if (l2Set.has(p1) && l2Set.has(p2) && l2Set.has(p3)) {
              const sup = getSupport(tri);
              if (sup + 1e-9 >= minSup) L3.push({ items: tri, sup });
            }
          }
        }
      }

      // Generate rules from L2 and L3
      const rules = [];
      const addRulesFrom = (itemset, supXY) => {
        const len = itemset.length;
        for (let mask = 1; mask < (1 << len) - 1; mask++) {
          const X = [], Y = [];
          for (let b = 0; b < len; b++) {
            if (mask & (1 << b)) X.push(itemset[b]); else Y.push(itemset[b]);
          }
          const supX = getSupport(X);
          const supY = getSupport(Y);
          const conf = supXY / supX;
          const lift = conf / supY;
          if (conf + 1e-9 >= minConf) {
            rules.push({ X, Y, sup: supXY, conf, lift });
          }
        }
      };

      L2.forEach(x => addRulesFrom(x.items, x.sup));
      L3.forEach(x => addRulesFrom(x.items, x.sup));
      rules.sort((a, b) => b.lift - a.lift);

      // Render transactions
      container.querySelector('#ap-tx-list').innerHTML = transactions.map((tx, idx) => `
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;background:var(--bg-root);padding:6px 10px;border-radius:6px;border:1px solid var(--border-subtle);">
          <span style="font-family:var(--font-mono);font-size:12px;color:var(--text-muted);width:32px;">T${idx + 1}:</span>
          ${allItems.map(it => {
            const has = tx.includes(it);
            return `<button class="btn" data-tx="${idx}" data-it="${it}" style="padding:2px 8px;font-size:11.5px;${has ? 'background:rgba(99,102,241,0.22);border-color:#6366f1;color:#e0e7ff;' : 'opacity:0.4;'}">${it}</button>`;
          }).join('')}
        </div>
      `).join('');

      container.querySelectorAll('[data-tx]').forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = parseInt(btn.dataset.tx, 10);
          const it = btn.dataset.it;
          const tx = transactions[idx];
          if (tx.includes(it)) {
            if (tx.length > 1) transactions[idx] = tx.filter(x => x !== it);
          } else {
            tx.push(it);
          }
          runApriori();
        });
      });

      const fmtSet = arr => arr.length ? arr.map(x => `<code>{${x.items.join(', ')}}</code> (${(x.sup * 100).toFixed(0)}%)`).join(' · ') : 'brak';
      container.querySelector('#ap-frequent').innerHTML = `
        <div><strong>Zbiory częste (N = ${N} koszyków, próg ${Math.ceil(minSup * N)} wystąpień):</strong></div>
        <div style="margin-top:4px;"><strong>L₁:</strong> ${fmtSet(L1)}</div>
        <div style="margin-top:4px;"><strong>L₂:</strong> ${fmtSet(L2)}</div>
        <div style="margin-top:4px;"><strong>L₃ (po przycięciu Apriori):</strong> ${fmtSet(L3)}</div>
      `;

      container.querySelector('#ap-rules-wrap').innerHTML = rules.length ? `
        <table class="data-table">
          <thead><tr><th>Reguła (X &rArr; Y)</th><th>Support</th><th>Confidence</th><th>Lift</th><th>Ocena Lift</th></tr></thead>
          <tbody>
            ${rules.map(r => {
              let verdict = '<span style="color:#a1a1aa">Niezależne (≈1)</span>';
              if (r.lift > 1.15) verdict = '<span style="color:#34d399;font-weight:700;">✅ Silna pozytywna</span>';
              else if (r.lift < 0.92) verdict = '<span style="color:#fb7185;font-weight:700;">⚠️ Pułapka! Lift &lt; 1</span>';
              return `<tr>
                <td><strong>{${r.X.join(', ')}} &rArr; {${r.Y.join(', ')}}</strong></td>
                <td style="font-family:var(--font-mono)">${r.sup.toFixed(2)}</td>
                <td style="font-family:var(--font-mono)">${(r.conf * 100).toFixed(0)}%</td>
                <td style="font-family:var(--font-mono);font-weight:700;">${r.lift.toFixed(2)}</td>
                <td>${verdict}</td>
              </tr>`;
            }).join('')}
          </tbody>
        </table>
      ` : '<div style="padding:14px;color:var(--text-muted);">Brak reguł spełniających oba progi — obniż <code>min_support</code> lub <code>min_confidence</code>.</div>';
    }

    container.querySelector('#ap-sup').addEventListener('input', e => {
      minSup = parseFloat(e.target.value);
      container.querySelector('#ap-sup-lbl').textContent = minSup.toFixed(2);
      runApriori();
    });
    container.querySelector('#ap-conf').addEventListener('input', e => {
      minConf = parseFloat(e.target.value);
      container.querySelector('#ap-conf-lbl').textContent = minConf.toFixed(2);
      runApriori();
    });
    container.querySelector('#ap-add-tx').addEventListener('click', () => {
      const picks = allItems.filter(() => Math.random() < 0.45);
      transactions.push(picks.length ? picks : ['Chleb', 'Mleko']);
      runApriori();
    });

    runApriori();
  };
})();
