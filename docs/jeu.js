// « Essaie-moi ! » : trouver le trèfle à 4 feuilles caché, puis voir la réponse de l'appli.
// Les réponses de l'appli (cadres dorés, « ❓ À vérifier ») ont été calculées à l'avance avec le vrai
// modèle (chasseur_treffle/ml/clover4/make_demo.py) : aucun modèle n'est chargé ici.
(function () {
  const T = {
    fr: {
      pas: "Photo {i} sur {n}", start: "👆 Touche le trèfle à 4 feuilles !",
      miss: "Pas là… cherche encore ! ({k} essai{s})", hint: "Petit indice : cherche une croix, pas un triangle.",
      found: "🎉 Bravo, trouvé en {k} essai{s} !", rev: "Voir la réponse de l'appli", next: "Photo suivante ➜",
      appok: "🍀 L'appli l'a repéré tout de suite : cadre doré !",
      appmiss: "Ici, l'appli ne l'a pas vu sur cette seule image (il est petit et loin). En vrai, on s'approche ou on zoome avec la loupe, et elle a plusieurs essais par seconde.",
      appfa: "L'appli a aussi encadré autre chose : c'est l'enfant qui compte les feuilles !",
      doubt: "❓ À vérifier", gold: "🍀 ★★★", credit: "Photo : ",
      end: "Bravo, tu as vu toutes les photos ! Et maintenant, dehors !"
    },
    en: {
      pas: "Photo {i} of {n}", start: "👆 Tap the four-leaf clover!",
      miss: "Not there… keep looking! ({k} {tries})", hint: "Hint: look for a cross, not a triangle.",
      found: "🎉 Well done, found in {k} {tries}!", rev: "See the app's answer", next: "Next photo ➜",
      appok: "🍀 The app spotted it right away: golden frame!",
      appmiss: "Here, the app missed it on this single frame (it's small and far). In real life you get closer or zoom with the magnifier, and it gets several tries per second.",
      appfa: "The app also framed something else: the child counts the leaves!",
      doubt: "❓ Check it", gold: "🍀 ★★★", credit: "Photo: ",
      end: "Well done, you've seen all the photos! Now, go outside!"
    }
  };
  const $ = (id) => document.getElementById(id);
  const cad = $("jcadre");
  if (!cad) return;
  let D = [], i = 0, k = 0, found = false, shown = false;
  const L = () => T[window.cur === "en" ? "en" : "fr"];
  const fmt = (s, o) => s.replace(/\{(\w+)\}/g, (m, a) => o[a]);
  const nums = () => ({ k: k, s: k > 1 ? "s" : "", tries: k > 1 ? "tries" : "try" });

  function clear() { cad.querySelectorAll(".mk,.bx").forEach((e) => e.remove()); }
  function box(b, cls, lab) {
    const d = document.createElement("div");
    d.className = "bx " + cls;
    Object.assign(d.style, { left: b[0] * 100 + "%", top: b[1] * 100 + "%",
      width: (b[2] - b[0]) * 100 + "%", height: (b[3] - b[1]) * 100 + "%" });
    if (lab) { const s = document.createElement("span"); s.textContent = lab; d.appendChild(s); }
    cad.appendChild(d);
  }
  function mark(x, y, t) {
    const m = document.createElement("div");
    m.className = "mk"; m.textContent = t; m.style.left = x * 100 + "%"; m.style.top = y * 100 + "%";
    cad.appendChild(m);
  }
  const inb = (b, x, y, e) => {
    const w = b[2] - b[0], h = b[3] - b[1];
    return x >= b[0] - e * w && x <= b[2] + e * w && y >= b[1] - e * h && y <= b[3] + e * h;
  };
  const hit = (a, g) => inb(g, (a[0] + a[2]) / 2, (a[1] + a[3]) / 2, 0);

  function texts() {
    if (!D.length) return;
    const t = L(), d = D[i];
    $("jpas").textContent = fmt(t.pas, { i: i + 1, n: D.length });
    $("jrev").textContent = t.rev;
    $("jnext").textContent = t.next;
    $("jcred").textContent = t.credit;
    const a = document.createElement("a");
    a.href = d.link; a.target = "_blank"; a.rel = "noopener"; a.textContent = d.credit;
    $("jcred").appendChild(a);
    let m = found ? fmt(t.found, nums()) : k ? fmt(t.miss, nums()) + (k >= 3 ? " " + t.hint : "") : t.start;
    if (shown && !found) m = ""; // réponse demandée : plus de « cherche encore »
    if (shown) {
      const ok = d.gt.some((g) => d.gold.some((b) => hit(b, g)));
      m += " " + (ok ? t.appok : t.appmiss);
      if (d.gold.some((b) => !d.gt.some((g) => hit(b, g)))) m += " " + t.appfa;
    }
    $("jmsg").textContent = m.trim();
  }
  function load() {
    clear(); k = 0; found = false; shown = false;
    $("jimg").src = D[i].img;
    texts();
  }
  function reveal() {
    if (shown) return;
    shown = true;
    const d = D[i], t = L();
    d.gold.forEach((b) => box(b, "or", t.gold));
    d.doubt.forEach((b) => box(b, "dt", t.doubt));
    if (!d.gt.some((g) => d.gold.some((b) => hit(b, g)))) d.gt.forEach((b) => box(b, "gt"));
    texts();
  }
  cad.addEventListener("click", (e) => {
    if (found || shown || !D.length) return;
    const r = cad.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    k++;
    if (D[i].gt.some((g) => inb(g, x, y, 0.1))) { found = true; mark(x, y, "✅"); reveal(); }
    else mark(x, y, "❌");
    texts();
  });
  $("jrev").onclick = reveal;
  $("jnext").onclick = () => {
    if (i === D.length - 1) { $("jmsg").textContent = L().end; i = 0; setTimeout(load, 2500); return; }
    i++; load();
  };
  window.jeuLang = texts;
  fetch("img/demo/demo.json").then((r) => r.json()).then((d) => { D = d; load(); });
})();
