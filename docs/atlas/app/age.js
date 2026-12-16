// L'âge du vin change son goût : on peut aimer un cépage jeune et pas vieux, ou l'inverse.
// 1) l'âge à la dégustation (année de la dégustation moins millésime) entre dans « Mes goûts » ;
// 2) « Ce vin va-t-il me plaire ? » estime une bouteille d'après votre profil, son âge et sa garde.
(()=>{
if(typeof G=="undefined"||typeof PROFILS=="undefined")return;
const AN=new Date().getFullYear();
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const lire=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}};
const grappe=n=>G.find(g=>g.n==n);
const teinte=g=>/rouge/.test(String(g.vins))?"Rouge":"Blanc";
const garde=n=>{const e=window.EVOLUTION&&EVOLUTION[n],m=e&&String(e[0]).match(/(\d+) à (\d+) ans/);return m?[+m[1],+m[2]]:null};
const millesime=v=>{const n=parseInt(v,10);return n>=1900&&n<=AN+1?n:null};
const anneeDe=d=>{const n=parseInt(String(d||"").slice(0,4),10);return n>=1990&&n<=AN?n:AN};
const SING={j:"jeune",m:"à maturité",e:"évolué"},PLUR={j:"jeunes",m:"à maturité",e:"évolués"},ICO={j:"🌱",m:"🍷",e:"🍂"};
const fr=n=>String(Math.round(n*10)/10).replace(".",",");
// Jeune, à maturité ou évolué : d'après la garde habituelle du cépage (à défaut, 3 et 9 ans).
function stade(noms,age){const g=noms.map(garde).filter(Boolean);
 const a=g.length?g.reduce((s,x)=>s+x[0],0)/g.length:3,b=g.length?g.reduce((s,x)=>s+x[1],0)/g.length:9;
 return age<a?"j":age>b?"e":"m"}
function deFiche(x,noms){const v=millesime(x.rMillesime);if(!v)return null;const age=anneeDe(x.date)-v;if(age<0)return null;return{v,age,s:stade(noms||[],age)}}
window.AGE={stade,garde,millesime,deFiche,
 texte:(x,noms)=>{const a=deFiche(x,noms);return a?`${a.v} · ${a.age} an${a.age>1?"s":""}, ${SING[a.s]}`:String(x.rMillesime)}};

let dernier=null;const D=()=>(window.ATLAS&&ATLAS.donneesGout?ATLAS.donneesGout():dernier);
const note=x=>x.note==null?null:+x.note;

// ---------- carte « Jeune ou vieux ? » dans Mes goûts ----------
function carteAge(fiches,nomsDe){
 const notees=fiches.filter(x=>note(x)!=null);if(!notees.length)return"";
 const l=notees.map(x=>({x,noms:nomsDe(x),a:deFiche(x,nomsDe(x)),n:note(x)})).filter(o=>o.a);
 const tete=`<h3 style="margin:18px 0 6px">🕰 Jeune ou vieux ?</h3>`;
 if(!l.length)return`<div class="carte">${tete}<p><small>Ajoutez le millésime à vos fiches : l'atlas verra si vous préférez les vins jeunes ou évolués.</small></p></div>`;
 const par={j:[],m:[],e:[]};l.forEach(o=>par[o.a.s].push(o.n));
 const moy=a=>a.reduce((s,n)=>s+n,0)/a.length;
 const lignes=["j","m","e"].filter(k=>par[k].length).map(k=>`<p style="margin:4px 0">${ICO[k]} <b>${PLUR[k][0].toUpperCase()+PLUR[k].slice(1)}</b> <span>${fr(moy(par[k]))}/20 · ${par[k].length} vin${par[k].length>1?"s":""}</span></p>`).join("");
 const fiables=["j","m","e"].filter(k=>par[k].length>=2);
 let verdict="";
 if(fiables.length>=2){const t=fiables.map(k=>[k,moy(par[k])]).sort((a,b)=>b[1]-a[1]),h=t[0],b=t.at(-1);
  verdict=h[1]-b[1]>=2?`<p><b>Vous notez plus haut les vins ${PLUR[h[0]]} (${fr(h[1])}/20) que les vins ${PLUR[b[0]]} (${fr(b[1])}/20).</b></p>`:`<p>L'âge ne change pas vraiment vos notes pour l'instant.</p>`}
 else verdict=`<p><small>Il faut au moins 2 vins notés dans deux catégories d'âge pour voir une préférence.</small></p>`;
 // un même cépage, jeune puis évolué
 const gr={};l.forEach(o=>o.noms.forEach(n=>{(gr[n]=gr[n]||{})[o.a.s]=(gr[n][o.a.s]||[]).concat(o.n)}));
 const ecarts=Object.entries(gr).map(([n,d])=>{const ks=Object.keys(d);if(ks.length<2)return null;const m=ks.map(k=>[k,moy(d[k])]).sort((a,b)=>b[1]-a[1]);return m[0][1]-m.at(-1)[1]>=3?{n,m:["j","m","e"].filter(k=>d[k]).map(k=>`${SING[k]} ${fr(moy(d[k]))}/20`),e:m[0][1]-m.at(-1)[1]}:null}).filter(Boolean).sort((a,b)=>b.e-a.e).slice(0,3);
 const memes=ecarts.length?`<p><small>Même cépage, âge différent</small><br>${ecarts.map(e=>`${esc(e.n)} : ${e.m.join(", ")}`).join("<br>")}</p>`:"";
 const sans=notees.length-l.length;
 return`<div class="carte">${tete}${lignes}${verdict}${memes}<p><small>L'âge est l'année de la dégustation moins le millésime. Jeune ou évolué se juge d'après la garde habituelle du cépage.</small></p>${sans?`<p><small>${sans} fiche${sans>1?"s":""} sans millésime non comptée${sans>1?"s":""}.</small></p>`:""}</div>`}

// ---------- « Ce vin va-t-il me plaire ? » ----------
const TA=["","légers","moyens","marqués"],AC=["","faible","moyenne","vive"],CO=["","léger","moyen","ample"];
const LT=["Légers","Moyens","Marqués"],LA=["Faible","Moyenne","Vive"],LC=["Léger","Moyen","Ample"];
function avis(){
 const a=[],dernier=D();if(!dernier)return a;
 dernier.fiches.forEach(x=>{const n=dernier.nomsDe(x);if(note(x)==null||!n.length)return;const age=deFiche(x,n);n.forEach(nom=>a.push({nom,note:note(x),part:1/n.length,x,age}))});
 Object.entries(dernier.carnet||{}).forEach(([nom,v])=>{if(v&&v.f&&grappe(nom)&&!a.some(y=>y.nom==nom))a.push({nom,note:17,part:1,coeur:true})});
 (lire("atlas-depart",[])||[]).forEach(nom=>{if(grappe(nom)&&!a.some(y=>y.nom==nom))a.push({nom,note:13,part:1,depart:true})});
 return a}
const vec=a=>{const x=a.x||{},p=PROFILS[a.nom]||{},g=(L,s)=>s?L.indexOf(s)+1:0;
 return{t:g(LT,x.tanins)||p.t||0,ac:g(LA,x.acidite)||p.ac||0,c:g(LC,x.corps)||p.c||0,ar:x.aromes&&x.aromes.length?x.aromes:(p.a||[])}};
const couleurDe=a=>a.x&&a.x.couleur?a.x.couleur:grappe(a.nom)?teinte(grappe(a.nom)):"";
const moyP=(l,k)=>{const o=l.filter(([v])=>v);return o.length?o.reduce((s,[v,w])=>s+v*w,0)/o.reduce((s,[,w])=>s+w,0):0};

function estime(noms,mil){
 const cand=noms.map(n=>({n,p:PROFILS[n]})).filter(o=>o.p&&!o.p.partiel);
 if(!cand.length)return{vide:"Pas assez de données sur ce cépage pour estimer. Essayez un autre cépage du vin."};
 const coul=teinte(grappe(noms[0])||{vins:"rouge"});
 const tous=avis(),ref=tous.filter(a=>couleurDe(a)==coul),aimes=ref.filter(a=>a.note>=13);
 if(!aimes.length)return{vide:`Notez d'abord quelques ${coul=="Rouge"?"rouges":"blancs"} (13/20 ou plus), ou choisissez 3 cépages de départ : l'estimation s'appuie sur ce que vous aimez.`};
 const C={t:cand.reduce((s,o)=>s+o.p.t,0)/cand.length,ac:cand.reduce((s,o)=>s+o.p.ac,0)/cand.length,c:cand.reduce((s,o)=>s+o.p.c,0)/cand.length,ar:[...new Set(cand.flatMap(o=>o.p.a))]};
 const w=a=>(a.note-12)*a.part,V=aimes.map(a=>({a,v:vec(a),w:w(a)}));
 const U={t:moyP(V.map(o=>[o.v.t,o.w])),ac:moyP(V.map(o=>[o.v.ac,o.w])),c:moyP(V.map(o=>[o.v.c,o.w]))};
 const fam={};V.forEach(o=>o.v.ar.forEach(r=>fam[r]=(fam[r]||0)+o.w));
 const top=Object.entries(fam).sort((a,b)=>b[1]-a[1]).slice(0,6).map(a=>a[0]);
 const dims=coul=="Rouge"?["t","ac","c"]:["ac","c"];
 const dist=(A,B)=>dims.reduce((s,k)=>s+(A[k]&&B[k]?Math.abs(A[k]-B[k]):1),0)/dims.length/2;
 const commun=C.ar.filter(r=>top.includes(r));
 let s=.65*(1-dist(C,U))+.35*Math.min(1,commun.length/3);
 // vins peu aimés : si le candidat leur ressemble plus qu'à vos préférés
 const bof=ref.filter(a=>a.note<=9&&a.part==1&&PROFILS[a.nom]&&!PROFILS[a.nom].partiel);
 if(bof.length){const B={t:moyP(bof.map(a=>[vec(a).t,1])),ac:moyP(bof.map(a=>[vec(a).ac,1])),c:moyP(bof.map(a=>[vec(a).c,1]))};if(dist(C,B)<dist(C,U))s-=.1}
 // ce que vous avez déjà goûté de ces cépages
 const deja=noms.map(n=>({n,l:tous.filter(a=>a.nom==n&&a.part==1&&!a.depart&&!a.coeur)})).filter(o=>o.l.length);
 if(noms.length==1&&deja.length){const m=moy(deja[0].l.map(a=>a.note));s=.5*s+.5*Math.max(0,Math.min(1,(m-8)/10))}
 // âge : ce que vous notez selon l'âge du vin
 const age=mil?AN-mil:null,st=age!=null&&age>=0?stade(noms,age):null;let ageTxt="",delta=0;
 const avecAge=tous.filter(a=>a.age&&a.part==1);
 if(st&&avecAge.length){const par={j:[],m:[],e:[]};avecAge.forEach(a=>par[a.age.s].push(a.note));
  const autres=["j","m","e"].filter(k=>k!=st&&par[k].length>=2);
  if(par[st].length>=2&&autres.length){const mo=moy(par[st]),ma=moy(autres.flatMap(k=>par[k]));delta=Math.max(-12,Math.min(12,(mo-ma)*3));
   if(Math.abs(mo-ma)>=1)ageTxt=`Vous notez les vins ${PLUR[st]} ${fr(mo)}/20 en moyenne, contre ${fr(ma)}/20 pour les autres : estimation ${mo<ma?"baissée":"relevée"}.`}}
 const pct=Math.max(5,Math.min(98,Math.round(s*100+delta)));
 const lib=pct>=75?"Très probable":pct>=60?"Probable":pct>=45?"Incertain":"Peu probable";
 // pourquoi
 const cmp=[];
 [["c","corps","corps"],["ac","acidité","acidité"],["t","tanins","tanins"]].forEach(([k,mot])=>{if(!dims.includes(k))return;const e=C[k]-U[k],L=k=="c"?CO:k=="ac"?AC:TA;
  if(Math.abs(e)<.5)cmp.push((k=="t"?"mêmes ":"même ")+mot+" "+L[Math.round(C[k])]);else cmp.push((e>0?"plus d":"moins d")+(/^[aeiouyéè]/.test(mot)?"'":"e ")+mot)});
 // garde
 const g=garde(noms[0]);let gardeTxt="";
 if(g){const d=g[0],f=g[1];
  if(mil){const a=mil+d,b=mil+f;gardeTxt=AN>b?`⚠️ ${mil} : au-delà de sa garde habituelle (${a} à ${b}). À boire sans tarder.`:AN>=a?`✅ ${mil} : dans sa fenêtre habituelle (${a} à ${b}).`:`⏳ ${mil} : peut attendre. Fenêtre habituelle ${a} à ${b}.`}
  else gardeTxt=`Garde habituelle : ${d} à ${f} ans après la récolte.`}
 const evo=window.EVOLUTION&&EVOLUTION[noms[0]];let evoTxt="";
 if(st&&evo)evoTxt=st=="j"?`<p>Vin jeune, repères habituels</p><p><b>Au nez</b> : ${esc(evo[1])}<br><b>En bouche</b> : ${esc(evo[2])}</p>`:st=="e"?`<p>Vin évolué, repères habituels</p><p><b>Au nez</b> : ${esc(evo[3])}<br><b>En bouche</b> : ${esc(evo[4])}</p>`:`<p>Vin à maturité : le fruit et les arômes d'évolution se mêlent.</p>`;
 const deTxt=deja.map(o=>`${o.n} : ${o.l.slice(0,3).map(a=>`${a.note}/20${a.age?` (${a.age.age} an${a.age.age>1?"s":""}, ${SING[a.age.s]})`:""}`).join(", ")}`);
 return{pct,lib,cmp,commun,deTxt,ageTxt,gardeTxt,evoTxt,coul,st,age}}
const moy=a=>a.reduce((s,n)=>s+n,0)/a.length;

function ouvrir(){
 if(document.querySelector("#qm"))return;
 let noms=[];
 const z=document.createElement("div");z.id="qm";z.setAttribute("role","dialog");z.setAttribute("aria-modal","true");z.setAttribute("aria-label","Ce vin va-t-il me plaire ?");
 z.style.cssText="position:fixed;inset:0;z-index:41;overflow-y:auto;background:var(--bg);padding:20px 16px calc(24px + env(safe-area-inset-bottom))";
 const b="display:block;width:100%;min-height:46px;margin-top:10px;border-radius:99px;border:1px solid var(--line);font:600 .95rem system-ui,sans-serif;cursor:pointer;background:none;color:inherit;text-align:center;";
 const champ="width:100%;font:inherit;font-size:16px;color:inherit;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:11px;box-sizing:border-box";
 z.innerHTML=`<div style="max-width:520px;margin:auto"><h2 style="text-wrap:balance">Ce vin va-t-il me plaire ?</h2><p>Entrez les cépages de la bouteille et son millésime. L'atlas compare avec ce que vous avez aimé.</p>
 <label for="qm-c" style="display:block;font-weight:700;margin:12px 0 4px">Cépage</label><div id="qm-p" style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px"></div>
 <div style="display:flex;gap:6px"><input id="qm-c" autocomplete="off" autocapitalize="none" spellcheck="false" enterkeyhint="done" style="${champ};flex:1;min-width:0"><button type="button" data-plus="1" style="flex:none;padding:0 14px;border-radius:12px;border:1px solid var(--line);background:var(--card);color:inherit;min-height:44px;font:inherit">+ Ajouter</button></div>
 <div id="qm-s" style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px"></div><small style="display:block;margin-top:4px;opacity:.7">Assemblage ? Ajoutez chaque cépage.</small>
 <label for="qm-m" style="display:block;font-weight:700;margin:12px 0 4px">Millésime</label><input id="qm-m" type="number" inputmode="numeric" style="${champ}" placeholder="${AN-5}">
 <button type="button" data-go="1" style="${b}background:var(--acc);color:var(--bg);border:0">Voir mon estimation</button><div id="qm-r" aria-live="polite"></div>
 <button type="button" data-x="1" style="${b}">Fermer</button></div>`;
 const P=z.querySelector("#qm-p"),I=z.querySelector("#qm-c"),R=z.querySelector("#qm-r");
 const dessin=()=>{P.innerHTML=noms.map((n,i)=>`<button type="button" data-i="${i}" aria-label="Retirer ${esc(n)}" style="padding:8px 12px;border-radius:99px;border:0;background:var(--acc);color:var(--bg);min-height:40px;font:inherit">${esc(n)} ×</button>`).join("");R.innerHTML=""};
 const ajoute=()=>{const t=I.value.trim();if(!t)return;const g=window.ATLAS&&ATLAS.cepage?ATLAS.cepage(t):grappe(t);if(!g){R.innerHTML=`<p role="alert">Ce nom n'est pas dans l'atlas.</p>`;return}if(!noms.includes(g.n))noms.push(g.n);I.value="";S.innerHTML="";dessin()};
 I.addEventListener("keydown",e=>{if(e.key=="Enter"){e.preventDefault();ajoute()}});
 const nz=t=>String(t).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
 const S=z.querySelector("#qm-s");
 const sugg=()=>{const q=nz(I.value.trim());if(!q){S.innerHTML="";return}
  const l=G.filter(g=>!noms.includes(g.n)&&nz(g.n).includes(q)).sort((a,b)=>(nz(a.n).startsWith(q)?0:1)-(nz(b.n).startsWith(q)?0:1)).slice(0,5);
  S.innerHTML=l.map(g=>`<button type="button" data-s="${esc(g.n)}" style="padding:8px 12px;border-radius:99px;border:1px solid var(--line);background:var(--card);color:inherit;min-height:40px;font:inherit">${esc(g.n)}</button>`).join("")};
 I.addEventListener("input",sugg);
 z.onclick=e=>{const t=e.target.closest("button");if(!t)return;
  if(t.dataset.x){z.remove();return}
  if(t.dataset.s){I.value=t.dataset.s;ajoute();return}
  if(t.dataset.plus){ajoute();return}
  if(t.dataset.i!=null){noms.splice(+t.dataset.i,1);dessin();return}
  if(t.dataset.go){ajoute();if(!noms.length){R.innerHTML=`<p role="alert">Ajoutez au moins un cépage.</p>`;return}
   const r=estime(noms,millesime(z.querySelector("#qm-m").value));
   if(r.vide){R.innerHTML=`<p style="margin-top:14px">${esc(r.vide)}</p>`;return}
   R.innerHTML=`<div class="carte" style="margin-top:14px;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:12px 16px"><p style="font-size:1.25rem;margin:4px 0"><b>${r.pct} % · ${r.lib}</b></p>
   <div style="height:8px;border-radius:99px;background:var(--line);overflow:hidden"><div style="height:100%;width:${r.pct}%;background:var(--acc)"></div></div>
   ${r.cmp.length?`<p>Comparé à vos préférés : ${r.cmp.join(", ")}.</p>`:""}${r.commun.length?`<p>Arômes en commun : ${esc(r.commun.join(", "))}</p>`:""}
   ${r.deTxt.length?`<p><small>Déjà goûté</small><br>${r.deTxt.map(esc).join("<br>")}</p>`:""}
   ${r.ageTxt?`<p>${esc(r.ageTxt)}</p>`:""}${r.evoTxt}${r.gardeTxt?`<p>${esc(r.gardeTxt)}</p>`:""}
   <p><small>Estimation d'après vos dégustations : une piste, pas une certitude. La garde est un repère par cépage ; le producteur et le millésime comptent beaucoup.</small></p></div>`}};
 document.body.append(z)}
document.addEventListener("click",e=>{if(e.target.closest("[data-qm]"))ouvrir()});

const bouton=`<button type="button" data-qm="1" style="display:block;width:100%;min-height:48px;margin:8px 0;border-radius:99px;border:0;background:var(--acc);color:var(--bg);font:700 .95rem system-ui,sans-serif;cursor:pointer">🔮 Ce vin va-t-il me plaire ?</button>`;
const base=window.profilGout;
if(typeof base=="function")window.profilGout=(fiches,carnet,nomsDe)=>{dernier={fiches,carnet,nomsDe};return bouton+base(fiches,carnet,nomsDe)+carteAge(fiches,nomsDe)};
})();

// --- Accès direct : noter une dégustation / savoir si ça va me plaire, depuis l'accueil ---
(()=>{
const st=document.createElement("style");
st.textContent="#fd .gros[data-a=finir]{position:sticky;bottom:10px;z-index:3;box-shadow:0 4px 14px rgba(0,0,0,.22)}#actions[hidden]{display:none}#actions{display:flex;gap:8px;margin:12px 0}#actions button{flex:1;min-height:48px;border-radius:99px;font:700 .92rem system-ui,sans-serif;cursor:pointer;padding:0 10px}#actions [data-noter]{border:0;background:var(--acc);color:var(--bg)}#actions [data-qm]{border:1px solid var(--acc);background:none;color:var(--acc)}";
document.head.append(st);
const ancre=document.querySelector("#t-carte");if(!ancre)return;
const r=document.createElement("div");r.id="actions";
r.innerHTML=`<button type="button" data-noter="1">✏️ Noter un vin</button><button type="button" data-qm="1">🔮 Va-t-il me plaire ?</button>`;
ancre.parentNode.insertBefore(r,ancre);
const vis=()=>{const g=document.querySelector("#nav3 [data-g=atlas]")?.getAttribute("aria-current")=="true",c=document.querySelector("#sous [data-k=carte]")?.getAttribute("aria-pressed")=="true";r.hidden=!(g&&c)};
document.addEventListener("click",e=>{if(e.target.closest("[data-noter]")){document.querySelector("#nav3 [data-g=deguster]")?.click();setTimeout(()=>document.querySelector("#sous [data-k=fiche]")?.click(),60);return}setTimeout(vis,80)},true);
vis();setTimeout(vis,300);setTimeout(vis,1200);
})();

// --- Suggestions maison à la place de la liste flottante du navigateur (envahissante sur téléphone) ---
(()=>{
const nz=t=>String(t||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();
const st=document.createElement("style");
st.textContent=".sg{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}.sg button{padding:8px 12px;border-radius:99px;border:1px solid var(--line);background:var(--card);color:inherit;min-height:40px;font:inherit}.sg:empty{display:none}";
document.head.append(st);
function equiper(inp){
 const id=inp.getAttribute("list");inp.dataset.sl=id;inp.removeAttribute("list");inp.setAttribute("autocomplete","off");
 const ancre=inp.closest(".saisie")||inp,box=document.createElement("div");box.className="sg";box.setAttribute("aria-label","Suggestions");ancre.after(box);
 const opts=()=>[...document.querySelectorAll("#"+id+" option")].map(o=>o.value);
 const maj=()=>{if(inp.hidden||inp.style.display=="none"){box.innerHTML="";return}const v=inp.value,k=v.lastIndexOf(","),q=nz(v.slice(k+1)).trim();if(!q){box.innerHTML="";return}
  const l=opts().filter(o=>nz(o).includes(q)&&nz(o)!=q).sort((a,b)=>(nz(a).startsWith(q)?0:1)-(nz(b).startsWith(q)?0:1)).slice(0,5);
  box.innerHTML=l.map(o=>`<button type="button" data-v="${o.replace(/"/g,"&quot;")}">${o.replace(/[&<]/g,c=>c=="&"?"&amp;":"&lt;")}</button>`).join("")};
 inp.addEventListener("input",maj);
 box.addEventListener("click",e=>{const b=e.target.closest("[data-v]");if(!b)return;e.stopPropagation();
  const v=inp.value,k=v.lastIndexOf(","),pre=k>=0?v.slice(0,k+1)+" ":"";inp.value=pre+b.dataset.v;
  box.innerHTML="";inp.dispatchEvent(new Event("input",{bubbles:true}));inp.dispatchEvent(new Event("change",{bubbles:true}))});
}
const tout=()=>document.querySelectorAll("#fd input[list]:not([data-sl])").forEach(equiper);
new MutationObserver(tout).observe(document.body,{childList:true,subtree:true});tout();
})();
