// Profil de goût, calculé à partir de vos fiches et favoris.
(()=>{
const LAIT={V:"Vache",C:"Chèvre",B:"Brebis",U:"Bufflonne",M:"Mélange"};
const FAM={F:"Frais",FL:"Croûte fleurie",LA:"Croûte lavée",NC:"Pressée non cuite",PC:"Pressée cuite",PE:"Persillé",CH:"Chèvre affiné",FI:"Pâte filée",FO:"Fondu ou fermenté"};
const AR={l:"🥛 Lacté",b:"🧈 Beurre",n:"🌰 Noisette",f:"🍎 Fruité",h:"🌿 Herbacé",a:"🐄 Animal",s:"🍄 Sous-bois",p:"🌶️ Piquant",u:"🔥 Fumé",c:"🍯 Caramel",v:"🍋 Acidulé"};

// --- profil de départ : 3 choix facultatifs, remplacés par les vraies dégustations ---
const DEPART="fromages-depart",CHOIX=["Comté", "Camembert de Normandie", "Roquefort", "Reblochon", "Munster", "Morbier", "Brie de Meaux", "Crottin de Chavignol", "Beaufort", "Saint-Nectaire", "Époisses", "Mozzarella di Bufala"];
const lu=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}};
const mis=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let departMem=lu(DEPART,[]);
function choisir(){if(document.querySelector("#dp"))return;let sel=[...departMem];
 const z=document.createElement("div");z.id="dp";z.setAttribute("role","dialog");z.setAttribute("aria-modal","true");z.setAttribute("aria-label","Vos premiers choix");
 z.style.cssText="position:fixed;inset:0;z-index:40;overflow-y:auto;background:var(--bg);padding:20px 16px calc(24px + env(safe-area-inset-bottom))";
 const b="min-height:44px;padding:0 14px;border-radius:99px;border:1px solid var(--line);font:600 .95rem system-ui,sans-serif;cursor:pointer;";
 const dessin=()=>{z.innerHTML=`<div style="max-width:520px;margin:auto"><h2>Vous en aimez déjà ?</h2><p>Choisissez jusqu'à 3 fromages pour voir un premier profil. Vos dégustations le remplaceront.</p><div style="display:flex;flex-wrap:wrap;gap:8px;margin:14px 0">${CHOIX.map(n=>`<button type="button" data-n="${n}" aria-pressed="${sel.includes(n)}" style="${b}background:${sel.includes(n)?"var(--acc)":"var(--card)"};color:${sel.includes(n)?"var(--bg)":"inherit"}">${n}</button>`).join("")}</div><button type="button" data-ok="1" ${sel.length?"":"disabled"} style="${b}width:100%;background:var(--acc);color:var(--bg);opacity:${sel.length?1:.4}">Voir mon profil</button><button type="button" data-non="1" style="${b}width:100%;margin-top:8px;background:none;color:inherit">Passer</button></div>`};
 z.onclick=e=>{const t=e.target.closest("button");if(!t)return;const n=t.dataset.n;
  if(n){sel=sel.includes(n)?sel.filter(x=>x!=n):sel.length<3?[...sel,n]:sel;dessin();return}
  mis(DEPART+"-vu",1);z.remove();if(t.dataset.ok){departMem=sel;mis(DEPART,sel);document.querySelector("#nav3 [data-g=atlas]")?.click();document.querySelector("#nav3 [data-g=gouts]")?.click()}};
 dessin();document.body.append(z)}
document.addEventListener("click",e=>{if(e.target.closest("[data-depart]"))choisir()});
// (plus de fenêtre au premier lancement : le bouton « Choisir 3 … » reste dans Mes goûts)
const boutonDepart=t=>`<button type="button" data-depart="1" style="width:100%;min-height:44px;margin:8px 0;border-radius:99px;border:1px solid currentColor;background:none;color:inherit;font:600 .9rem system-ui,sans-serif;cursor:pointer">${t}</button>`;

window.profilGout=(fiches,carnet,nomsDe)=>{
 const avis={};
 fiches.forEach(x=>nomsDe(x).forEach(n=>{if(x.note!=null)(avis[n]=avis[n]||[]).push(x.note)}));
 Object.entries(carnet).forEach(([n,v])=>{if(v.f&&!avis[n])avis[n]=[17]});
 const L=Object.entries(avis).map(([n,v])=>({f:F.find(f=>f.n==n),note:Math.round(v.reduce((s,x)=>s+x,0)/v.length)})).filter(a=>a.f),aimes=L.filter(a=>a.note>=13).sort((a,b)=>b.note-a.note);
 const depart=aimes.length<3?departMem.filter(n=>!avis[n]&&F.some(f=>f.n==n)):[];depart.forEach(n=>{aimes.push({f:F.find(f=>f.n==n),note:13,depart:true});avis[n]=[13]});
 if(!aimes.length)return boutonDepart("Choisir 3 fromages que j'aime")+`<div class="carte"><p><b>Pas encore de profil</b></p><p><small>Notez un fromage 13/20 ou plus, ou mettez-le en favori ♥.</small></p></div>`;
 const compte=cle=>{const m={};aimes.forEach(a=>[].concat(cle(a.f)).forEach(k=>m[k]=(m[k]||0)+a.note-12));return Object.entries(m).sort((a,b)=>b[1]-a[1]).map(x=>x[0])};
 const lait=compte(f=>f.lait).slice(0,2).map(k=>LAIT[k].toLowerCase()),fam=compte(f=>f.fam).slice(0,2).map(k=>FAM[k].toLowerCase()),aro=compte(f=>f.ar.filter(a=>a!="p")).slice(0,4).map(k=>AR[k]);
 const force=Math.round(aimes.reduce((s,a)=>s+a.f.force,0)/aimes.length);
 const idees=F.filter(f=>!avis[f.n]&&!f.m).map(f=>{let best=null;aimes.slice(0,3).forEach(a=>{const com=f.ar.filter(x=>x!="p"&&a.f.ar.includes(x)),sc=com.length*2+(f.fam==a.f.fam?3:0)+(f.lait==a.f.lait?1:0)-Math.abs(f.force-a.f.force);if(!best||sc>best.sc)best={sc,com,a}});return{f,...best}}).sort((a,b)=>b.sc-a.sc||(b.f.lab?1:0)-(a.f.lab?1:0)).slice(0,3);
 const mot=k=>AR[k].replace(/^\S+\s/,"").toLowerCase(),PAR=["très doux","doux","de force moyenne","corsés","très forts"];
 const raison=i=>{const w=[];if(i.com.length)w.push(i.com.map(mot).join(", ")+" en commun");if(i.f.fam==i.a.f.fam)w.push("même pâte");if(i.f.lait==i.a.f.lait)w.push("lait de "+LAIT[i.f.lait].toLowerCase());return"Comme votre "+i.a.f.n+" : "+w.slice(0,3).join(" ; ")};
 const ouvre=i=>`<button type="button" data-pf="${F.indexOf(i.f)}" style="display:block;width:100%;text-align:left;min-height:46px;margin-bottom:8px;padding:8px 12px;border-radius:12px;border:1px solid currentColor;background:none;color:inherit;font:inherit;cursor:pointer"><b>${i.f.n}</b> ›<br><small style="opacity:.7">${raison(i)}</small></button>`;
 const bof=L.filter(a=>a.note<=9);let moins="";
 if(bof.length){const e=bof.reduce((s,a)=>s+a.f.force,0)/bof.length-aimes.reduce((s,a)=>s+a.f.force,0)/aimes.length;
  moins=`<p><small>Vous aimez moins</small><br>${bof.map(a=>a.f.n).join(", ")}${Math.abs(e)>=.75?` : ${e>0?"plus forts":"plus doux"} que vos préférés.`:""}</p>`}
 const phrase=`Vous aimez les fromages ${PAR[force-1]}, au lait de ${lait.join(" et de ")}, surtout de la famille « ${fam.join(" » ou « ")} ».`;
 return`<p><small>Calculé à partir de vos fromages notés 13/20 ou plus et de vos favoris ♥.</small></p><div class="carte"><p style="font-size:1.1rem"><b>${phrase}</b></p><p><small>Les arômes qui reviennent</small><br>${aro.join(", ")}</p><p><small>Parce que vous avez aimé</small><br>${aimes.slice(0,3).map(a=>`${a.f.n} ${a.depart?"(choisi au départ)":"("+a.note+"/20)"}`).join("<br>")}</p>${moins}${depart.length?`<p><small>Profil de départ, d'après vos choix. Il s'efface après 3 fromages aimés.</small></p>`:aimes.length<3?`<p><small>Tendance provisoire : moins de 3 fromages aimés.</small></p>`:""}</div><div class="carte"><p><b>À essayer ensuite</b></p>${idees.map(ouvre).join("")}</div>${boutonDepart(departMem.length?"Modifier mes choix de départ":"Choisir 3 fromages que j'aime")}`};
document.addEventListener("click",e=>{const b=e.target.closest("[data-pf]");if(b)ATLAS.ouvrir(F[b.dataset.pf])});
})();
