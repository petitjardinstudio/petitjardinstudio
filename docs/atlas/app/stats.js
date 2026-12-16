// Onglet « Statistiques » : ce que disent vos fiches. Une seule teinte, valeurs écrites, rien n'est envoyé.
(()=>{
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
let periode="tout";
const st=document.createElement("style");
st.textContent=`#fd .tuiles{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0}#fd .tuile{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:10px 12px}#fd .tuile b{display:block;font:700 1.7rem system-ui,sans-serif}#fd .barre{display:grid;grid-template-columns:minmax(0,38%) 1fr 6.5em;gap:8px;align-items:center;margin:7px 0;font-size:.9rem}#fd .barre span:last-child{text-align:right;white-space:nowrap}#fd .barre i{display:block;height:12px;border-radius:0 4px 4px 0;background:var(--acc)}#fd .mois{display:flex;gap:2px;align-items:flex-end;height:120px;border-bottom:1px solid var(--line);margin-top:8px}#fd .mois button{flex:1;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:2px;border:0;background:none;padding:0;font-size:.7rem}#fd .mois i{display:block;width:70%;max-width:24px;border-radius:4px 4px 0 0;background:var(--acc)}#fd .axe{display:flex;gap:2px;font-size:.65rem;color:var(--mute)}#fd .axe span{flex:1;text-align:center}`;
document.head.append(st);
const moy=a=>a.length?a.reduce((s,n)=>s+n,0)/a.length:null,fr=n=>n==null?"—":(Math.round(n*10)/10).toLocaleString("fr-FR");
const barres=(l,unite)=>{const max=Math.max(...l.map(x=>x[1]),1);return l.map(([n,v,d])=>`<div class="barre"><span>${esc(n)}</span><span><i style="width:${Math.max(2,v/max*100)}%"></i></span><span>${d??fr(v)+(unite||"")}</span></div>`).join("")};
const carte=(t,h,aide)=>`<div class="carte"><p><b>${t}</b></p>${h}${aide?`<p><small>${aide}</small></p>`:""}</div>`;
window.statsVins=(toutes,nomsDe)=>{
 const jour=new Date(),depuis=m=>{const d=new Date(jour.getFullYear(),jour.getMonth()-m,jour.getDate()+1);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
 const L=periode=="tout"?toutes:toutes.filter(x=>x.date>=depuis(+periode));
 const filtres=`<div class="ch" style="margin:10px 0">${[["3","3 mois"],["12","12 mois"],["tout","Tout"]].map(([v,t])=>`<button type="button" data-periode="${v}" aria-pressed="${periode==v}">${t}</button>`).join("")}</div>`;
 if(!L.length)return filtres+`<p><small>${toutes.length?"Aucune dégustation sur cette période.":"Terminez une fiche ou importez vos vins pour voir vos statistiques."}</small></p>`;
 const notes=L.filter(x=>x.note!=null).map(x=>x.note),cep={};
 L.forEach(x=>nomsDe(x).forEach(n=>{const c=cep[n]=cep[n]||{n:0,notes:[]};c.n++;if(x.note!=null)c.notes.push(x.note)}));
 const C=Object.entries(cep).map(([n,c])=>({nom:n,n:c.n,m:moy(c.notes),k:c.notes.length})),bus=[...C].sort((a,b)=>b.n-a.n||a.nom.localeCompare(b.nom,"fr")),aimes=C.filter(x=>x.k>=2).sort((a,b)=>b.m-a.m);
 const premiers={};[...toutes].sort((a,b)=>String(a.date).localeCompare(b.date)).forEach(x=>nomsDe(x).forEach(n=>premiers[n]=premiers[n]||x.date));
 const neufs=periode=="tout"?[]:C.filter(x=>premiers[x.nom]>=depuis(+periode));
 const avis=[];
 if(aimes.length&&bus.length){const b=bus[0],a=aimes[0];if(a.nom!=b.nom&&a.m-(b.m??a.m)>=1)avis.push(`Vous dégustez surtout du <b>${esc(b.nom)}</b> (${fr(b.m)}/20), mais vous notez mieux le <b>${esc(a.nom)}</b> (${fr(a.m)}/20).`);else avis.push(`Votre valeur sûre : <b>${esc(a.nom)}</b>, ${fr(a.m)}/20 en moyenne sur ${a.k} vins.`)}
 if(C.length&&bus[0].n/L.length>=.5&&L.length>=4)avis.push(`Plus d'un vin sur deux contient du ${esc(bus[0].nom)} : essayez un cépage voisin.`);
 if(neufs.length)avis.push(`${neufs.length} nouveau${neufs.length>1?"x":""} cépage${neufs.length>1?"s":""} découvert${neufs.length>1?"s":""} sur la période.`);
 const coul=["Rouge","Blanc","Rosé","Orange"].map(c=>[c,L.filter(x=>x.couleur==c).length]).filter(x=>x[1]),sans=L.length-coul.reduce((s,x)=>s+x[1],0);if(sans)coul.push(["Non précisée",sans]);
 // 12 derniers mois
 const M=[...Array(12)].map((_,i)=>{const d=new Date(jour.getFullYear(),jour.getMonth()-11+i,1),k=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0");return{k,court:d.toLocaleDateString("fr-FR",{month:"narrow"}),long:d.toLocaleDateString("fr-FR",{month:"long",year:"numeric"}),n:toutes.filter(x=>String(x.date).startsWith(k)).length}}),mm=Math.max(...M.map(x=>x.n),1);
 const regions={};L.forEach(x=>{const r=String(x.rRegion||"").trim();if(r)regions[r]=(regions[r]||0)+1});
 const prix=L.filter(x=>+x.rPrix>0&&x.note!=null),tranches=[["Moins de 10 €",0,10],["10 à 20 €",10,20],["20 € et plus",20,1e9]].map(([t,a,b])=>{const l=prix.filter(x=>+x.rPrix>=a&&+x.rPrix<b);return[t,moy(l.map(x=>x.note)),l.length]}).filter(x=>x[2]);
 return filtres+`<div class="tuiles">${[[L.length,"vins dégustés"],[fr(moy(notes))+(notes.length?" /20":""),"note moyenne"],[C.length,"cépages différents"],[notes.filter(n=>n>=15).length,"coups de cœur (15 et +)"]].map(([v,t])=>`<div class="tuile"><b>${v}</b><small>${t}</small></div>`).join("")}</div>
 ${avis.length?carte("À retenir",avis.map(a=>`<p>${a}</p>`).join("")):""}
 ${bus.length?carte("Cépages les plus dégustés",barres(bus.slice(0,6).map(x=>[x.nom,x.n,x.n+(x.m!=null?` · ${fr(x.m)}/20`:"")])),"Nombre de vins, puis votre note moyenne. Un assemblage compte pour chacun de ses cépages."):""}
 ${carte("Couleurs",barres(coul))}
 ${carte("Au fil des mois",`<div class="mois">${M.map(x=>`<button type="button" data-mois="${x.long} : ${x.n} vin${x.n>1?"s":""}" aria-label="${x.long} : ${x.n}">${x.n?x.n:""}<i style="height:${x.n/mm*80}%"></i></button>`).join("")}</div><div class="axe">${M.map(x=>`<span>${x.court}</span>`).join("")}</div><p><small id="mois-info">12 derniers mois. Touchez un mois pour le détail.</small></p>`)}
 ${Object.keys(regions).length?carte("Régions et appellations",barres(Object.entries(regions).sort((a,b)=>b[1]-a[1]).slice(0,5))):""}
 ${prix.length>=3?carte("Prix et plaisir",barres(tranches.map(([t,m,n])=>[t,m,`${fr(m)}/20 (${n})`])),"Votre note moyenne par tranche de prix, avec le nombre de vins."):""}
 <p><small>Calculé sur ce téléphone à partir de vos fiches. L'abus d'alcool est dangereux pour la santé.</small></p>`};
document.addEventListener("click",e=>{const m=e.target.closest("[data-mois]");if(m)document.querySelector("#mois-info").textContent=m.dataset.mois;
 const p=e.target.closest("[data-periode]");if(p){periode=p.dataset.periode;ATLAS.redessiner()}},true);
})();
