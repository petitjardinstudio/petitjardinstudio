// Confort d'usage : photos dès la liste, filtres clairs, fiches lisibles.
(()=>{
const main=document.querySelector("main"),dlg=$("#d"),list=$("#list"),q=$("#q");
const st=document.createElement("style");
st.textContent=`html{scroll-behavior:smooth}
#outils{position:sticky;top:0;z-index:5;background:var(--bg);padding:8px 0 4px;margin:0 -2px}#outils #q{display:block;font-size:16px}
#outils .chips{flex-wrap:nowrap;overflow-x:auto;margin:8px 0 0;padding-bottom:4px;scrollbar-width:none}#outils .chip{white-space:nowrap;padding:8px 14px}
#list .g{padding:0;overflow:hidden;text-align:left}#list .g .vig{display:block;width:100%;height:112px;object-fit:cover;background:var(--land)}#list .g .dessin{display:block;width:100%;height:112px;background:var(--land);text-align:center;padding-top:12px}#list .g .dessin svg{width:70px;height:88px}
#list .g b,#list .g small{display:block;padding:0 10px}#list .g b{margin-top:6px;line-height:1.25}#list .g small{margin:2px 0 8px;font-size:.8rem}
#plus,#vide button{display:block;width:100%;margin-top:12px;padding:12px;border-radius:99px;border:1px solid var(--acc);background:var(--card);color:var(--acc)}#vide{text-align:center;padding:24px 8px;color:var(--mute)}
dialog#d{overscroll-behavior:contain;padding-top:0}dialog .croix{position:sticky;top:8px;float:right;z-index:2;width:42px;height:42px;border-radius:50%;border:1px solid var(--line);background:var(--card);font-size:1.4rem;line-height:1;margin:8px -8px 0 8px;box-shadow:0 2px 8px #0003}
dialog h2{padding-top:18px}dialog .pic h2{padding-top:18px}
dialog details.sec{border-top:1px solid var(--line);padding:10px 0}dialog details.sec summary{cursor:pointer;font-weight:700}
@media(max-width:600px){dialog#d{width:100vw;max-width:100vw;max-height:92vh;margin:auto 0 0;border-radius:20px 20px 0 0;border-bottom:0}}
.tri{display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin:0 0 10px;color:var(--mute);font-size:.85rem}.tri .chip{padding:6px 12px;color:var(--ink)}.tri .chip[aria-pressed=true]{color:var(--bg)}
#haut{position:fixed;right:14px;bottom:14px;width:46px;height:46px;border-radius:50%;border:0;background:var(--acc);color:var(--bg);font-size:1.3rem;box-shadow:0 3px 10px #0005;display:none;z-index:6}`;
document.head.append(st);
// barre qui reste visible : recherche + filtres
const barre=document.createElement("div");barre.id="outils";q.before(barre);barre.append(q,$("#colors"));
q.placeholder="Cépage, autre nom, vin, goût…";
let photos=false,limite=40,signature="",tri="bus",triDegu="pert";
// 1-9 : surfaces plantées en 2024 (FranceAgriMer, hors ugni blanc, surtout distillé) ; la suite est une estimation
const BUS=["Merlot","Grenache noir","Syrah","Chardonnay","Cabernet Sauvignon","Sauvignon Blanc","Cabernet Franc","Pinot Noir","Cinsault","Gamay","Carignan","Pinot Meunier","Chenin","Vermentino (Rolle)","Ugni Blanc","Colombard","Sémillon","Viognier","Mourvèdre","Melon de Bourgogne","Grenache Blanc","Riesling","Pinot Gris","Gewurztraminer","Muscat à petits grains"];
// Volume en AOP : estimation = volume AOP de chaque bassin (arrondi) x part supposée de chaque cépage
const AOP=["Grenache noir", "Merlot", "Chardonnay", "Pinot Noir", "Syrah", "Pinot Meunier", "Cabernet Franc", "Gamay", "Sauvignon Blanc", "Cabernet Sauvignon", "Cinsault", "Chenin", "Melon de Bourgogne", "Mourvèdre", "Carignan", "Riesling", "Pinot Blanc", "Gewurztraminer", "Pinot Gris", "Sémillon", "Côt (Malbec)", "Grenache Blanc", "Vermentino (Rolle)", "Grolleau", "Aligoté", "Piquepoul", "Tannat", "Gros Manseng", "Négrette", "Jacquère", "Sylvaner", "Clairette", "Niellucciu", "Mauzac", "Fer Servadou", "Petit Manseng", "Tibouren", "Sciaccarellu", "Savagnin", "Viognier", "Duras", "Muscat à petits grains", "Poulsard", "Mondeuse", "Altesse", "Trousseau", "Roussanne", "Chasselas"];
const vaop=g=>{const i=AOP.indexOf(g.n);return i<0?AOP.length+(g.court?1:0):i};
const popu=g=>{const i=BUS.indexOf(g.n);return i<0?BUS.length+(g.court?1:0):i};
const az=(a,b)=>a.n.localeCompare(b.n,"fr");
try{tri=localStorage.getItem("atlas-tri")||tri}catch(e){}
const barreTri=(choix,actif,k)=>`<span>Trier :</span>${choix.map(([v,t])=>`<button class="chip" data-${k}="${v}" aria-pressed="${v==actif}">${t}</button>`).join("")}`;
const vignette=n=>{const m=/<img src="([^"]+)"/.exec(liensPhotos(n));return m?m[1]:null};
chips=function(){$("#colors").innerHTML=["tous","rouge","blanc","rosé"].map(c=>`<button class="chip" data-c="${c}" aria-pressed="${c==col}">${c[0].toUpperCase()+c.slice(1)}</button>`).join("")+`<button class="chip" data-ux="photo" aria-pressed="${photos}">📷 Avec photo</button>`+(col!="tous"||reg||photos||q.value?`<button class="chip" data-ux="raz">✕ Effacer</button>`:"")};
const plat=s=>norm(s).replace(/œ/g,"oe").replace(/æ/g,"ae").replace(/[^a-z0-9]+/g," ").trim();
const autres=g=>[...new Map([...(g.syn?g.syn.split(/,\s*/):[]),...((typeof AUTRES_NOMS!="undefined"&&AUTRES_NOMS[g.n])||[])].map(x=>[plat(x),x])).values()];
// 0 : le nom commence par la recherche ; 1 : un autre nom exact ; 2 : un autre nom commence par elle
const rang=(g,t)=>plat(g.n).startsWith(t)?0:autres(g).some(a=>plat(a)==t)?1:autres(g).some(a=>plat(a).startsWith(t))?2:3;
const parNom=(g,t)=>t&&!plat(g.n).includes(t)?autres(g).filter(a=>plat(a).includes(t)).sort((a,b)=>plat(a).indexOf(t)-plat(b).indexOf(t)||a.length-b.length)[0]:null;
liste=function(){const t=plat(q.value.trim());
 const s=[t,col,reg,photos,tri].join("|");if(s!=signature){signature=s;limite=40}
 const L=G.filter(g=>(col=="tous"||g.vins.includes(col))&&(!reg||g.reg.includes(reg))&&(!photos||vignette(g.n))&&plat([g.n,...autres(g),g.off||"",g.gout,g.ex,...g.reg.map(r=>R[r][0])].join(" | ")).includes(t));
 const cle=tri=="aop"?vaop:popu;
 L.sort(tri=="az"?az:(a,b)=>(t?rang(a,t)-rang(b,t):0)||cle(a)-cle(b)||az(a,b));
 if(!$("#tri")){$("#count").insertAdjacentHTML("afterend",'<div id="tri" class="tri"></div>')}
 $("#tri").innerHTML=barreTri([["bus","Les plus bus"],["aop","Les plus produits"],["az","A → Z"]],tri,"tri")+(tri=="aop"?'<small style="flex-basis:100%">Estimation : volume AOP par région × cépages qui la composent. Les vins sans AOP ne comptent pas.</small>':"");
 $("#count").textContent=L.length+" cépage"+(L.length>1?"s":"")+(reg?" · "+R[reg][0]:"")+(col!="tous"||reg?" · parmi les fiches détaillées":"");
 list.innerHTML=L.slice(0,limite).map(g=>{const v=vignette(g.n);return`<button class="g" data-g="${G.indexOf(g)}">${v?`<img class="vig" loading="lazy" src="${v}" alt="">`:`<span class="dessin">${grappe(g)}</span>`}<b>${g.n}</b><small>${parNom(g,t)?"aussi appelé "+parNom(g,t):g.court?"peau "+g.peau:g.vins.join(", ")}</small></button>`}).join("");
 $("#plus")?.remove();$("#vide")?.remove();
 if(L.length>limite)list.insertAdjacentHTML("afterend",`<button id="plus">Afficher plus (${L.length-limite} restants)</button>`);
 if(!L.length)list.insertAdjacentHTML("afterend",`<div id="vide">Aucun cépage trouvé.<button data-ux="raz">Effacer les filtres</button></div>`);
 chips()};
q.oninput=liste;
main.addEventListener("click",e=>{
 const tr=e.target.closest("[data-tri]");if(tr){tri=tr.dataset.tri;try{localStorage.setItem("atlas-tri",tri)}catch(x){}return liste()}
 if(e.target.id=="plus"){limite+=40;return liste()}
 const b=e.target.closest("[data-ux]");if(!b)return;
 if(b.dataset.ux=="photo")photos=!photos;else{photos=false;col="tous";reg=null;q.value="";carte()}
 liste()});
// les onglets et le mode monde masquent aussi la barre et le bouton « plus »
const suivre=()=>{const cache=q.style.display=="none"||list.style.display=="none";barre.style.display=cache?"none":"";["#plus","#vide","#tri"].forEach(i=>{const p=$(i);if(p)p.style.display=cache?"none":""})};
// propositions de dégustation : pertinence, popularité ou alphabet
const degu=$("#degu");
function classerPropositions(){const l=[...degu.querySelectorAll(".r[data-i]")];degu.querySelector(".tri")?.remove();if(l.length<2)return;
 const zone=l[0].parentElement;
 l.forEach(b=>{if(!b.dataset.rang)b.dataset.rang=parseInt(b.querySelector("b").textContent)});
 const g=b=>G[b.dataset.i];
 [...l].sort(triDegu=="az"?(a,b)=>az(g(a),g(b)):triDegu=="bus"?(a,b)=>popu(g(a))-popu(g(b))||a.dataset.rang-b.dataset.rang:triDegu=="aop"?(a,b)=>vaop(g(a))-vaop(g(b))||a.dataset.rang-b.dataset.rang:(a,b)=>a.dataset.rang-b.dataset.rang)
  .forEach((b,k)=>{b.querySelector("b").textContent=(k+1)+". "+g(b).n;zone.append(b)});
 zone.insertAdjacentHTML("beforebegin",`<div class="tri">${barreTri([["pert","Pertinence"],["bus","Les plus bus"],["aop","Les plus produits"],["az","A → Z"]],triDegu,"trid")}</div>`)}
new MutationObserver(()=>{if(!degu.querySelector(".tri"))classerPropositions()}).observe(degu,{childList:true});
degu.addEventListener("click",e=>{const b=e.target.closest("[data-trid]");if(b){e.stopImmediatePropagation();triDegu=b.dataset.trid;classerPropositions()}},true);
new MutationObserver(suivre).observe(q,{attributes:true,attributeFilter:["style"]});
new MutationObserver(suivre).observe(list,{attributes:true,attributeFilter:["style"]});
// fiche : photos en premier, sections repliables, fermeture facile
function sentir(h){
 const gout=[...dlg.querySelectorAll("h3")].find(x=>x.textContent=="GOÛT");
 if(dlg.querySelector(".nez")||!dlg.querySelector(".close"))return;
 const p=PROFILS[h.textContent];
 const html=p?FAM.map(f=>{const l=f.a.filter(a=>p.a.includes(a));return l.length?`<p>${f.i} <b>${f.n}</b> : ${l.join(", ")}</p>`:""}).join(""):"";
 const bloc=`<div class="nez"><h3>👃 ODEUR (au nez)</h3>${html||'<p style="color:var(--mute)">Pas encore renseignée pour ce cépage.</p>'}</div>`;
 if(gout){gout.insertAdjacentHTML("beforebegin",bloc);gout.textContent="👄 GOÛT (en bouche)";
  if(p)gout.nextElementSibling.insertAdjacentHTML("beforeend",`<br><span style="color:var(--mute)">${boucheDe(p)}${p.partiel?` · <a href="${p.src}" target="_blank" rel="noopener">source Wikipédia</a>`:""}</span>`)}
 else{const avant=dlg.querySelector(".desc,.adv,.close");avant.insertAdjacentHTML("beforebegin",bloc)}}
function ranger(){
 const h=dlg.querySelector("h2");if(!h)return;
 sentir(h);
 const g=G.find(x=>x.n==h.textContent);
 if(g&&!dlg.querySelector(".noms")){const l=[...new Set(autres(g))];if(l.length){const d=document.createElement("div");d.className="noms";d.innerHTML=`<p style="color:var(--mute);font-size:.9rem;margin:6px 0"><b>Aussi appelé :</b> ${l.slice(0,6).join(", ")}</p>`+(l.length>6?`<details><summary>${l.length-6} autres noms</summary><p style="color:var(--mute);font-size:.85rem">${l.slice(6).join(", ")}</p></details>`:"");const p=h.closest(".pic");if(p)p.append(d);else h.after(d)}}
 if(!dlg.querySelector(".croix"))dlg.insertAdjacentHTML("afterbegin",'<button class="croix" aria-label="Fermer">×</button>');
 const titre=[...dlg.querySelectorAll("h3")].find(x=>x.textContent=="VRAIES PHOTOS"),pic=dlg.querySelector(".pic");
 if(titre&&pic&&!titre.dataset.ux){titre.dataset.ux=1;const bloc=[titre];let n=titre.nextElementSibling;while(n&&(n.tagName=="FIGURE"||n.tagName=="P")){bloc.push(n);n=n.nextElementSibling}
  if(bloc.some(x=>x.tagName=="FIGURE")){pic.querySelector("svg")?.remove();const s=pic.querySelector("small");if(s)s.textContent=s.textContent.replace(" · illustration","")}
  pic.after(...bloc)}
 const desc=dlg.querySelector(".desc");
 if(desc&&!desc.dataset.ux){desc.dataset.ux=1;[...desc.querySelectorAll("h4")].slice(1).forEach(t=>{const d=document.createElement("details");d.className="sec";const s=document.createElement("summary");s.textContent=t.textContent;const p=t.nextElementSibling;t.before(d);d.append(s,p);t.remove()})}}
new MutationObserver(ranger).observe(dlg,{childList:true});
new MutationObserver(()=>{if(dlg.open){dlg.scrollTop=0;ranger()}}).observe(dlg,{attributes:true,attributeFilter:["open"]});
dlg.addEventListener("click",e=>{if(e.target===dlg||e.target.matches(".croix"))dlg.close()});
const haut=document.createElement("button");haut.id="haut";haut.textContent="↑";haut.setAttribute("aria-label","Revenir en haut");document.body.append(haut);
haut.onclick=()=>scrollTo(0,0);addEventListener("scroll",()=>haut.style.display=scrollY>900?"block":"none",{passive:true});
liste();
})();
// cibles tactiles plus larges sur la carte
(()=>{const map=$("#map");const agrandir=()=>map.querySelectorAll(".reg").forEach(g=>{if(g.querySelector(".zone"))return;const c=g.querySelector("circle");if(!c)return;const z=c.cloneNode();z.setAttribute("class","zone");z.setAttribute("r",18);z.style.cssText="fill:transparent;stroke:none";g.append(z)});
new MutationObserver(agrandir).observe(map,{childList:true});agrandir()})();
// deux blocs distincts : la carte, puis la liste avec ses filtres
(()=>{const barre=$("#outils"),count=$("#count"),clim=$("#clim"),couches=$("#couches");
const st=document.createElement("style");
st.textContent=`.bloc-titre{font:700 1.25rem Georgia,serif;margin:18px 0 8px;padding-top:14px;border-top:3px solid var(--line)}.etiq{font-size:.75rem;font-weight:700;color:var(--mute);text-transform:uppercase;letter-spacing:.04em;margin:8px 0 4px}
#outils .etiq{margin:8px 0 0}#couches{align-items:center}#couches::before{content:"Afficher";font-size:.75rem;font-weight:700;color:var(--mute);text-transform:uppercase}
#outils{border-bottom:1px solid var(--line)}#versliste{display:block;width:100%;margin:8px 0;padding:11px;border-radius:99px;border:0;background:var(--acc);color:var(--bg)}`;
document.head.append(st);
const titre=(id,t)=>{const h=document.createElement("h2");h.className="bloc-titre";h.id=id;h.textContent=t;return h};
$("#bmonde").before(titre("t-carte","🗺️ La carte"));
const t=titre("t-liste","🍇 Les cépages");count.before(t,barre);
$("#colors").insertAdjacentHTML("beforebegin",'<div class="etiq">Couleur du vin</div>');
const suivre=()=>t.style.display=count.style.display;
new MutationObserver(suivre).observe(count,{attributes:true,attributeFilter:["style"]});
const saut=()=>{if(!reg||$("#versliste"))return;clim.insertAdjacentHTML("afterbegin",'<button id="versliste">↓ Voir les cépages de '+R[reg][0]+'</button>')};
new MutationObserver(saut).observe(clim,{childList:true});
clim.addEventListener("click",e=>{if(e.target.id=="versliste")t.scrollIntoView()});
})();
