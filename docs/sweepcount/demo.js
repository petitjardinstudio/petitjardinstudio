// Démo SweepCount : mêmes règles que l'appli (lib/core/counting) sur les cartes du vrai modèle.
// Pics : maxima locaux 3 × 3 au-dessus du seuil, dans la partie comptée de chaque tuile ;
// doublons supprimés dans 0,5 × le plus petit côté des exemples ; curseur ± 40 % sur le seuil ;
// « à vérifier » sous 1,3 × le seuil. Les retraits sont mémorisés par position et rejoués.
(function () {
  const cv = document.getElementById("cv"), ctx = cv.getContext("2d");
  const img = new Image();
  let S = null, auto = [], removed = [], added = [], tau = 0;

  function decode(b64) {
    const bin = atob(b64), u8 = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
    const u16 = new Uint16Array(u8.buffer), f = new Float32Array(u16.length);
    for (let i = 0; i < u16.length; i++) f[i] = u16[i] / 65535;
    return f;
  }

  function points(t) {
    const n = S.mapSize, st = S.stride, out = [];
    for (const tile of S.tiles) {
      const s = tile.f;
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
        const idx = i * n + j, v = s[idx];
        if (v < t) continue;
        const lx = (j + 0.5) * st, ly = (i + 0.5) * st, gx = tile.x + lx, gy = tile.y + ly;
        if (lx >= tile.w || ly >= tile.h) continue;
        const c = tile.core;
        if (!(gx >= c[0] && gx < c[2] && gy >= c[1] && gy < c[3])) continue;
        let max = true;
        for (let di = -1; di <= 1 && max; di++) for (let dj = -1; dj <= 1; dj++) {
          const ni = i + di, nj = j + dj;
          if ((!di && !dj) || ni < 0 || nj < 0 || ni >= n || nj >= n) continue;
          const nidx = ni * n + nj, w = s[nidx];
          if (w > v || (w === v && nidx < idx)) { max = false; break; }
        }
        if (max) out.push({ x: gx / S.scale, y: gy / S.scale, s: v });
      }
    }
    out.sort((a, b) => b.s - a.s || a.y - b.y || a.x - b.x);
    const r = 0.5 * Math.min(...S.boxes.map(b => Math.min(b[2], b[3]))), kept = [];
    for (const p of out) if (kept.every(q => (p.x - q.x) ** 2 + (p.y - q.y) ** 2 >= r * r)) kept.push(p);
    return kept;
  }

  function recompute() {
    const sens = parseFloat(document.getElementById("sens").value);
    tau = S.threshold * (1 - 0.4 * sens);
    auto = points(tau);
    for (const p of auto) p.removed = removed.some(q => Math.abs(q.x - p.x) < 1 && Math.abs(q.y - p.y) < 1);
    render();
  }

  function render() {
    if (!S) return;
    const k = cv.width / S.width;
    ctx.drawImage(img, 0, 0, cv.width, cv.height);
    ctx.lineWidth = 3; ctx.strokeStyle = "#ffb300";
    for (const b of S.boxes) ctx.strokeRect(b[0] * k, b[1] * k, b[2] * k, b[3] * k);
    const dot = (p, c) => {
      ctx.beginPath(); ctx.arc(p.x * k, p.y * k, 9, 0, 2 * Math.PI);
      ctx.fillStyle = c; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = "#fff"; ctx.stroke();
    };
    for (const p of auto) if (!p.removed) dot(p, p.s < 1.3 * tau ? "#ff6d00" : "#00c853");
    for (const p of added) dot(p, "#2979ff");
    const autoN = auto.length, fin = auto.filter(p => !p.removed).length + added.length;
    const corrected = removed.length > 0 || added.length > 0, en = typeof cur !== "undefined" && cur === "en";
    document.getElementById("tot").textContent = fin;
    document.getElementById("st").textContent = corrected
      ? (en ? "Corrected · auto: " : "Corrigé · auto : ") + autoN
      : (en ? "Automatic count" : "Comptage automatique");
    document.getElementById("vr").textContent = (en ? "True count: " : "Vrai nombre : ") + S.trueCount;
  }

  cv.addEventListener("click", e => {
    if (!S) return;
    const r = cv.getBoundingClientRect(), k = cv.width / S.width, css = cv.width / r.width;
    const x = (e.clientX - r.left) * css / k, y = (e.clientY - r.top) * css / k;
    const hit = 22 * css / k;
    const d = p => Math.hypot(p.x - x, p.y - y);
    const a = added.findIndex(p => d(p) < hit);
    if (a >= 0) { added.splice(a, 1); return render(); }
    const live = auto.filter(p => !p.removed && d(p) < hit).sort((p, q) => d(p) - d(q))[0];
    if (live) { live.removed = true; removed.push({ x: live.x, y: live.y }); return render(); }
    added.push({ x, y });
    render();
  });

  document.getElementById("sens").addEventListener("input", recompute);
  window.demoRender = render;
  window.demoReset = () => { removed = []; added = []; document.getElementById("sens").value = 0; recompute(); };

  fetch("demo/scene.json").then(r => r.json()).then(data => {
    S = data;
    for (const t of S.tiles) t.f = decode(t.scores);
    cv.width = S.width; cv.height = S.height;
    img.onload = recompute;
    img.src = "demo/scene.jpg";
  });
})();
