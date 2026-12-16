// Fiches avancées + onglet Dégustation. Repères généraux et indicatifs, à nuancer selon le millésime et le vinificateur.
// nom|arômes|tanins(0-3)|acidité(1-3)|corps(1-3)|maturité(1-3)|origine
const PROFILS=`Merlot|prune,cerise,mûre,cacao|2|2|2|1|Bordelais ; issu du Cabernet Franc et de la Magdeleine noire des Charentes
Cabernet Sauvignon|cassis,poivron,mûre,menthe|3|2|3|3|Bordelais ; croisement du Cabernet Franc et du Sauvignon Blanc
Cabernet Franc|framboise,violette,poivron,cassis|2|3|2|2|Cépage ancien, parent du Merlot et du Cabernet Sauvignon
Pinot Noir|cerise,framboise,sous-bois,fraise|1|3|1|1|Très ancien cépage de l'est de la France
Gamay|fraise,framboise,cerise,banane,violette|1|3|1|1|Bourgogne ; issu du Pinot et du Gouais blanc
Syrah|mûre,poivre,violette,olive,réglisse|3|2|3|2|Nord du Rhône ; issue de la Dureza et de la Mondeuse blanche
Grenache noir|fraise,prune,épices,réglisse,figue|2|1|3|3|Originaire d'Espagne
Chardonnay|pomme,beurre,noisette,citron,pêche|0|2|3|1|Bourgogne ; issu du Pinot et du Gouais blanc
Sauvignon Blanc|agrumes,buis,exotique,citron|0|3|1|1|Val de Loire ; descendant du Savagnin
Chenin|coing,miel,pomme,poire|0|3|2|2|Anjou ; descendant du Savagnin
Sémillon|miel,figue,cire,abricot|0|1|3|2|Sud-Ouest
Riesling|citron,pêche,minéral,floral|0|3|1|3|Vallée du Rhin
Viognier|abricot,pêche,floral,violette|0|1|3|2|Nord du Rhône
Cinsault|fraise,framboise,floral|1|2|1|2|Midi de la France
Carignan|mûre,prune,épices,garrigue|3|3|3|3|Originaire d'Espagne
Mourvèdre|mûre,garrigue,cuir,poivre|3|2|3|3|Originaire d'Espagne
Tibouren|floral,garrigue,fraise|1|2|1|2|Provence
Tannat|mûre,prune,réglisse,cacao|3|3|3|3|Piémont pyrénéen
Côt (Malbec)|prune,violette,mûre,réglisse|3|2|3|2|Sud-Ouest
Négrette|violette,réglisse,framboise,poivre|2|1|2|2|Fronton, Sud-Ouest
Fer Servadou|cassis,poivron,poivre,framboise|2|3|2|3|Sud-Ouest
Duras|poivre,épices,cerise,mûre|2|2|2|2|Tarn
Petit Verdot|violette,épices,mûre,réglisse|3|3|3|3|Sud-Ouest et Bordelais
Carmenère|cassis,poivron,mûre,cacao|2|2|3|3|Bordelais ; descendant du Cabernet Franc
Mondeuse|poivre,violette,cerise,prune|2|3|2|3|Savoie
Poulsard|fraise,framboise,cerise|1|3|1|1|Jura
Trousseau|cerise,épices,fraise,prune|2|2|2|2|Jura
Pinot Meunier|pomme,fraise,framboise|1|3|1|1|Mutation de la famille des Pinots
Grolleau|fraise,framboise,banane|1|3|1|2|Val de Loire
Pineau d'Aunis|poivre,fraise,framboise|1|3|1|3|Val de Loire
Niellucciu|cerise,garrigue,épices,cuir|2|3|2|3|Corse ; identique au Sangiovese italien
Sciaccarellu|poivre,fraise,framboise,garrigue|1|2|2|3|Corse
Aligoté|citron,pomme,floral|0|3|1|1|Bourgogne ; issu du Pinot et du Gouais blanc
Melon de Bourgogne|iodé,citron,pomme,minéral|0|3|1|1|Bourgogne ; issu du Pinot et du Gouais blanc
Savagnin|noix,curry,épices,pomme|0|3|3|3|Est de la France ; parent de nombreux cépages
Jacquère|floral,minéral,citron,pomme|0|3|1|2|Savoie
Altesse|miel,amande,floral,poire|0|2|2|3|Savoie
Marsanne|noisette,cire,poire,miel|0|1|3|2|Nord du Rhône
Roussanne|abricot,tisane,poire,miel|0|2|3|3|Nord du Rhône
Grenache Blanc|fenouil,poire,pêche|0|1|3|3|Mutation claire du Grenache
Clairette|pomme,fenouil,floral|0|1|2|3|Très ancien cépage du Midi
Bourboulenc|agrumes,floral,iodé|0|3|2|3|Midi de la France
Piquepoul|citron,iodé,agrumes,minéral|0|3|1|3|Languedoc
Muscat à petits grains|raisin,rose,litchi,floral,exotique|0|2|2|1|Très ancien cépage méditerranéen
Vermentino (Rolle)|agrumes,poire,amande,fenouil|0|2|2|2|Bassin méditerranéen
Ugni Blanc|citron,pomme|0|3|1|3|Originaire d'Italie (Trebbiano)
Colombard|agrumes,exotique,pêche|0|3|1|2|Charentes
Gros Manseng|exotique,agrumes,abricot,coing|0|3|2|3|Jurançon, Pyrénées
Petit Manseng|exotique,miel,abricot,coing|0|3|3|3|Jurançon, Pyrénées
Mauzac|pomme,poire,coing|0|2|2|3|Sud-Ouest
Muscadelle|floral,raisin,miel|0|1|2|2|Bordelais
Sylvaner|pomme,citron,herbe|0|3|1|2|Europe centrale
Pinot Blanc|pomme,pêche,poire|0|2|2|1|Mutation claire du Pinot
Pinot Gris|sous-bois,miel,poire,abricot|0|1|3|1|Mutation du Pinot
Gewurztraminer|litchi,rose,épices,exotique|0|1|3|1|Famille du Savagnin
Chasselas|pomme,minéral,floral|0|1|1|1|Bassin lémanique`.split("\n").reduce((o,l)=>{const[n,a,t,ac,c,m,or]=l.split("|");o[n]={a:a.split(","),t:+t,ac:+ac,c:+c,m:+m,or};return o},{});
const NT=["aucun","légers","moyens","marqués"],NA=["","faible","moyenne","vive"],NC=["","léger","moyen","ample"];
const NM=["","Précoce : vendanges vers fin août à début septembre","Mi-saison : vendanges vers mi à fin septembre","Tardif : vendanges vers fin septembre à octobre"];
const ZONES={"Peu importe":[],"Sud (Méditerranée, Rhône)":["lan","pro","rho","cor"],"Sud-Ouest et Bordeaux":["sud","bor"],"Loire":["loi"],"Est et Centre-Est":["bou","cha","als","jur","sav","bea"]};
// Familles d'arômes utilisées en dégustation
const FAM=[["Fruits rouges","🍓","fraise,framboise,cerise"],["Fruits noirs","🫐","cassis,mûre,prune"],["Agrumes","🍋","citron,agrumes"],["Fruits blancs et jaunes","🍑","pomme,poire,pêche,abricot,coing"],["Exotique et muscaté","🍍","exotique,litchi,banane,raisin"],["Fruits secs","🌰","noix,noisette,amande,figue"],["Floral","🌸","floral,violette,rose"],["Végétal","🌿","poivron,buis,menthe,herbe,fenouil,garrigue,tisane,olive"],["Épicé","🌶️","poivre,épices,réglisse,curry"],["Miel et lacté","🍯","miel,beurre,cire"],["Minéral","🪨","minéral,iodé"],["Sous-bois et animal","🍄","sous-bois,cuir"],["Empyreumatique","🔥","cacao,café,grillé,fumé,caramel"],["Boisé","🪵","vanille,chêne,toasté"]].map(([n,i,a])=>({n,i,a:a.split(",")}));
const ELEVAGE=["café","grillé","fumé","caramel","vanille","chêne","toasté"];
window.boucheDe=(p,coul)=>[p.t?"Tanins "+NT[p.t]:"",p.ac?"acidité "+NA[p.ac]:"",p.c?"corps "+NC[p.c]:""].filter(Boolean).join(" · ");
const resumePartiel=p=>`${boucheDe(p)?`<h3>EN BOUCHE</h3><p>${boucheDe(p)}</p>`:""}${p.a.length?`<h3>ARÔMES CITÉS</h3><p>${p.a.join(", ")}</p>`:""}<p><small>Profil partiel relevé sur <a href="${p.src}" target="_blank" rel="noopener">Wikipédia</a> (CC BY-SA 4.0). Ce qui manque n'y est pas précisé.</small></p>`;
const familles=a=>FAM.filter(f=>f.a.some(x=>a.includes(x))).map(f=>f.n);
function classer(c){const utiles=c.fam.filter(n=>FAM.find(f=>f.n==n).a.some(x=>!ELEVAGE.includes(x)));
 return G.map((g,i)=>{const p=PROFILS[g.n];if(!p||(c.coul&&!g.vins.includes(c.coul)))return null;
 const mes=familles(p.a),fm=utiles.filter(n=>mes.includes(n)),ar=c.aromes.filter(x=>p.a.includes(x));let s=fm.length*3+ar.length*1.5;const why=[];
 if(fm.length)why.push("familles : "+fm.join(", ").toLowerCase());if(ar.length)why.push("précisément : "+ar.join(", "));
 if(c.tanins&&p.t){const d=Math.abs(p.t-c.tanins);s+=2-d*1.5;if(!d)why.push("tanins "+NT[p.t])}
 if(c.acidite&&p.ac){const d=Math.abs(p.ac-c.acidite);s+=1.5-d;if(!d)why.push("acidité "+NA[p.ac])}
 if(c.corps&&p.c){const d=Math.abs(p.c-c.corps);s+=1.5-d;if(!d)why.push("corps "+NC[p.c])}
 const z=ZONES[c.zone]||[];if(z.length){if(g.reg.some(r=>z.includes(r))){s+=3;why.push("cultivé dans la zone")}else s-=2}
 return{g,i,s,why,n:fm.length}}).filter(x=>x&&x.s>0&&(!utiles.length||x.n)).sort((a,b)=>b.s-a.s).slice(0,6)}
(()=>{
const main=document.querySelector("main"),dlg=document.querySelector("#d");
const st=document.createElement("style");st.textContent="#onglets{display:flex;gap:8px;margin:0 0 12px}#onglets button{flex:1;padding:10px;border-radius:12px;border:1px solid var(--line);background:var(--card)}#onglets button[aria-selected=true]{background:var(--acc);border-color:var(--acc);color:var(--bg)}#degu h3{margin:14px 0 6px;font-size:.8rem;color:var(--acc)}#degu select{width:100%;padding:10px;border-radius:12px;border:1px solid var(--line);background:var(--card);color:var(--ink);font:inherit}#degu .r{display:block;width:100%;text-align:left;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:12px;margin-bottom:8px}#degu small{display:block;color:var(--mute)}details.adv{margin-top:16px;border-top:1px solid var(--line);padding-top:10px}details.adv summary{cursor:pointer;color:var(--acc);font-weight:600}";
document.head.append(st);
// Fiche avancée ajoutée à chaque ouverture
new MutationObserver(()=>{const h=dlg.querySelector("h2"),f=dlg.querySelector(".close");if(!h||!f||dlg.querySelector(".adv"))return;
 const p=PROFILS[h.textContent];
 f.insertAdjacentHTML("beforebegin",`<details class="adv"><summary>Fiche avancée</summary>${p&&p.partiel?resumePartiel(p):p?`<h3>PÉRIODE</h3><p>${NM[p.m]} (repère pour la France)</p><h3>ORIGINE</h3><p>${p.or}</p><h3>EN BOUCHE</h3><p>${p.t?"Tanins "+NT[p.t]+" · ":""}acidité ${NA[p.ac]} · corps ${NC[p.c]}</p><h3>ARÔMES FRÉQUENTS</h3><p>${FAM.map(f=>{const l=f.a.filter(a=>p.a.includes(a));return l.length?f.i+" <b>"+f.n+"</b> : "+l.join(", "):""}).filter(Boolean).join("<br>")}</p>`:`<p>Pas encore de données détaillées pour ce cépage.</p>`}</details>`)}).observe(dlg,{childList:true});
const o=document.createElement("div");o.id="onglets";o.setAttribute("role","tablist");main.querySelector("h1").after(o);
const d=document.createElement("div");d.id="degu";d.style.display="none";main.insertBefore(d,dlg);
const c={coul:"",fam:[],aromes:[],tanins:0,acidite:0,corps:0,zone:"Peu importe"};
const puces=(k,l)=>`<div class="chips">${l.map(([t,v])=>`<button class="chip" data-k="${k}" data-v="${v}" aria-pressed="${k=="aromes"||k=="fam"?c[k].includes(v):c[k]===v}">${t}</button>`).join("")}</div>`;
const ROUGE="cerise,fraise,framboise,cassis,mûre,prune,violette,poivre,épices,réglisse,cacao,cuir,sous-bois,poivron,garrigue".split(","),BLANC="citron,agrumes,pomme,poire,pêche,abricot,exotique,litchi,rose,floral,miel,coing,noisette,amande,beurre,noix,minéral,iodé,fenouil".split(",");
function dessiner(){
 const ar=c.coul=="blanc"?BLANC:c.coul=="rouge"?ROUGE:c.coul=="rosé"?["fraise","framboise","floral","garrigue","poivre","agrumes","pêche"]:[...ROUGE,...BLANC];
 const vide=!c.fam.length&&!c.aromes.length&&!c.tanins&&!c.acidite&&!c.corps&&c.zone=="Peu importe";
 const res=vide?[]:classer(c);
 d.innerHTML=`<h3>COULEUR DU VIN</h3>${puces("coul",[["Je ne sais pas",""],["Rouge","rouge"],["Blanc","blanc"],["Rosé","rosé"]])}<h3>AU NEZ : QUELLES FAMILLES D'ARÔMES ?</h3>${puces("fam",FAM.map(f=>[f.i+" "+f.n,f.n]))}${FAM.filter(f=>c.fam.includes(f.n)).map(f=>{const l=f.a.filter(a=>ar.includes(a)||ELEVAGE.includes(a));return l.length?`<small>${f.n} : préciser (facultatif)</small>${puces("aromes",l.map(a=>[a,a]))}`:""}).join("")}${c.fam.includes("Empyreumatique")||c.fam.includes("Boisé")?`<p><small>Grillé, fumé, café ou vanille viennent surtout de l'élevage en fût : ils renseignent peu sur le cépage.</small></p>`:""}<h3>EN BOUCHE</h3>${c.coul!="blanc"?`<h3>TANINS (la bouche qui accroche)</h3>${puces("tanins",[["Légers",1],["Moyens",2],["Forts",3]])}`:""}<h3>ACIDITÉ (la salive)</h3>${puces("acidite",[["Faible",1],["Moyenne",2],["Vive",3]])}<h3>CORPS</h3>${puces("corps",[["Léger",1],["Moyen",2],["Ample",3]])}<h3>JE PENSE QU'IL VIENT DE</h3><select aria-label="Zone">${Object.keys(ZONES).map(z=>`<option${z==c.zone?" selected":""}>${z}</option>`).join("")}</select><h3>CÉPAGES POSSIBLES</h3><div aria-live="polite">${vide?"<p>Touchez au moins une famille ou une sensation.</p>":res.length?res.map((r,k)=>`<button class="r" data-i="${r.i}"><b>${k+1}. ${r.g.n}</b><small>${r.why.join(" · ")}</small></button>`).join(""):"<p>Aucun cépage ne correspond : retirez un critère.</p>"}</div><p style="margin-top:8px"><small>Des pistes, pas une certitude : beaucoup de vins sont des assemblages.</small></p><button class="chip" data-raz="1">Recommencer</button>`}
d.onchange=e=>{c.zone=e.target.value;dessiner()};
d.onclick=e=>{const b=e.target.closest("button");if(!b)return;
 if(b.dataset.raz){Object.assign(c,{coul:"",fam:[],aromes:[],tanins:0,acidite:0,corps:0,zone:"Peu importe"})}
 else if(b.dataset.i){document.querySelector("#list").onclick({target:{closest:()=>({dataset:{g:b.dataset.i}})}});return}
 else{const k=b.dataset.k;let v=b.dataset.v;if(k=="aromes"||k=="fam"){c[k]=c[k].includes(v)?c[k].filter(x=>x!=v):[...c[k],v];if(k=="fam"&&!c.fam.includes(v)){const f=FAM.find(f=>f.n==v);c.aromes=c.aromes.filter(a=>!f.a.includes(a))}}
  else if(k=="coul"){c.coul=v;c.fam=[];c.aromes=[];c.tanins=0}else{v=+v;c[k]=c[k]===v?0:v}}
 dessiner()};
const caches=new Map();let onglet="atlas";
function aller(t){if(t!=onglet){onglet=t;
  if(t=="degu"){[...main.children].forEach(e=>{if(!["H1","DIALOG","STYLE"].includes(e.tagName)&&e!=o&&e!=d){caches.set(e,e.style.display);e.style.display="none"}});d.style.display="";dessiner()}
  else{caches.forEach((v,e)=>e.style.display=v);caches.clear();d.style.display="none"}}
 o.innerHTML=[["atlas","Atlas"],["degu","Dégustation"]].map(([k,n])=>`<button role="tab" data-t="${k}" aria-selected="${k==onglet}">${n}</button>`).join("")}
o.onclick=e=>{const b=e.target.closest("[data-t]");if(b)aller(b.dataset.t)};aller("atlas");
})();
