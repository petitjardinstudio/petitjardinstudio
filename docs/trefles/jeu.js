// « Essaie-moi ! » : trouver le trèfle à 4 feuilles caché (ou repérer le faux ami), puis voir la réponse
// de l'appli. Les réponses de l'appli (cadres dorés, « ❓ À vérifier ») ont été calculées à l'avance avec le
// vrai modèle (chasseur_treffle/ml/clover4/make_demo.py) : aucun modèle n'est chargé ici.
(function () {
  const NAMES = {
    "Oxalis tetraphylla": ["l'oxalis « porte-bonheur » (toutes ses feuilles ont 4 folioles !)", "the “lucky clover” wood sorrel (all its leaves have 4 leaflets!)"],
    "Marsilea quadrifolia": ["la marsilée, une fougère d'eau à 4 folioles", "water clover, a fern with 4 leaflets"],
    "Oxalis corniculata": ["l'oxalis, aux feuilles en cœur", "wood sorrel, with heart-shaped leaves"]
  };
  const T = {
    fr: {
      pas: "Photo {i} sur {n}", start: "👆 Touche le trèfle à 4 feuilles… s'il y en a un !",
      miss: "Pas là… regarde bien ! ({k} essai{s})", hint: "Petit indice : un 4 feuilles fait une croix, pas un triangle.",
      missNone: "Regarde bien : est-ce vraiment un trèfle à 4 feuilles ? ({k} essai{s})",
      wrongNone: "Si, il y en a un ! Cherche encore. ({k} essai{s})",
      found: "🎉 Bravo, trouvé en {k} essai{s} !", foundNone: "🎉 Bien vu, pas de trèfle à 4 feuilles ici ! C'est un faux ami : {name}.",
      none: "Il n'y en a pas !", rev: "Voir la réponse de l'appli", next: "Photo suivante ➜",
      appok: "🍀 L'appli l'a repéré tout de suite : cadre doré !",
      appmiss: "Ici, l'appli ne l'a pas vu sur cette seule image (il est petit et loin). En vrai, on s'approche ou on zoome avec la loupe, et elle a plusieurs essais par seconde.",
      appfa: "L'appli a aussi encadré autre chose : c'est l'enfant qui compte les feuilles !",
      appNoneOk: "🍀 L'appli ne s'est pas fait avoir non plus : pas de cadre doré.",
      appNoneDoubt: "Elle hésite un peu et affiche « ❓ À vérifier » sans faire la fête : c'est l'enfant qui compte les feuilles.",
      appNoneBad: "Oups, l'appli s'est fait avoir ici : c'est pour ça que l'enfant compte toujours les feuilles !",
      appWarn: "Et elle prévient : « Attention, je crois voir un faux ami ! »",
      appNoWarn: "Mais sur cette photo, elle ne l'a pas reconnu comme faux ami : pas d'avertissement.",
      warn: "⚠️ Attention, je crois voir un faux ami ! Vérifie bien : est-ce vraiment du trèfle ?",
      fake: "un faux ami", doubt: "❓ À vérifier", gold: "🍀 ★★★", credit: "Photo : ",
      end: "Bravo, tu as vu toutes les photos ! Et maintenant, dehors !"
    },
    en: {
      pas: "Photo {i} of {n}", start: "👆 Tap the four-leaf clover… if there is one!",
      miss: "Not there… look closely! ({k} {tries})", hint: "Hint: a four-leaf clover makes a cross, not a triangle.",
      missNone: "Look closely: is it really a four-leaf clover? ({k} {tries})",
      wrongNone: "Yes there is one! Keep looking. ({k} {tries})",
      found: "🎉 Well done, found in {k} {tries}!", foundNone: "🎉 Good eye, no four-leaf clover here! It's a look-alike: {name}.",
      none: "There isn't one!", rev: "See the app's answer", next: "Next photo ➜",
      appok: "🍀 The app spotted it right away: golden frame!",
      appmiss: "Here, the app missed it on this single frame (it's small and far). In real life you get closer or zoom with the magnifier, and it gets several tries per second.",
      appfa: "The app also framed something else: the child counts the leaves!",
      appNoneOk: "🍀 The app wasn't fooled either: no golden frame.",
      appNoneDoubt: "It hesitates a little and shows “❓ Check it” without celebrating: the child counts the leaves.",
      appNoneBad: "Oops, the app was fooled here: that's why the child always counts the leaves!",
      appWarn: "And it warns: “Careful, I think I see a look-alike!”",
      appNoWarn: "But on this photo it didn't recognise it as a look-alike: no warning.",
      warn: "⚠️ Careful, I think I see a look-alike! Check closely: is it really clover?",
      fake: "a look-alike", doubt: "❓ Check it", gold: "🍀 ★★★", credit: "Photo: ",
      end: "Well done, you've seen all the photos! Now, go outside!"
    }
  };
  const $ = (id) => document.getElementById(id);
  const cad = $("jcadre");
  if (!cad) return;
  let D = [], i = 0, k = 0, found = false, shown = false, last = "";
  const lang = () => (window.cur === "en" ? "en" : "fr");
  const L = () => T[lang()];
  const fmt = (s, o) => s.replace(/\{(\w+)\}/g, (m, a) => o[a]);
  const nums = () => ({ k: k, s: k > 1 ? "s" : "", tries: k > 1 ? "tries" : "try",
    name: (NAMES[D[i].taxon] || [L().fake, L().fake])[lang() === "en" ? 1 : 0] });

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
    const t = L(), d = D[i], none = d.kind === "none";
    $("jpas").textContent = fmt(t.pas, { i: i + 1, n: D.length });
    $("jnone").textContent = t.none;
    $("jrev").textContent = t.rev;
    $("jnext").textContent = t.next;
    $("jcred").textContent = t.credit;
    const a = document.createElement("a");
    a.href = d.link; a.target = "_blank"; a.rel = "noopener"; a.textContent = d.credit;
    $("jcred").appendChild(a);
    let m;
    if (found) m = fmt(none ? t.foundNone : t.found, nums());
    else if (shown) m = "";
    else if (!k) m = t.start;
    else if (last === "none") m = fmt(t.wrongNone, nums());
    else m = fmt(none ? t.missNone : t.miss, nums()) + (!none && k >= 3 ? " " + t.hint : "");
    if (shown) {
      if (none) {
        m += " " + (d.gold.length ? t.appNoneBad : t.appNoneOk);
        if (!d.gold.length && d.doubt.length) m += " " + t.appNoneDoubt;
        if (!d.gold.length) m += " " + (d.faux_ami ? t.appWarn : t.appNoWarn);
      } else {
        m += " " + (d.gt.some((g) => d.gold.some((b) => hit(b, g))) ? t.appok : t.appmiss);
        if (d.gold.some((b) => !d.gt.some((g) => hit(b, g)))) m += " " + t.appfa;
      }
    }
    $("jmsg").textContent = m.trim();
  }
  function load() {
    clear(); k = 0; found = false; shown = false; last = "";
    $("jimg").src = D[i].img;
    texts();
  }
  function reveal() {
    if (shown) return;
    shown = true;
    const d = D[i], t = L();
    d.gold.forEach((b) => box(b, "or", t.gold));
    d.doubt.forEach((b) => box(b, "dt", t.doubt));
    if (d.kind !== "none" && !d.gt.some((g) => d.gold.some((b) => hit(b, g)))) d.gt.forEach((b) => box(b, "gt"));
    if (d.faux_ami) { // l'avertissement de l'app, comme sous la bulle de Trèflou
      const w = document.createElement("div");
      w.className = "bx warn";
      w.textContent = t.warn;
      cad.appendChild(w);
    }
    texts();
  }
  cad.addEventListener("click", (e) => {
    if (found || shown || !D.length) return;
    const r = cad.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    k++; last = "tap";
    if (D[i].gt.some((g) => inb(g, x, y, 0.1))) { found = true; mark(x, y, "✅"); reveal(); }
    else mark(x, y, "❌");
    texts();
  });
  $("jnone").onclick = () => {
    if (found || shown || !D.length) return;
    k++; last = "none";
    if (D[i].kind === "none") { found = true; reveal(); }
    texts();
  };
  $("jrev").onclick = reveal;
  $("jnext").onclick = () => {
    if (i === D.length - 1) { $("jmsg").textContent = L().end; i = 0; setTimeout(load, 2500); return; }
    i++; load();
  };
  window.jeuLang = texts;
  fetch("img/demo/demo.json").then((r) => r.json()).then((d) => { D = d; load(); });
})();
