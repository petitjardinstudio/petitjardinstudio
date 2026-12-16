// Cépages similaires et profil de goût, calculés à partir des profils de l'atlas et de vos fiches.
(()=>{
const TA=["","tanins légers","tanins moyens","tanins marqués"],AC=["","acidité faible","acidité moyenne","acidité vive"],CO=["","corps léger","corps moyen","corps ample"];
const teinte=g=>/rouge/.test(String(g.vins))?"Rouge":"Blanc";
const grappe=n=>G.find(g=>g.n==n);
function similaires(n,max=4){const g=grappe(n),p=PROFILS[n];if(!g||!p||p.partiel)return[];
 return G.filter(x=>x.n!=n&&PROFILS[x.n]&&!PROFILS[x.n].partiel&&teinte(x)==teinte(g)).map(x=>{const q=PROFILS[x.n],com=p.a.filter(a=>q.a.includes(a));return{g:x,com,s:com.length*2-Math.abs(p.t-q.t)-Math.abs(p.ac-q.ac)-Math.abs(p.c-q.c)}}).sort((a,b)=>b.s-a.s).slice(0,max)}
const bouton=(g,why)=>`<button type="button" data-cep="${g.n.replace(/"/g,"&quot;")}" style="display:block;width:100%;text-align:left;min-height:46px;margin-bottom:8px;padding:8px 12px;border-radius:12px;border:1px solid currentColor;background:none;color:inherit;font:inherit;cursor:pointer"><b>${g.n}</b> ›${why?`<br><small style="opacity:.7">${why}</small>`:""}</button>`;
document.addEventListener("click",e=>{const b=e.target.closest("[data-cep]");if(!b)return;const g=grappe(b.dataset.cep);if(g){e.stopPropagation();ATLAS.ouvrir(g);const d=document.querySelector("#d");if(d)d.scrollTop=0}},true);
const d=document.querySelector("#d");
function ajoute(){const h=d.querySelector("h2");if(!h||d.querySelector(".similaires"))return;const l=similaires(h.textContent.trim()),f=d.querySelector(".close");if(!l.length||!f)return;
 const s=document.createElement("div");s.className="similaires";s.innerHTML="<h3>CÉPAGES SIMILAIRES</h3>"+l.map(x=>bouton(x.g,x.com.length?"en commun : "+x.com.join(", "):"même structure en bouche")).join("");
 const t=[...d.querySelectorAll("h3")].find(x=>x.textContent.trim().startsWith("PARTICULARITÉ"));t?t.before(s):f.before(s)}
if(d)new MutationObserver(ajoute).observe(d,{childList:true,subtree:true});


// --- profil de départ : 3 choix facultatifs, remplacés par les vraies dégustations ---
const DEPART="atlas-depart",CHOIX=["Merlot", "Pinot Noir", "Syrah", "Cabernet Sauvignon", "Grenache noir", "Gamay", "Chardonnay", "Sauvignon Blanc", "Riesling", "Chenin", "Viognier", "Gewurztraminer"];
const lu=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}};
const mis=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let departMem=lu(DEPART,[]);
function choisir(){if(document.querySelector("#dp"))return;let sel=[...departMem];
 const z=document.createElement("div");z.id="dp";z.setAttribute("role","dialog");z.setAttribute("aria-modal","true");z.setAttribute("aria-label","Vos premiers choix");
 z.style.cssText="position:fixed;inset:0;z-index:40;overflow-y:auto;background:var(--bg);padding:20px 16px calc(24px + env(safe-area-inset-bottom))";
 const b="min-height:44px;padding:0 14px;border-radius:99px;border:1px solid var(--line);font:600 .95rem system-ui,sans-serif;cursor:pointer;";
 const dessin=()=>{z.innerHTML=`<div style="max-width:520px;margin:auto"><h2>Vous en aimez déjà ?</h2><p>Choisissez jusqu'à 3 cépages pour voir un premier profil. Vos dégustations le remplaceront.</p><div style="display:flex;flex-wrap:wrap;gap:8px;margin:14px 0">${CHOIX.map(n=>`<button type="button" data-n="${n}" aria-pressed="${sel.includes(n)}" style="${b}background:${sel.includes(n)?"var(--acc)":"var(--card)"};color:${sel.includes(n)?"var(--bg)":"inherit"}">${n}</button>`).join("")}</div><button type="button" data-ok="1" ${sel.length?"":"disabled"} style="${b}width:100%;background:var(--acc);color:var(--bg);opacity:${sel.length?1:.4}">Voir mon profil</button><button type="button" data-non="1" style="${b}width:100%;margin-top:8px;background:none;color:inherit">Passer</button></div>`};
 z.onclick=e=>{const t=e.target.closest("button");if(!t)return;const n=t.dataset.n;
  if(n){sel=sel.includes(n)?sel.filter(x=>x!=n):sel.length<3?[...sel,n]:sel;dessin();return}
  mis(DEPART+"-vu",1);z.remove();if(t.dataset.ok){departMem=sel;mis(DEPART,sel);document.querySelector("#nav3 [data-g=atlas]")?.click();document.querySelector("#nav3 [data-g=gouts]")?.click()}};
 dessin();document.body.append(z)}
document.addEventListener("click",e=>{if(e.target.closest("[data-depart]"))choisir()});
// (plus de fenêtre au premier lancement : le bouton « Choisir 3 … » reste dans Mes goûts)
const boutonDepart=t=>`<button type="button" data-depart="1" style="width:100%;min-height:44px;margin:8px 0;border-radius:99px;border:1px solid currentColor;background:none;color:inherit;font:600 .9rem system-ui,sans-serif;cursor:pointer">${t}</button>`;

// --- profil de goût ---
// Indices d'élevage et d'âge, seulement d'après ce que vous avez coché
function indices(aimes){const l=[...new Set(aimes.map(a=>a.x).filter(x=>x&&((x.fam||[]).length||(x.aromes||[]).length)))];
 const nb=(fam,ar)=>l.filter(x=>(x.fam||[]).includes(fam)||(x.aromes||[]).some(a=>ar.includes(a))).length,oui=n=>n>=2&&n*2>=l.length;
 const b=nb("Boisé",["vanille","chêne","toasté","café","grillé"]),v=nb("Sous-bois et animal",["sous-bois","cuir","figue"]),t=[];
 if(oui(b))t.push(`Le fût semble vous plaire : boisé ou grillé dans ${b} de vos ${l.length} vins aimés.`);
 if(oui(v))t.push(`Les vins un peu évolués aussi : sous-bois ou cuir dans ${v} sur ${l.length}.`);
 return t.length?`<p>${t.join("<br>")}<br><small>Un indice, pas une certitude.</small></p>`:""}
window.profilGout=(fiches,carnet,nomsDe)=>{
 const avis=[];
 fiches.forEach(x=>{const n=nomsDe(x);if(x.note==null&&!n.length)return;(n.length?n:[null]).forEach(nom=>avis.push({nom,x,note:x.note,part:1/Math.max(1,n.length),mel:n}))});
 Object.entries(carnet).forEach(([nom,v])=>{if(v.f&&grappe(nom)&&!avis.some(a=>a.nom==nom&&a.note!=null))avis.push({nom,note:17,coeur:true})});
 const bloc=(coul,titre)=>{
  const l=avis.filter(a=>(a.x&&a.x.couleur?a.x.couleur:a.nom&&grappe(a.nom)?teinte(grappe(a.nom)):"")==coul),aimes=l.filter(a=>a.note>=13);
  const depart=aimes.length<3?departMem.filter(n=>grappe(n)&&teinte(grappe(n))==coul&&!avis.some(a=>a.nom==n)):[];depart.forEach(nom=>aimes.push({nom,note:13,depart:true}));
  if(!aimes.length)return`<div class="carte"><p><b>${titre}</b></p><p><small>${l.length?"Aucun noté 13/20 ou plus pour l'instant.":"Pas encore de vin noté."}</small></p></div>`;
  const noms={},fam={},st={t:[],ac:[],c:[]};
  aimes.forEach(a=>{const part=a.part||1,poids=(a.note-12)*part,p=a.nom&&PROFILS[a.nom],x=a.x||{};
   if(a.nom)(noms[a.nom]=noms[a.nom]||[]).push(a.note);
   const ar=x.aromes&&x.aromes.length?x.aromes:p?p.a:[];ar.forEach(r=>fam[r]=(fam[r]||0)+poids);
   const v=(liste,s)=>s?liste.indexOf(s)+1:0;
   [["t",v(["Légers","Moyens","Marqués"],x.tanins)||(p&&p.t)],["ac",v(["Faible","Moyenne","Vive"],x.acidite)||(p&&p.ac)],["c",v(["Léger","Moyen","Ample"],x.corps)||(p&&p.c)]].forEach(([k,n])=>n&&st[k].push([n,part]))});
  const moy=a=>a.length?Math.round(a.reduce((s,n)=>s+n,0)/a.length):0,pond=a=>a.reduce((s,[n,w])=>s+n*w,0)/a.reduce((s,[,w])=>s+w,0),mo=a=>a.length?Math.round(pond(a)):0;
  const mel=[...new Map(aimes.filter(a=>a.mel&&a.mel.length>1).map(a=>[a.x.id,a])).values()].sort((a,b)=>b.note-a.note).slice(0,3);
  const nbv=new Set(aimes.map(a=>a.x?a.x.id:a.nom)).size;
  const tops=Object.entries(noms).map(([n,v])=>[n,moy(v)]).sort((a,b)=>b[1]-a[1]).slice(0,3);
  const aro=Object.entries(fam).sort((a,b)=>b[1]-a[1]).slice(0,4).map(a=>a[0]);
  const struct=[coul=="Blanc"?"":TA[mo(st.t)],AC[mo(st.ac)],CO[mo(st.c)]].filter(Boolean).join(" · ");
  const goutes=new Set(avis.map(a=>a.nom));
  const idees=[];tops.forEach(([n])=>similaires(n,8).forEach(s=>{if(!goutes.has(s.g.n)&&!idees.some(i=>i.g.n==s.g.n)){const p=PROFILS[n],q=PROFILS[s.g.n],w=[];if(s.com.length)w.push(s.com.join(", ")+" en commun");if(p.c==q.c)w.push("même "+CO[q.c]);if(coul!="Blanc"&&p.t==q.t)w.push("mêmes "+TA[q.t]);if(p.ac==q.ac)w.push("même "+AC[q.ac]);idees.push({g:s.g,why:"Comme votre "+n+" : "+w.slice(0,3).join(" ; ")})}}));
  const adj=[coul=="Blanc"?"":["","souples","aux tanins moyens","charpentés"][mo(st.t)],["","doux, peu acides","équilibrés","vifs"][mo(st.ac)],["","légers","de corps moyen","amples"][mo(st.c)]].filter(Boolean);
  const nomCoul={Rouge:"rouges",Blanc:"blancs",Rosé:"rosés"}[coul];
  const phrase=`Vous aimez les ${nomCoul} ${adj.length>1?adj.slice(0,-1).join(", ")+" et "+adj.at(-1):adj[0]||""}.`;
  const bof=l.filter(a=>a.note!=null&&a.note<=9&&a.nom&&!(a.part<1)&&PROFILS[a.nom]&&!PROFILS[a.nom].partiel);let moins="";
  if(bof.length){const m=k=>bof.reduce((s,a)=>s+PROFILS[a.nom][k],0)/bof.length,moyA=k=>pond(st[k]),d=[];
   [["t","tanins"],["ac","acidité"],["c","corps"]].forEach(([k,mot])=>{if(coul=="Blanc"&&k=="t")return;const e=m(k)-moyA(k);if(Math.abs(e)>=.75)d.push((e>0?"plus":"moins")+(/^[aeiouyéè]/.test(mot)?" d'":" de ")+mot)});
   moins=`<p><small>Vous aimez moins</small><br>${[...new Set(bof.map(a=>a.nom))].join(", ")}${d.length?` : ${d.join(", ")} que vos préférés.`:""}</p>`}
  return`<div class="carte"><p><b>${titre}</b></p><p style="font-size:1.1rem"><b>${phrase}</b></p>${aro.length?`<p><small>Les arômes qui reviennent</small><br>${aro.join(", ")}</p>`:""}${tops.length?`<p><small>Parce que vous avez aimé</small><br>${tops.map(([n,m])=>`${n} ${depart.includes(n)?"(choisi au départ)":"("+m+"/20)"}`).join("<br>")}</p>`:""}${mel.length?`<p><small>Assemblages que vous avez aimés</small><br>${mel.map(a=>`${a.mel.join(" + ")} (${a.note}/20)`).join("<br>")}</p>`:""}${indices(aimes)}${moins}${depart.length?`<p><small>Profil de départ, d'après vos choix. Il s'efface après 3 vins aimés.</small></p>`:nbv<3?`<p><small>Tendance provisoire : ${nbv} vin${nbv>1?"s":""} aimé${nbv>1?"s":""}. Elle s'affine à partir de 3.</small></p>`:""}${idees.length?`<p><b>À essayer ensuite</b></p>${idees.slice(0,3).map(i=>bouton(i.g,i.why)).join("")}`:""}</div>`};
 return`<p><small>Calculé à partir de vos vins notés 13/20 ou plus et de vos favoris ♥.</small></p>${bloc("Rouge","🍷 En rouge")}${bloc("Blanc","🥂 En blanc")}${avis.some(a=>a.x&&a.x.couleur=="Rosé")?bloc("Rosé","🌸 En rosé"):""}${boutonDepart(departMem.length?"Modifier mes choix de départ":"Choisir 3 cépages que j'aime")}`};
})();
