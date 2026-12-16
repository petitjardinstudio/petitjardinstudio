(()=>{
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const norm=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
const FAM={F:["Frais","#5aa9c9"],FL:["Croûte fleurie","#c9b27a"],LA:["Croûte lavée","#e0782f"],NC:["Pressée non cuite","#8d9a3b"],PC:["Pressée cuite","#d8a400"],PE:["Persillé","#3f62b5"],CH:["Chèvre affiné","#9b59a6"],FI:["Pâte filée","#2e9e83"],FO:["Fondu ou fermenté","#b03a3a"]};
const LAIT={V:["Vache","#b5651d"],C:["Chèvre","#7b4fa0"],B:["Brebis","#2e8b57"],U:["Bufflonne","#555f6e"],M:["Mélange","#c0392b"]};
const AR={l:"🥛 Lacté",b:"🧈 Beurre",n:"🌰 Noisette",f:"🍎 Fruité",h:"🌿 Herbacé",a:"🐄 Animal",s:"🍄 Sous-bois",p:"🌶️ Piquant",u:"🔥 Fumé",c:"🍯 Caramel",v:"🍋 Acidulé"};
let monde=false,reg=null,fam=null,lait=null,couche='fam',tri='bus',triDegu='pert';
// En tête : baromètre Cniel-CSA 2024 (emmental, raclette, comté, camembert, chèvre). La suite est une estimation.
const BUS=['Emmental français est-central','Emmental de Savoie','Raclette de Savoie','Comté','Camembert de Normandie','Sainte-Maure de Touraine','Crottin de Chavignol','Mozzarella di Bufala','Coulommiers','Brie de Meaux','Reblochon','Roquefort','Cantal','Saint-Nectaire','Morbier','Munster','Feta','Parmigiano Reggiano','Port-Salut','Boursin','Saint-Marcellin','Beaufort',"Fourme d'Ambert",'Pont-l\'Évêque','Ossau-Iraty','Cheddar','Gouda','Gorgonzola','Emmentaler','Gruyère'];
const popu=f=>{const i=BUS.indexOf(f.n);return i<0?BUS.length:i};
const az=(a,b)=>a.n.localeCompare(b.n,'fr');
try{tri=localStorage.getItem('fromages-tri')||tri}catch(e){}
const barreTri=(choix,actif,attr)=>'<span class="note">Trier :</span>'+choix.map(([v,t])=>`<button class="chip" data-${attr}="${v}" aria-pressed="${v==actif}">${t}</button>`).join('');
// Odeur : repère par famille de pâte, ajusté pour quelques fromages connus
const NEZ={F:[1,"lait frais, crème"],FL:[3,"champignon, crème, cave"],LA:[4,"ferment, étable, parfois une pointe d'ammoniaque"],NC:[2,"cave, noisette, croûte sèche"],PC:[2,"fruits secs, beurre chaud"],PE:[3,"sous-bois, moisissure noble"],CH:[2,"chèvre, foin, noisette"],FI:[1,"lait cuit, beurre frais"],FO:[4,"fermenté, piquant"]};
const FORTS={"Époisses":5,"Maroilles":5,"Munster":5,"Livarot":5,"Vieux-Lille":5,"Boulette d'Avesnes":5,"Limburger":5,"Casgiu merzu":5,"Camembert de Normandie":4,"Roquefort":4,"Reblochon":3,"Mont d'Or":3,"Taleggio":3,"Port-Salut":2,"Gaperon":3,"Cancoillotte":2,"Brunost":1,"Boursin":3};
const coul=f=>(couche=='fam'?FAM[f.fam]:LAIT[f.lait])[1];
const P=(f)=>monde?[(f.lon+180)*2,(85-f.lat)*2.3]:[(f.lon+5.3)*40,(51.3-f.lat)*56];
const Pt=([lon,lat])=>P({lon,lat}).map(v=>v.toFixed(1)).join(',');
const base=()=>F.filter(f=>!!f.m==monde);
const plat=s=>norm(s).replace(/œ/g,'oe').replace(/æ/g,'ae').replace(/[^a-z0-9]+/g,' ').trim();
const autres=f=>(typeof AUTRES_NOMS!='undefined'&&AUTRES_NOMS[f.n])||[];
const cherche=f=>[...autres(f),...marques(f)];
const fabr=(f,t)=>t&&!plat(f.n).includes(t)?marques(f).find(a=>plat(a).includes(t)):null;
const rang=(f,t)=>plat(f.n).startsWith(t)?0:cherche(f).some(a=>plat(a)==t)?1:cherche(f).some(a=>plat(a).startsWith(t))?2:3;
const parNom=(f,t)=>t&&!plat(f.n).includes(t)?autres(f).filter(a=>plat(a).includes(t)).sort((a,b)=>a.length-b.length)[0]:null;
function filtres(){const q=plat($('#q').value.trim());return F.filter(f=>(q?plat([f.n,...cherche(f),f.r,f.c].join(' | ')).includes(q):!!f.m==monde&&(!reg||f.r==reg))&&(!fam||f.fam==fam)&&(!lait||f.lait==lait))}
function carte(){
 const L=base().filter(f=>(!fam||f.fam==fam)&&(!lait||f.lait==lait));
 const full=monde?[0,0,720,330]:[0,0,600,560];let vb=full;
 if(reg){const p=base().filter(f=>f.r==reg).map(P),xs=p.map(a=>a[0]),ys=p.map(a=>a[1]);
  const w=Math.max(Math.max(...xs)-Math.min(...xs),(Math.max(...ys)-Math.min(...ys))*1.1,monde?40:90)*1.5;
  vb=[(Math.max(...xs)+Math.min(...xs))/2-w/2,(Math.max(...ys)+Math.min(...ys))/2-w*.45,w,w*.9]}
 const u=vb[2]/360;let h='',fils='';
 const dedans=(x,y,r)=>r.reduce((d,[x1,y1],i)=>{const[x2,y2]=r[(i||r.length)-1];return(y1>y)!=(y2>y)&&x<(x2-x1)*(y-y1)/(y2-y1)+x1?!d:d},false);
 const forme=(pts,cl)=>`<polygon class="${cl}" points="${pts.map(Pt).join(' ')}"/>`;
 if(monde)h+=PAYSGEO.map(([n,r])=>forme(r,F.some(f=>f.m&&dedans(f.lon,f.lat,r))?'land v':'land')).join('');
 else{const t=FRGEO.map(([c,a])=>forme(a,'land')).join('');h+=`<g class="ombre">${t}</g><g class="cote">${t}</g>${t}`+FRRIV.map(r=>`<polyline class="riv" points="${r.map(Pt).join(' ')}"/>`).join('')}
 const vis=reg?L.filter(f=>f.r==reg):L;
 const points=vis.map(f=>{const[x,y]=P(f);return`<circle data-i="${F.indexOf(f)}" cx="${x}" cy="${y}" r="${(reg?6:4.2)*u}" fill="${coul(f)}" stroke="#fff" stroke-width="${1.2*u}"/>`}).join('');
 const groupe=`<g class="pts">${points}</g>`;const boite=[];let lab='';const libre=b=>!boite.some(o=>b[0]<o[2]&&b[2]>o[0]&&b[1]<o[3]&&b[3]>o[1]);
 if(reg)vis.forEach(f=>{const[x,y]=P(f);boite.push([x-6*u,y-6*u,x+6*u,y+6*u])});
 const texte=(x,y,t,attr,size,x0,y0)=>{const w=t.length*size*.56,hh=size*1.25;
  for(const[dx,d]of[0,-.7,.7,-1.2,1.2].flatMap(k=>[0,1,-1,2,-2,3,-3,4,-4,5,-5,6,-6].map(d=>[k,d]))){const cy=Math.min(Math.max(y+d*hh,vb[1]+hh),vb[1]+vb[3]-hh),cx=Math.min(Math.max(x+dx*w,vb[0]+w/2),vb[0]+vb[2]-w/2),b=[cx-w/2,cy-hh/2,cx+w/2,cy+hh/2];
   if(libre(b)){boite.push(b);if(x0!==undefined&&Math.hypot(cx-x0,cy-y0)>18*u)fils+=`<line x1="${x0}" y1="${y0}" x2="${cx}" y2="${cy}" stroke="var(--mute)" stroke-width="${u}"/>`;return`<g ${attr} style="cursor:pointer"><rect x="${b[0]}" y="${b[1]}" width="${w}" height="${hh}" rx="${hh/2}" fill="var(--card)" opacity=".92"/><text x="${cx}" y="${cy+size*.35}" text-anchor="middle" font-size="${size}" font-weight="700" fill="var(--ink)">${esc(t)}</text></g>`}}
  return''};
 if(reg)lab=vis.map(f=>{const[x,y]=P(f);return texte(x,y-14*u,f.n,`data-i="${F.indexOf(f)}"`,10.5*u,x,y)}).join('');
 else{const g={};L.forEach(f=>(g[f.r]=g[f.r]||[]).push(P(f)));
  lab=Object.entries(g).filter(e=>!monde||e[1].length>1).sort((a,b)=>b[1].length-a[1].length).map(([r,p])=>texte(p.reduce((s,a)=>s+a[0],0)/p.length,p.reduce((s,a)=>s+a[1],0)/p.length,r.replace(' et Pays de la Loire',' – Loire').replace(' et Champagne','')+' '+p.length,`data-r="${esc(r)}"`,(monde?9.5:12)*u)).join('')}
 const m=$('#map');m.setAttribute('viewBox',vb.join(' '));m.dataset.fixe=reg||monde?'1':'';m.toggleAttribute('data-detail',!!(reg||monde));m.innerHTML=h+fils+groupe+lab;
 $('#retour').hidden=!reg;$('#retour').textContent=reg?'← '+(monde?'Tout le monde':'Toute la France'):'';
 $('#legend').innerHTML=Object.entries(couche=='fam'?FAM:LAIT).map(([k,[n,c]])=>`<span><i style="background:${c}"></i>${n}</span>`).join('')+'<span>Touchez une région ou zoomez pour voir les fromages.</span>';
}
const chips=(obj,sel,attr)=>Object.entries(obj).map(([k,v])=>`<button class="chip" data-${attr}="${k}" aria-pressed="${sel==k}">${Array.isArray(v)?v[0]:v}</button>`).join('');
const vign=f=>f.ph?`<img loading="lazy" src="${f.ph.f}" alt="${esc(f.n)}">`:'<div class="noimg">🧀</div>';
function liste(){const t=plat($('#q').value.trim()),ordre=tri=='az'?az:(a,b)=>popu(a)-popu(b)||az(a,b),L=filtres().sort((a,b)=>(t?rang(a,t)-rang(b,t):0)||ordre(a,b));
 $('#tri').innerHTML=barreTri([['bus','Les plus mangés'],['az','A → Z']],tri,'tri');
 $('#count').textContent=L.length+' fromage'+(L.length>1?'s':'')+(reg?' · '+reg:'');
 $('#list').innerHTML=L.map(f=>`<button class="g" data-i="${F.indexOf(f)}">${vign(f)}<b>${esc(f.n)}</b><small>${parNom(f,t)?'aussi appelé '+esc(parNom(f,t)):fabr(f,t)?'fabricant : '+esc(fabr(f,t)):esc(f.r)+(f.lab?' · '+f.lab:'')}</small></button>`).join('')}
function rendre(){$('#couche').innerHTML='<span class="note">Couleurs :</span>'+chips({fam:"Par famille",lait:"Par lait"},couche,'couche');
 $('#ffam').innerHTML=chips(FAM,fam,'fam');$('#flait').innerHTML=chips(LAIT,lait,'lait');carte();liste();explorer()}
// Monde : continent, puis pays, et ses fromages juste sous la carte
const PAYSM={};F.filter(f=>f.m).forEach(f=>(PAYSM[f.r]=PAYSM[f.r]||{cont:f.c,n:0}).n++);
const ORDRE=Object.keys(PAYSM).sort((a,b)=>PAYSM[b].n-PAYSM[a].n||a.localeCompare(b,'fr'));
const CONTS=[...new Set(ORDRE.map(p=>PAYSM[p].cont))];
function explorer(){
 for(let e=$('#t-liste');e;e=e.nextElementSibling)e.style.display=monde?'none':'';
 const nav=$('#mnav'),res=$('#mliste');nav.hidden=res.hidden=!monde;if(!monde)return;
 $('#retour').hidden=true;
 const cont=PAYSM[reg].cont,opt=(v,on)=>`<option value="${esc(v)}"${on?' selected':''}>${esc(v)}</option>`;
 nav.innerHTML=`<div id="choix"><label>Continent<select data-sel="cont">${CONTS.map(c=>opt(c,c==cont)).join('')}</select></label><label>Pays<select data-sel="pays">${ORDRE.filter(p=>PAYSM[p].cont==cont).map(p=>opt(p,p==reg)).join('')}</select></label></div>`;
 const L=F.filter(f=>f.m&&f.r==reg).sort(az);
 res.innerHTML=`<div class="nompays">${esc(reg)} <small>${L.length} fromage${L.length>1?'s':''}</small></div>`+L.map(f=>`<button class="mr" data-i="${F.indexOf(f)}">${f.ph?`<img loading="lazy" src="${f.ph.f}" alt="">`:'<span class="sans">🧀</span>'}<span><b>${esc(f.n)}</b><small>${esc(f.g)}</small></span></button>`).join('')}
function fiche(i){const f=F[i],p=f.ph,d=$('#d'),nf=FORTS[f.n]||NEZ[f.fam][0];
 const proches=F.filter(x=>x!==f&&x.fam==f.fam).map(x=>[x,x.ar.filter(a=>f.ar.includes(a)).length*2-Math.abs(x.force-f.force)+(x.lait==f.lait)]).sort((a,b)=>b[1]-a[1]).slice(0,4);
 d.innerHTML=`<h2>${esc(f.n)}</h2><p class="cred">${esc(f.r)} · ${esc(f.c)}</p>${autres(f).length?`<p class="cred"><b>Aussi appelé :</b> ${autres(f).slice(0,8).map(esc).join(', ')}</p>`:''}<div style="margin:10px 0"><span class="tag">Lait : ${LAIT[f.lait][0].toLowerCase()}</span><span class="tag">${FAM[f.fam][0]}</span>${f.lab?`<span class="tag">${f.lab}</span>`:''}</div>
 ${p?`<img src="${p.f}" alt="${esc(f.n)}"><p class="cred">${esc(p.a)} · ${p.lu?`<a href="${p.lu}" target="_blank" rel="noopener">${esc(p.l)}</a>`:esc(p.l)} · image réduite · <a href="${p.p}" target="_blank" rel="noopener">source</a></p>`:'<p class="cred">Photo manquante.</p>'}
 ${PRODUCTEURS[f.n]?`<h3>🏭 Fabricants et affineurs</h3><div>${PRODUCTEURS[f.n].map(p=>`<span class="tag">${esc(p[0])}</span>`).join('')}</div><p class="cred">Liste indicative, peut-être incomplète.</p>`:''}
 <h3>👃 Odeur (au nez)</h3><p>${'●'.repeat(nf)}${'○'.repeat(5-nf)} ${['discrète','légère','nette','forte','très forte'][nf-1]}</p><p>${NEZ[f.fam][1]}</p><div>${f.ar.filter(a=>a!='p').map(a=>`<span class="tag">${AR[a]}</span>`).join('')}</div>
 <h3>👄 Goût (en bouche)</h3><p>${esc(f.g)}</p><h3>Force en bouche</h3><p>${'●'.repeat(f.force)}${'○'.repeat(5-f.force)} ${['très doux','doux','moyen','corsé','très fort'][f.force-1]}</p>
 ${f.acc?`<h3>Accord</h3><p>${esc(f.acc)}</p><h3>Meilleure saison</h3><p>${esc(f.sai)}</p>`:''}
 ${f.desc&&f.desc.length?`<h3>Description détaillée</h3>${f.desc.map(([t,x])=>`<p><b>${esc(t)}</b><br>${esc(x)}</p><br>`).join('')}<p class="cred">Extraits abrégés de <a href="${esc(f.w)}" target="_blank" rel="noopener">Wikipédia</a>, CC BY-SA 4.0.</p>`:''}
 <h3>Fromages similaires</h3><div class="row">${proches.map(([x])=>`<button class="chip" data-i="${F.indexOf(x)}">${esc(x.n)}</button>`).join('')}</div><button class="close">Fermer</button>`;
 if(!d.open)d.showModal();d.scrollTop=0}
const S={lait:null,fam:null,force:null,ar:new Set(),zone:''};
function degu(){const zones=[...new Set(F.map(f=>f.r))].sort();
 const o=(obj,k)=>`<div class="row">${Object.entries(obj).map(([v,n])=>`<button class="chip" data-k="${k}" data-v="${v}" aria-pressed="${k=='ar'?S.ar.has(v):S[k]==v}">${Array.isArray(n)?n[0]:n}</button>`).join('')}</div>`;
 let res='<p class="note">Choisissez au moins un critère.</p>';
 if(S.lait||S.fam||S.force||S.ar.size||S.zone){
  const R=F.map(f=>{let s=0,why=[];const com=f.ar.filter(a=>S.ar.has(a));s+=com.length*3;if(com.length)why.push(com.map(a=>AR[a].split(' ').slice(1).join(' ').toLowerCase()).join(', '));
   if(S.lait){if(f.lait==S.lait){s+=4;why.push('lait de '+LAIT[S.lait][0].toLowerCase())}else s-=6}
   if(S.fam){if(f.fam==S.fam){s+=4;why.push(FAM[S.fam][0].toLowerCase())}else s-=3}
   if(S.force){const d=Math.abs(f.force-{d:1.5,m:3,f:4.5}[S.force]);s+=d<=.5?2:-d}
   if(S.zone&&f.r==S.zone){s+=4;why.push(S.zone)}
   return[f,s,why]}).filter(r=>r[1]>0).sort((a,b)=>b[1]-a[1]||!!a[0].m-!!b[0].m).slice(0,6);
  if(triDegu!='pert')R.sort(triDegu=='az'?(a,b)=>az(a[0],b[0]):(a,b)=>popu(a[0])-popu(b[0]));
  res=R.length?'<div class="row">'+barreTri([['pert','Pertinence'],['bus','Les plus mangés'],['az','A → Z']],triDegu,'trid')+'</div>'+R.map(([f,s,w],n)=>`<button class="res" data-i="${F.indexOf(f)}"><b>${n+1}. ${esc(f.n)}</b><br><span class="note">${esc(f.r)} · ${esc(w.join(' · '))}</span></button>`).join('')+'<p class="note">Des pistes, pas une certitude.</p>':'<p class="note">Aucun fromage ne correspond. Retirez un critère.</p>'}
 $('#degu').innerHTML=`<h3>Le lait</h3>${o(LAIT,'lait')}<h3>La pâte et la croûte</h3>${o(FAM,'fam')}<h3>La force</h3>${o({d:"Doux",m:"Moyen",f:"Fort"},'force')}<h3>Au nez et en bouche</h3>${o(AR,'ar')}<h3>Je pense qu'il vient de</h3><select id="zone"><option value="">Peu importe</option>${zones.map(z=>`<option ${S.zone==z?'selected':''}>${esc(z)}</option>`).join('')}</select><h3>Fromages possibles</h3><div aria-live="polite">${res}</div><div class="row"><button class="chip" data-k="raz">Recommencer</button></div>`;
 $('#zone').onchange=e=>{S.zone=e.target.value;degu()}}
document.addEventListener('click',e=>{const t=e.target.closest('[data-i],[data-r],[data-t],[data-tri],[data-trid],[data-couche],[data-fam],[data-lait],[data-k],[data-cont],.close,#monde,#retour');if(!t)return;const D=t.dataset;
 if(t.classList.contains('close'))return $('#d').close();
 if(D.k){if(D.k=='raz'){S.lait=S.fam=S.force=null;S.zone='';S.ar.clear()}else if(D.k=='ar')S.ar.has(D.v)?S.ar.delete(D.v):S.ar.add(D.v);else S[D.k]=S[D.k]==D.v?null:D.v;return degu()}
 if(D.i!==undefined)return fiche(+D.i);
 if(D.tri){tri=D.tri;try{localStorage.setItem('fromages-tri',tri)}catch(x){}return liste()}
 if(D.trid){triDegu=D.trid;return degu()}
 if(D.t){document.querySelectorAll('#tabs button').forEach(b=>b.setAttribute('aria-pressed',b==t));$('#atlas').hidden=D.t!='atlas';$('#degu').hidden=D.t!='degu';if(D.t=='degu')degu();return}
 if(t.id=='monde'){monde=!monde;reg=null;$('#q').value='';t.setAttribute('aria-pressed',monde);t.textContent=monde?'🇫🇷 Revenir à la France':'🌍 Explorer le monde';if(monde){reg=ORDRE[0];fam=lait=null}rendre();if(monde)$('#t-carte').scrollIntoView();return}
 else if(D.cont)reg=ORDRE.find(p=>PAYSM[p].cont==D.cont);
 else if(t.id=='retour')reg=null;else if(D.r)reg=D.r;else if(D.couche)couche=D.couche;else if(D.fam)fam=fam==D.fam?null:D.fam;else if(D.lait)lait=lait==D.lait?null:D.lait;
 rendre()});
document.head.insertAdjacentHTML('beforeend',`<style>#choix{display:flex;gap:10px;margin:10px 0}#choix label{flex:1;min-width:0;font:700 .75rem system-ui,sans-serif;text-transform:uppercase;opacity:.95}#choix select{display:block;width:100%;min-height:46px;margin-top:4px;padding:0 10px;border-radius:12px;border:1px solid currentColor;background:transparent;color:inherit;font:600 1rem system-ui,sans-serif}#choix option{background:Canvas;color:CanvasText}</style>`);
$('#mnav').onchange=e=>{const k=e.target.dataset.sel;if(!k)return;reg=k=='cont'?ORDRE.find(p=>PAYSM[p].cont==e.target.value):e.target.value;rendre()};
$('#q').oninput=liste;
$('#sub').textContent=F.filter(f=>!f.m).length+' fromages de France, '+F.filter(f=>f.m).length+' du monde';
// état des filtres, lu par filtre.js
window.FILTRE={etat:()=>({reg,monde,fam,lait}),retire:k=>{if(k=='reg'||k=='tout')reg=null;if(k=='fam'||k=='tout')fam=null;if(k=='lait'||k=='tout')lait=null;rendre()}};
rendre();
})();
