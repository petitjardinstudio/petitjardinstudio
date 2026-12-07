// Calculateur du site : mêmes formules que l'appli (lib/core/volume/ du Bûchomètre).
(function () {
  // Coefficient k = m³ apparents par stère selon la longueur des bûches (interpolé, borné).
  const K = [[0.25, 0.6], [0.33, 0.7], [0.5, 0.8], [1.0, 1.0]];
  function k(len) {
    if (len <= K[0][0]) return K[0][1];
    if (len >= K[K.length - 1][0]) return K[K.length - 1][1];
    for (let i = 0; i < K.length - 1; i++) {
      const [a, ka] = K[i], [b, kb] = K[i + 1];
      if (len <= b) return ka + (kb - ka) * (len - a) / (b - a);
    }
  }
  // Relevés répartis régulièrement de 0 à L (un seul : au milieu), complétés aux extrémités.
  function points(L, hs) {
    const xs = hs.length === 1 ? [L / 2] : hs.map((_, i) => L * i / (hs.length - 1));
    const p = xs.map((s, i) => [s, hs[i]]);
    if (p[0][0] > 0) p.unshift([0, p[0][1]]);
    if (p[p.length - 1][0] < L) p.push([L, p[p.length - 1][1]]);
    return p;
  }
  function area(p) {
    let a = 0;
    for (let i = 0; i < p.length - 1; i++) a += (p[i + 1][0] - p[i][0]) * (p[i][1] + p[i + 1][1]) / 2;
    return a;
  }

  const T = {
    fr: { st1: "stère", stN: "stères", eq: "Équivalent : ", eqn: " (conversion d'usage, non légale)",
      ord: (q, e) => `Commandé : ${q}, soit ${e} m³ attendus`, dev: "Écart : ",
      ok: "Livraison conforme à la commande.", warn: "Écart notable : vérifiez la longueur des bûches et le nombre de rangées, puis mesurez à nouveau.",
      bad: "Écart important : mesurez à nouveau ; s'il se confirme, parlez-en au vendeur.",
      unsure: "Impossible de conclure : cet écart peut venir de l'erreur de mesure.",
      pm: "Prix au m³ : ", err: "Saisissez une longueur et au moins une hauteur (entre 0,05 et 3 m).", pct: v => v + " %" },
    en: { st1: "stere", stN: "steres", eq: "Equivalent: ", eqn: " (customary conversion, not legal)",
      ord: (q, e) => `Ordered: ${q}, i.e. ${e} m³ expected`, dev: "Difference: ",
      ok: "Delivery matches the order.", warn: "Noticeable difference: check the log length and number of rows, then measure again.",
      bad: "Large difference: measure again; if it is confirmed, talk to the seller.",
      unsure: "Cannot conclude: this difference may come from measurement error.",
      pm: "Price per m³: ", err: "Enter a length and at least one height (between 0.05 and 3 m).", pct: v => v + "%" },
  };

  const $ = id => document.getElementById(id);
  const num = s => { const v = parseFloat(String(s).replace(/\s/g, "").replace(",", ".")); return isFinite(v) ? v : null; };
  const lang = () => (document.documentElement.lang === "en" ? "en" : "fr");
  const f = (v, d = 2) => v.toLocaleString(lang() === "en" ? "en-GB" : "fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d });
  const steres = v => `${f(v)} ${v < 2 ? T[lang()].st1 : T[lang()].stN}`;

  function draw(p, L) {
    const W = 400, H = 170, pad = 14, maxH = Math.max(...p.map(q => q[1]), 0.5);
    const sx = (W - 2 * pad) / L, sy = (H - 2 * pad) / maxH, sc = Math.min(sx, sy);
    const ox = (W - L * sc) / 2, base = H - pad;
    const pts = p.map(([s, h]) => `${(ox + s * sc).toFixed(1)},${(base - h * sc).toFixed(1)}`);
    const poly = `${ox},${base} ${pts.join(" ")} ${ox + L * sc},${base}`;
    $("face").innerHTML =
      `<defs><pattern id="bu" width="18" height="18" patternUnits="userSpaceOnUse"><rect width="18" height="18" fill="#c99a62"/><circle cx="9" cy="9" r="7.5" fill="#e8b97a" stroke="#8b5a2b" stroke-width="1.2"/><circle cx="9" cy="9" r="3" fill="none" stroke="#b9834a"/></pattern></defs>` +
      `<line x1="0" y1="${base}" x2="${W}" y2="${base}" stroke="#9aa79a" stroke-width="2"/>` +
      `<polygon points="${poly}" fill="url(#bu)" stroke="#ff9800" stroke-width="3" stroke-linejoin="round"/>` +
      p.slice(1, -1).map(([s, h]) => `<circle cx="${ox + s * sc}" cy="${base - h * sc}" r="5" fill="#fff" stroke="#ff9800" stroke-width="3"/>`).join("");
  }

  function calc() {
    const t = T[lang()];
    $("hl").textContent = `≈ ${f(1.01)} m³`;
    const L = num($("L").value);
    const hs = [...document.querySelectorAll("#cf .hs input")].map(i => num(i.value)).filter(v => v !== null);
    const ok = L !== null && L >= 0.2 && L <= 50 && hs.length > 0 && hs.every(h => h >= 0.05 && h <= 3);
    if (!ok) {
      $("rv").textContent = "–"; $("rs").innerHTML = `<span class="err">${t.err}</span>`;
      $("re").style.display = "none"; $("rp").textContent = ""; $("face").innerHTML = ""; return;
    }
    const len = parseFloat($("lb").value), rows = parseInt($("rg").value, 10);
    const p = points(L, hs), A = area(p), V = A * len * rows, kk = k(len);
    $("rv").textContent = f(V);
    $("rs").textContent = t.eq + steres(V / kk) + t.eqn;
    draw(p, L);

    const q = num($("q").value), unit = $("qu").value, e = $("re");
    if (q !== null && q > 0) {
      const exp = unit === "stere" ? q * kk : q, dev = (V - exp) / exp, a = Math.abs(dev);
      // Écart le plus proche de zéro encore compatible avec la marge de 5 %.
      const near = Math.abs((1 + dev) * (dev < 0 ? 1.05 : 0.95) - 1);
      const sure = dev < 0 ? (1 + dev) * 1.05 - 1 < -0.10 - 1e-9 : (1 + dev) * 0.95 - 1 > 0.10 + 1e-9;
      const [col, msg] = sure ? (near > 0.20 + 1e-9 ? ["var(--bad)", t.bad] : ["var(--warn)", t.warn])
        : a <= 0.10 + 1e-9 ? ["var(--ok)", t.ok] : ["#546e7a", t.unsure];
      const d = Math.round(dev * 1000) / 10, sign = d > 0 ? "+" : d < 0 ? "−" : "";
      const qs = unit === "stere" ? steres(q) : `${f(q)} m³`;
      e.style.background = col; e.style.display = "block";
      e.innerHTML = `${t.ord(qs, f(exp))}<br><b>${t.dev}${sign}${t.pct(f(Math.abs(d), 1))}</b><br>${msg}`;
    } else e.style.display = "none";

    const px = num($("px").value);
    const loc = lang() === "en" ? "en-GB" : "fr-FR";
    $("rp").textContent = px !== null && px > 0 ? t.pm + (px / V).toLocaleString(loc, { style: "currency", currency: "EUR" }) : "";
  }

  // Bûches de l'image d'accueil, à l'intérieur du contour.
  function buches() {
    const g = document.getElementById("buches"); if (!g) return;
    const top = x => x <= 240 ? 128 - (x - 60) * 16 / 180 : 112 + (x - 240) * 24 / 180;
    let s = "";
    for (let y = 258; y > 100; y -= 26) for (let x = 74 + ((y / 26) % 2) * 13; x < 410; x += 26)
      if (y - 12 > top(x)) s += `<circle cx="${x}" cy="${y}" r="12.5" fill="url(#cerne)" stroke="#8b5a2b" stroke-width="1.5"/><circle cx="${x}" cy="${y}" r="4.5" fill="none" stroke="#b8834a" stroke-width="1.2"/>`;
    g.innerHTML = s;
  }

  buches();
  document.getElementById("cf").addEventListener("input", calc);
  document.getElementById("cf").addEventListener("change", calc);
  window.calc = calc;
  calc();
})();
