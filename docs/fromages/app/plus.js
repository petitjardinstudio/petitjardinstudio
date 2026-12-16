// Fromages : statistiques, « Jeune ou affiné ? » et « Ce fromage va-t-il me plaire ? ». Tout est calculé sur ce téléphone.
(()=>{
if(typeof F=="undefined"||!window.ATLAS)return;
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const moy=a=>a.length?a.reduce((s,n)=>s+n,0)/a.length:null,fr=n=>n==null?"—":(Math.round(n*10)/10).toLocaleString("fr-FR");
const LAIT={V:"vache",C:"chèvre",B:"brebis",U:"bufflonne",M:"mélange"},FAM={F:"Frais",FL:"Croûte fleurie",LA:"Croûte lavée",NC:"Pressée non cuite",PC:"Pressée cuite",PE:"Persillé",CH:"Chèvre affiné",FI:"Pâte filée",FO:"Fondu ou fermenté"};
const AR={l:"🥛 Lacté",b:"🧈 Beurre",n:"🌰 Noisette",f:"🍎 Fruité",h:"🌿 Herbacé",a:"🐄 Animal",s:"🍄 Sous-bois",p:"🌶️ Piquant",u:"🔥 Fumé",c:"🍯 Caramel",v:"🍋 Acidulé"},LAITL={V:"Lait de vache",C:"Lait de chèvre",B:"Lait de brebis",U:"Lait de bufflonne",M:"Lait de mélange"};
const pl=t=>String(t||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
const cherche=t=>{const k=pl(t);return k?F.find(x=>pl(x.n)==k)||(window.ATLAS.cepage&&ATLAS.cepage(t))||null:null};
let periode="tout";
const st=document.createElement("style");
st.textContent=`#fd .tuiles{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0}#fd .tuile{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:10px 12px}#fd .tuile b{display:block;font:700 1.7rem system-ui,sans-serif}#fd .barre{display:grid;grid-template-columns:minmax(0,38%) 1fr 6.5em;gap:8px;align-items:center;margin:7px 0;font-size:.9rem}#fd .barre span:last-child{text-align:right;white-space:nowrap}#fd .barre i{display:block;height:12px;border-radius:0 4px 4px 0;background:var(--acc)}#fd .mois{display:flex;gap:2px;align-items:flex-end;height:120px;border-bottom:1px solid var(--line);margin-top:8px}#fd .mois button{flex:1;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:2px;border:0;background:none;padding:0;font-size:.7rem}#fd .mois i{display:block;width:70%;max-width:24px;border-radius:4px 4px 0 0;background:var(--acc)}#fd .axe{display:flex;gap:2px;font-size:.65rem;color:var(--mute)}#fd .axe span{flex:1;text-align:center}`;
document.head.append(st);
const barres=(l)=>{const max=Math.max(...l.map(x=>x[1]),1);return l.map(([n,v,d])=>`<div class="barre"><span>${esc(n)}</span><span><i style="width:${Math.max(2,v/max*100)}%"></i></span><span>${d??v}</span></div>`).join("")};
const carte=(t,h,aide)=>`<div class="carte"><p><b>${t}</b></p>${h}${aide?`<p><small>${aide}</small></p>`:""}</div>`;
// --- affinage lu dans la fiche (ex. « 12 mois », « 2 ans », « 6 semaines ») ---
const mois=x=>{const s=String(x.rAffinage||"").toLowerCase().replace(",",".");if(!s.trim())return null;
 const m=s.match(/(\d+(?:\.\d+)?)\s*(mois|m\b|ans?|a\b|semaines?|sem\b|jours?|j\b)/);
 if(m){const n=+m[1],u=m[2];return u[0]=="a"?n*12:u[0]=="s"?n/4.3:u[0]=="j"?n/30:n}
 if(/vieux|extra|tr[eè]s affin/.test(s))return 18;if(/jeune|frais/.test(s))return 2;if(/demi|affin/.test(s))return 6;return null};
const stade=m=>m<4?"j":m<12?"m":"v",NOM={j:"jeunes (moins de 4 mois)",m:"affinés (4 à 11 mois)",v:"vieux (1 an et plus)"},NOMC={j:"jeunes",m:"affinés",v:"vieux"};
const nomsDe=x=>{const v=cherche(x.rNom);return v?[v.n]:[]};
function carteAge(fiches){
 const L=fiches.filter(x=>x.note!=null&&mois(x)!=null);
 if(!L.length){const n=fiches.filter(x=>x.note!=null).length;return n>=3?`<div class="carte"><p><b>🕰 Jeune ou affiné ?</b></p><p><small>Notez l'affinage dans la fiche (ex. 12 mois) : l'atlas verra si vous préférez les fromages jeunes ou affinés.</small></p></div>`:""}
 const g={j:[],m:[],v:[]};L.forEach(x=>g[stade(mois(x))].push(x.note));
 const k=["j","m","v"].filter(s=>g[s].length);
 const lignes=k.map(s=>`<p>${NOM[s][0].toUpperCase()+NOM[s].slice(1)} : <b>${fr(moy(g[s]))}/20</b> (${g[s].length} fromage${g[s].length>1?"s":""})</p>`).join("");
 const f=k.filter(s=>g[s].length>=2).map(s=>({s,m:moy(g[s])}));let verdict="";
 if(f.length>=2){f.sort((a,b)=>b.m-a.m);if(f[0].m-f[f.length-1].m>=2)verdict=`<p><b>Vous préférez les fromages ${NOMC[f[0].s]}.</b></p>`}
 const par={};L.forEach(x=>nomsDe(x).forEach(n=>{(par[n]=par[n]||[]).push({s:stade(mois(x)),note:x.note})}));
 const opp=Object.entries(par).map(([n,v])=>{const a=v.filter(x=>x.s=="j"),b=v.filter(x=>x.s=="v"||x.s=="m");if(!a.length||!b.length)return null;const d=moy(a.map(x=>x.note))-moy(b.map(x=>x.note));return Math.abs(d)>=3?`${esc(n)} : jeune ${fr(moy(a.map(x=>x.note)))}/20, affiné ${fr(moy(b.map(x=>x.note)))}/20`:null}).filter(Boolean);
 return carte("🕰 Jeune ou affiné ?",verdict+lignes+(opp.length?`<p><small>Un même fromage, deux avis</small><br>${opp.join("<br>")}</p>`:""),(k.length<2?"Il faut des fromages d'au moins deux niveaux d'affinage pour comparer. ":"")+"D'après l'affinage noté sur vos fiches.")}
// --- statistiques ---
window.statsFromages=(toutes)=>{
 const jour=new Date(),depuis=m=>{const d=new Date(jour.getFullYear(),jour.getMonth()-m,jour.getDate()+1);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
 const L=periode=="tout"?toutes:toutes.filter(x=>x.date>=depuis(+periode));
 const filtres=`<div class="ch" style="margin:10px 0">${[["3","3 mois"],["12","12 mois"],["tout","Tout"]].map(([v,t])=>`<button type="button" data-periode="${v}" aria-pressed="${periode==v}">${t}</button>`).join("")}</div>`;
 if(!L.length)return filtres+`<p><small>${toutes.length?"Aucune dégustation sur cette période.":"Terminez une fiche pour voir vos statistiques."}</small></p>`;
 const notes=L.filter(x=>x.note!=null).map(x=>x.note),cep={};
 L.forEach(x=>nomsDe(x).forEach(n=>{const c=cep[n]=cep[n]||{n:0,notes:[]};c.n++;if(x.note!=null)c.notes.push(x.note)}));
 const C=Object.entries(cep).map(([n,c])=>({nom:n,n:c.n,m:moy(c.notes),k:c.notes.length})),bus=[...C].sort((a,b)=>b.n-a.n||a.nom.localeCompare(b.nom,"fr"));
 const aimes=C.filter(x=>x.k>=1).sort((a,b)=>b.m-a.m);
 const avis=[];
 if(bus.length&&aimes.length&&bus[0].nom!=aimes[0].nom&&aimes[0].m-(bus[0].m??aimes[0].m)>=1)avis.push(`Vous mangez surtout du <b>${esc(bus[0].nom)}</b> (${fr(bus[0].m)}/20), mais vous notez mieux le <b>${esc(aimes[0].nom)}</b> (${fr(aimes[0].m)}/20).`);
 const premiers={};[...toutes].sort((a,b)=>String(a.date).localeCompare(b.date)).forEach(x=>nomsDe(x).forEach(n=>premiers[n]=premiers[n]||x.date));
 const neufs=periode=="tout"?[]:C.filter(x=>premiers[x.nom]>=depuis(+periode));
 if(neufs.length)avis.push(`${neufs.length} nouveau${neufs.length>1?"x":""} fromage${neufs.length>1?"s":""} découvert${neufs.length>1?"s":""} sur la période.`);
 const dec=(cle,lib)=>{const m={};L.forEach(x=>nomsDe(x).forEach(n=>{const f=F.find(y=>y.n==n);if(f){const k=lib(cle(f));if(k)m[k]=(m[k]||0)+1}}));return Object.entries(m).sort((a,b)=>b[1]-a[1]).slice(0,6)};
 const laits=dec(f=>f.lait,k=>LAITL[k]||""),fams=dec(f=>f.fam,k=>FAM[k]);
 const reg=dec(f=>f.r,k=>k),M=[...Array(12)].map((_,i)=>{const d=new Date(jour.getFullYear(),jour.getMonth()-11+i,1),k=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0");return{k,court:d.toLocaleDateString("fr-FR",{month:"narrow"}),long:d.toLocaleDateString("fr-FR",{month:"long",year:"numeric"}),n:toutes.filter(x=>String(x.date).startsWith(k)).length}}),mm=Math.max(...M.map(x=>x.n),1);
 const prix=L.filter(x=>+x.rPrix>0&&x.note!=null),tr=[["Moins de 25 € le kilo",0,25],["25 à 40 € le kilo",25,40],["40 € le kilo et plus",40,1e9]].map(([t,a,b])=>{const l=prix.filter(x=>+x.rPrix>=a&&+x.rPrix<b);return[t,l.length?moy(l.map(x=>x.note)):0,l.length]}).filter(x=>x[2]);
 return filtres+`<div class="tuiles">${[[L.length,"fromages mangés"],[fr(moy(notes))+(notes.length?" /20":""),"note moyenne"],[C.length,"fromages différents"],[notes.filter(n=>n>=15).length,"coups de cœur (15 et +)"]].map(([v,t])=>`<div class="tuile"><b>${v}</b><small>${t}</small></div>`).join("")}</div>
 ${avis.length?carte("À retenir",avis.map(a=>`<p>${a}</p>`).join("")):""}
 ${bus.length?carte("Fromages les plus mangés",barres(bus.slice(0,6).map(x=>[x.nom,x.n,x.n+(x.m!=null?` · ${fr(x.m)}/20`:"")])),"Nombre de dégustations, puis votre note moyenne."):""}
 ${fams.length?carte("Types de pâte",barres(fams)):""}${laits.length?carte("Laits",barres(laits)):""}
 ${carte("Au fil des mois",`<div class="mois">${M.map(x=>`<button type="button" data-mois="${x.long} : ${x.n} fromage${x.n>1?"s":""}" aria-label="${x.long} : ${x.n}">${x.n?x.n:""}<i style="height:${x.n/mm*80}%"></i></button>`).join("")}</div><div class="axe">${M.map(x=>`<span>${x.court}</span>`).join("")}</div><p><small id="mois-info">12 derniers mois. Touchez un mois pour le détail.</small></p>`)}
 ${reg.length?carte("Régions et pays",barres(reg.slice(0,5))):""}
 ${prix.length>=3?carte("Prix et plaisir",barres(tr.map(([t,m,n])=>[t,m,`${fr(m)}/20 (${n})`])),"Votre note moyenne par tranche de prix au kilo, avec le nombre de fromages."):""}
 <p><small>Calculé sur ce téléphone à partir de vos fiches.</small></p>`};
document.addEventListener("click",e=>{const m=e.target.closest("[data-mois]");if(m)document.querySelector("#mois-info").textContent=m.dataset.mois;
 const p=e.target.closest("[data-periode]");if(p){periode=p.dataset.periode;document.querySelector("#fd [data-onglet=s]")?.click()}},true);
// --- « Ce fromage va-t-il me plaire ? » ---
const sim=(a,b)=>{const o=a.ar.filter(x=>x!="p"),p=b.ar.filter(x=>x!="p"),com=o.filter(x=>p.includes(x)),u=new Set([...o,...p]).size||1;
 return{s:.35*(a.fam==b.fam)+.1*(a.lait==b.lait)+.3*(com.length/u)+.25*(1-Math.abs(a.force-b.force)/4),com,fam:a.fam==b.fam,lait:a.lait==b.lait}};
function notes(){const dernier=(window.ATLAS&&ATLAS.donneesGout?ATLAS.donneesGout():null)||window.__dg||null;const m={};(dernier?.fiches||[]).forEach(x=>nomsDe(x).forEach(n=>{if(x.note!=null)(m[n]=m[n]||[]).push(x.note)}));
 Object.entries(dernier?.carnet||{}).forEach(([n,v])=>{if(v.f&&!m[n])m[n]=[17]});
 return Object.entries(m).map(([n,v])=>({f:F.find(f=>f.n==n),note:moy(v)})).filter(a=>a.f)}
function estime(c){
 const R=notes(),aimes=R.filter(a=>a.note>=13&&a.f!=c),bof=R.filter(a=>a.note<=9&&a.f!=c),deja=R.find(a=>a.f==c);
 if(!aimes.length)return{vide:"Notez d'abord un fromage 13/20 ou plus, ou mettez-en un en favori ♥ : l'atlas pourra comparer."};
 const S=aimes.map(a=>({a,...sim(c,a.f)})).sort((x,y)=>y.s-x.s),p=moy(S.slice(0,2).map(x=>x.s));
 const T=bof.map(a=>sim(c,a.f).s),q=T.length?Math.max(...T):0;
 let pct=Math.round(Math.max(5,Math.min(95,25+85*p-(q>p?30*(q-p)/Math.max(q,.01):0))));
 if(deja)pct=Math.round(deja.note>=13?Math.max(pct,60+(deja.note-13)*8):Math.min(pct,40));
 const lib=pct>=75?"Très probable":pct>=60?"Probable":pct>=45?"Incertain":"Peu probable";
 return{pct,lib,proche:S[0],deja,loin:q>p&&bof.length}}
function ouvrir(){
 if(document.querySelector("#qm"))return;
 const z=document.createElement("div");z.id="qm";z.setAttribute("role","dialog");z.setAttribute("aria-modal","true");z.setAttribute("aria-label","Ce fromage va-t-il me plaire ?");
 z.style.cssText="position:fixed;inset:0;z-index:41;overflow-y:auto;background:var(--bg);padding:20px 16px calc(24px + env(safe-area-inset-bottom))";
 const b="display:block;width:100%;min-height:46px;margin-top:10px;border-radius:99px;border:1px solid var(--line);font:600 .95rem system-ui,sans-serif;cursor:pointer;background:none;color:inherit;text-align:center;";
 z.innerHTML=`<div style="max-width:520px;margin:auto"><h2 style="text-wrap:balance">Ce fromage va-t-il me plaire ?</h2><p>Tapez le nom du fromage. L'atlas le compare avec ceux que vous avez aimés.</p>
 <label for="qm-c" style="display:block;font-weight:700;margin:12px 0 4px">Fromage</label><input id="qm-c" autocomplete="off" autocapitalize="none" spellcheck="false" style="width:100%;font:inherit;font-size:16px;color:inherit;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:11px;box-sizing:border-box"><div id="qm-s" style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px"></div><div id="qm-r" aria-live="polite"></div>
 <button type="button" data-x="1" style="${b}">Fermer</button></div>`;
 const I=z.querySelector("#qm-c"),S=z.querySelector("#qm-s"),R=z.querySelector("#qm-r");
 I.addEventListener("input",()=>{R.innerHTML="";const q=pl(I.value);if(!q){S.innerHTML="";return}
  const l=F.filter(f=>pl(f.n).includes(q)||(typeof AUTRES_NOMS!="undefined"&&(AUTRES_NOMS[f.n]||[]).some(a=>pl(a).includes(q)))).sort((a,c)=>(pl(a.n).startsWith(q)?0:1)-(pl(c.n).startsWith(q)?0:1)).slice(0,5);
  S.innerHTML=l.length?l.map(f=>`<button type="button" data-s="${F.indexOf(f)}" style="padding:8px 12px;border-radius:99px;border:1px solid var(--line);background:var(--card);color:inherit;min-height:40px;font:inherit">${esc(f.n)}</button>`).join(""):`<small>Ce nom n'est pas dans l'atlas.</small>`});
 z.onclick=e=>{const t=e.target.closest("button");if(!t)return;
  if(t.dataset.x){z.remove();return}
  if(t.dataset.s!=null){const c=F[+t.dataset.s];I.value=c.n;S.innerHTML="";const r=estime(c);
   if(r.vide){R.innerHTML=`<p style="margin-top:14px">${esc(r.vide)}</p>`;return}
   const pr=r.proche,ar=pr.com.map(k=>AR[k]).join(", ");
   R.innerHTML=`<div class="carte" style="margin-top:14px;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:12px 16px"><h3 style="margin:0 0 4px">${esc(c.n)}</h3><p style="font-size:1.25rem;margin:4px 0"><b>${r.pct} % · ${r.lib}</b></p>
   <div style="height:8px;border-radius:99px;background:var(--line);overflow:hidden"><div style="height:100%;width:${r.pct}%;background:var(--acc)"></div></div>
   <p>Le plus proche de vos préférés : <b>${esc(pr.a.f.n)}</b></p>${pr.fam?`<p><small>Même famille de pâte</small></p>`:""}${pr.lait?`<p><small>${LAITL[c.lait]}</small></p>`:""}${ar?`<p><small>Arômes en commun</small><br>${ar}</p>`:""}
   ${r.loin?`<p>Il ressemble aussi à un fromage que vous avez moins aimé.</p>`:""}
   ${r.deja?`<p><small>Déjà goûté</small><br>${fr(r.deja.note)}/20</p>`:""}
   <p><small>Estimation d'après vos dégustations : une piste, pas une certitude. L'affinage et le producteur comptent beaucoup.</small></p></div>`}};
 document.body.append(z)}
document.addEventListener("click",e=>{if(e.target.closest("[data-qm]"))ouvrir()});
const bouton=`<button type="button" data-qm="1" style="display:block;width:100%;min-height:48px;margin:8px 0;border-radius:99px;border:0;background:var(--acc);color:var(--bg);font:700 .95rem system-ui,sans-serif;cursor:pointer">🔮 Ce fromage va-t-il me plaire ?</button>`;
const base=window.profilGout;
if(typeof base=="function")window.profilGout=(fiches,carnet,nomsD)=>{window.__dg={fiches,carnet};const h=base(fiches,carnet,nomsD);return bouton+h+carteAge(fiches)};
})();
// Évite le doublon « 223 fromages » quand aucun filtre n'est actif : le total reste visible dans la ligne France / monde.
(()=>{const c=document.querySelector("#count");if(!c||typeof F=="undefined")return;
 const maj=()=>{c.style.display=/^\s*\d+\s+fromages?\s*$/.test(c.textContent)&&parseInt(c.textContent)==F.length?"none":""};
 new MutationObserver(maj).observe(c,{childList:true,characterData:true,subtree:true});maj()})();

// --- Accès direct : noter une dégustation / savoir si ça va me plaire, depuis l'accueil ---
(()=>{
const st=document.createElement("style");
st.textContent="#fd .gros[data-a=finir]{position:sticky;bottom:10px;z-index:3;box-shadow:0 4px 14px rgba(0,0,0,.22)}#actions[hidden]{display:none}#actions{display:flex;gap:8px;margin:12px 0}#actions button{flex:1;min-height:48px;border-radius:99px;font:700 .92rem system-ui,sans-serif;cursor:pointer;padding:0 10px}#actions [data-noter]{border:0;background:var(--acc);color:var(--bg)}#actions [data-qm]{border:1px solid var(--acc);background:none;color:var(--acc)}";
document.head.append(st);
const ancre=document.querySelector("#t-carte");if(!ancre)return;
const r=document.createElement("div");r.id="actions";
r.innerHTML=`<button type="button" data-noter="1">✏️ Noter un fromage</button><button type="button" data-qm="1">🔮 Va-t-il me plaire ?</button>`;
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
