// Démo SweepCount : vous encadrez vos exemples, le navigateur compte comme l'appli.
// Les caractéristiques de la photo (réseau de vision du modèle v0) sont précalculées
// (demo/features.bin, 8 bits) ; tout le reste suit lib/core/counting et le moteur de l'appli :
// gabarits 3 × 3 des exemples + gabarit moyen s'ils se ressemblent (v0.1), corrélation, fond ramené à 0, seuil
// auto-calibré (exemples tous retrouvés), pics 3 × 3, doublons supprimés dans 0,5 × le plus
// petit côté des exemples, curseur ± 40 %, points « à vérifier » sous 1,3 × le seuil.
(function () {
  const cv = document.getElementById("cv"), ctx = cv.getContext("2d");
  const img = new Image();
  let M = null, F = null, map = null, tauAuto = 0, tau = 0;
  let boxes = [], auto = [], removed = [], added = [], draft = null, message = "";
  const MAX = 3, MIN_SIDE = 12;
  const en = () => typeof cur !== "undefined" && cur === "en";

  // --- Calcul (même chose que l'appli) ------------------------------------------------------

  function cellVec(out, off, u0, v0) {
    const R = M.rows, C = M.cols, K = M.channels;
    const u = Math.min(Math.max(u0, 0), C - 1), v = Math.min(Math.max(v0, 0), R - 1);
    const j0 = Math.floor(u), i0 = Math.floor(v), j1 = Math.min(j0 + 1, C - 1), i1 = Math.min(i0 + 1, R - 1);
    const a = u - j0, b = v - i0;
    const w00 = (1 - a) * (1 - b), w01 = a * (1 - b), w10 = (1 - a) * b, w11 = a * b;
    const p00 = (i0 * C + j0) * K, p01 = (i0 * C + j1) * K, p10 = (i1 * C + j0) * K, p11 = (i1 * C + j1) * K;
    for (let c = 0; c < K; c++) out[off + c] = w00 * F[p00 + c] + w01 * F[p01 + c] + w10 * F[p10 + c] + w11 * F[p11 + c];
  }

  function normCells(t) {
    const K = M.channels;
    for (let k = 0; k < 9; k++) {
      let n = 0;
      for (let c = 0; c < K; c++) n += t[k * K + c] ** 2;
      const inv = 1 / Math.max(Math.sqrt(n), 1e-6);
      for (let c = 0; c < K; c++) t[k * K + c] *= inv;
    }
  }

  function template(cx, cy) {
    const K = M.channels, t = new Float32Array(9 * K), u = cx / M.stride - 0.5, v = cy / M.stride - 0.5;
    for (let ky = -1; ky <= 1; ky++) for (let kx = -1; kx <= 1; kx++) cellVec(t, ((ky + 1) * 3 + kx + 1) * K, u + kx, v + ky);
    normCells(t);
    return t;
  }

  function correlate(protos) {
    const R = M.rows, C = M.cols, K = M.channels, out = new Float32Array(R * C).fill(-Infinity);
    for (const p of protos) for (let i = 0; i < R; i++) for (let j = 0; j < C; j++) {
      let acc = 0;
      for (let ky = 0; ky < 3; ky++) {
        const ni = i + ky - 1;
        if (ni < 0 || ni >= R) continue;
        for (let kx = 0; kx < 3; kx++) {
          const nj = j + kx - 1;
          if (nj < 0 || nj >= C) continue;
          const fb = (ni * C + nj) * K, tb = (ky * 3 + kx) * K;
          let d = 0;
          for (let c = 0; c < K; c++) d += F[fb + c] * p[tb + c];
          acc += d;
        }
      }
      const s = acc / 9, o = i * C + j;
      if (s > out[o]) out[o] = s;
    }
    return out;
  }

  const median = a => { const s = Float32Array.from(a).sort(), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };

  function peaks(t) {
    const R = M.rows, C = M.cols, st = M.stride, out = [];
    for (let i = 0; i < R; i++) for (let j = 0; j < C; j++) {
      const idx = i * C + j, v = map[idx];
      if (v < t) continue;
      let max = true;
      for (let di = -1; di <= 1 && max; di++) for (let dj = -1; dj <= 1; dj++) {
        const ni = i + di, nj = j + dj;
        if ((!di && !dj) || ni < 0 || nj < 0 || ni >= R || nj >= C) continue;
        const nidx = ni * C + nj, w = map[nidx];
        if (w > v || (w === v && nidx < idx)) { max = false; break; }
      }
      if (max) out.push({ x: (j + 0.5) * st, y: (i + 0.5) * st, s: v });
    }
    out.sort((a, b) => b.s - a.s || a.y - b.y || a.x - b.x);
    const r = 0.5 * Math.min(...boxes.map(b => Math.min(b.w, b.h))), kept = [];
    for (const p of out) if (kept.every(q => (p.x - q.x) ** 2 + (p.y - q.y) ** 2 >= r * r)) kept.push(p);
    return kept;
  }

  const inBox = (b, x, y) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h;

  function count() {
    removed = []; added = [];
    if (!boxes.length) { map = null; auto = []; return render(); }
    const temps = boxes.map(b => template(b.x + b.w / 2, b.y + b.h / 2));
    // v0.1 : gabarit moyen seulement si les exemples se ressemblent deux à deux.
    const sim = (a, b) => { let s = 0; for (let k = 0; k < a.length; k++) s += a[k] * b[k]; return s / 9; };
    const similar = temps.every((a, i) => temps.slice(i + 1).every(b => sim(a, b) >= 0.6));
    const protos = [...temps];
    if (similar) {
      const mean = new Float32Array(temps[0].length);
      for (const t of temps) for (let k = 0; k < t.length; k++) mean[k] += t[k] / temps.length;
      normCells(mean);
      protos.push(mean);
    }
    const raw = correlate(protos);
    const bg = median(raw), span = 1 - bg;
    map = raw.map(v => span <= 0 ? 0 : Math.min(1, Math.max(0, (v - bg) / span)));
    const st = M.stride, exScores = boxes.map(b => {
      let best = 0;
      for (let i = 0; i < M.rows; i++) for (let j = 0; j < M.cols; j++)
        if (inBox(b, (j + 0.5) * st, (i + 0.5) * st)) best = Math.max(best, map[i * M.cols + j]);
      return best;
    });
    const found = t => { const p = peaks(t); return boxes.every(b => p.some(q => inBox(b, q.x, q.y))); };
    let t = Math.max(0.05, 0.5 * median(exScores));
    while (!found(t) && t > 0.05) t = Math.max(0.05, t * 0.9);
    tauAuto = t;
    applySensitivity();
  }

  function applySensitivity() {
    if (!map) return render();
    const sens = parseFloat(document.getElementById("sens").value);
    tau = tauAuto * (1 - 0.4 * sens);
    auto = peaks(tau);
    for (const p of auto) p.removed = removed.some(q => Math.abs(q.x - p.x) < 1 && Math.abs(q.y - p.y) < 1);
    render();
  }

  // --- Affichage ----------------------------------------------------------------------------

  function render() {
    if (!M || !img.complete) return;
    ctx.drawImage(img, 0, 0);
    const dot = (p, c) => {
      ctx.beginPath(); ctx.arc(p.x, p.y, 8, 0, 2 * Math.PI);
      ctx.fillStyle = c; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = "#fff"; ctx.stroke();
    };
    for (const p of auto) if (!p.removed) dot(p, p.s < 1.3 * tau ? "#ff6d00" : "#00c853");
    for (const p of added) dot(p, "#2979ff");
    const rect = (b, c) => { ctx.lineWidth = 6; ctx.strokeStyle = "#0008"; ctx.strokeRect(b.x, b.y, b.w, b.h); ctx.lineWidth = 3; ctx.strokeStyle = c; ctx.strokeRect(b.x, b.y, b.w, b.h); };
    for (const b of boxes) rect(b, "#ffb300");
    if (draft) rect(draft, "#fff");
    const E = en(), tot = document.getElementById("tot"), st = document.getElementById("st");
    if (!boxes.length) {
      tot.textContent = "–";
      st.textContent = message || (E ? "Draw a box around an object on the photo" : "Encadrez un objet sur la photo");
    } else {
      const autoN = auto.length, fin = auto.filter(p => !p.removed).length + added.length;
      tot.textContent = fin;
      st.textContent = message || (removed.length || added.length
        ? (E ? "Corrected · auto: " : "Corrigé · auto : ") + autoN
        : (E ? "Automatic count" : "Comptage automatique"));
    }
    document.getElementById("vr").textContent = E
      ? `True count: ${M.stars} stars, ${M.squares} squares (${M.stars + M.squares} in all)`
      : `Vrai nombre : ${M.stars} étoiles, ${M.squares} carrés (${M.stars + M.squares} en tout)`;
  }

  // --- Gestes : glisser = tracer un cadre, toucher = corriger -------------------------------

  let start = null;
  const pos = e => { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * cv.width / r.width, y: (e.clientY - r.top) * cv.height / r.height, k: cv.width / r.width }; };

  cv.addEventListener("pointerdown", e => {
    if (!M) return;
    start = pos(e);
    try { cv.setPointerCapture(e.pointerId); } catch (_) { /* pointeur simulé */ }
  });
  cv.addEventListener("pointermove", e => {
    if (!start) return;
    const p = pos(e);
    if (!draft && Math.hypot(p.x - start.x, p.y - start.y) < 8 * start.k) return;
    draft = { x: Math.min(start.x, p.x), y: Math.min(start.y, p.y), w: Math.abs(p.x - start.x), h: Math.abs(p.y - start.y) };
    render();
  });
  cv.addEventListener("pointerup", e => {
    if (!start) return;
    const p = pos(e), k = start.k, d = draft;
    start = null; draft = null; message = "";
    if (d) {
      if (d.w < MIN_SIDE * k || d.h < MIN_SIDE * k) message = en() ? "Box too small." : "Cadre trop petit.";
      else if (boxes.length >= MAX) message = en() ? "3 examples maximum: clear the boxes to start over." : "3 exemples au maximum : effacez les cadres pour recommencer.";
      else { boxes.push(d); return count(); }
      return render();
    }
    if (!boxes.length) return render();
    // Toucher : retirer le point le plus proche, sinon ajouter un objet.
    const hit = 22 * k, dist = q => Math.hypot(q.x - p.x, q.y - p.y);
    const a = added.findIndex(q => dist(q) < hit);
    if (a >= 0) { added.splice(a, 1); return render(); }
    const live = auto.filter(q => !q.removed && dist(q) < hit).sort((q, r) => dist(q) - dist(r))[0];
    if (live) { live.removed = true; removed.push({ x: live.x, y: live.y }); return render(); }
    added.push({ x: p.x, y: p.y });
    render();
  });
  cv.addEventListener("pointercancel", () => { start = null; draft = null; render(); });

  document.getElementById("sens").addEventListener("input", applySensitivity);
  window.demoRender = render;
  window.demoReset = () => { boxes = []; message = ""; document.getElementById("sens").value = 0; count(); };

  Promise.all([
    fetch("demo/scene.json").then(r => r.json()),
    fetch("demo/features.bin").then(r => r.arrayBuffer()),
  ]).then(([meta, buf]) => {
    M = meta;
    const q = new Int8Array(buf);
    F = new Float32Array(q.length);
    for (let i = 0; i < q.length; i++) F[i] = q[i] / M.quant;
    cv.width = M.width; cv.height = M.height;
    img.onload = render;
    img.src = "demo/scene.jpg";
  });
})();
