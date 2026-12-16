// Onglet « Ma fiche » : je déguste, je prédis, je découvre l'étiquette. Les fiches restent sur ce téléphone.
(()=>{
const bas=document.querySelector("#bas");if(!bas||typeof classer!="function")return;
const CLE="atlas-fiches",BR="atlas-fiche-brouillon";
const lire=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}};
let memoireOk=true;const ecrire=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){memoireOk=false}};
let fiches=lire(CLE,[]),f=lire(BR,null),vue="liste",voir=null;
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const plat=s=>String(s||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/œ/g,"oe").replace(/æ/g,"ae").replace(/[^a-z0-9]+/g," ").trim();
const cepage=t=>{const k=plat(t);return k&&G.find(g=>plat(g.n)==k||[...(g.syn?g.syn.split(","):[]),...((typeof AUTRES_NOMS!="undefined"&&AUTRES_NOMS[g.n])||[])].some(a=>plat(a)==k))};
const TEINTES={Blanc:{"Jaune très pâle":"#f7f6d5","Jaune pâle":"#f4eeb0","Jaune citron":"#f1e376","Jaune paille":"#ead97a","Doré":"#e0b83e","Or soutenu":"#cf9a22","Ambré":"#b9731f"},
Rosé:{"Gris":"#f1ddd0","Pelure d'oignon":"#e0a887","Chair":"#f4c3b0","Pêche":"#f6b394","Saumon":"#f29580","Framboise":"#dd5d74","Groseille":"#cf3f55"},
Rouge:{"Violacé":"#5a1650","Pourpre":"#6e123c","Rubis":"#9b111e","Cerise":"#b3202e","Grenat":"#73182c","Tuilé":"#9c4a2a","Brun":"#6b3a22"},
Orange:{"Or cuivré":"#d59a3a","Abricot":"#e59245","Orange ambré":"#c46f24","Cuivré":"#a95a2a"}};
const REFLETS={Blanc:["Verts","Argentés","Dorés","Ambrés"],Rosé:["Violacés","Saumonés","Orangés"],Rouge:["Violets","Rubis","Orangés","Tuilés"],Orange:["Dorés","Cuivrés","Rosés"]};
const PASTILLE=Object.assign({},...Object.values(TEINTES));
let guess=lire("atlas-fiche-guess",false);
const st=document.createElement("style");
st.textContent=`#bas{grid-template-columns:repeat(6,1fr)!important}#bas button{font-size:.68rem!important}body.fd{overflow:hidden}body.fd #pastille,body.fd #haut{display:none!important}
#fd{position:fixed;inset:0;z-index:18;overflow-y:auto;background:var(--bg);padding:16px 16px calc(100px + env(safe-area-inset-bottom))}#fd[hidden]{display:none}#fd>div{max-width:520px;margin:auto}
#fd h2{font:700 1.5rem Georgia,serif;margin:4px 0 8px}#fd h3{font:700 1.15rem Georgia,serif;margin:22px 0 6px;border-top:3px solid var(--line);padding-top:12px}
#fd button{font:inherit;color:inherit;cursor:pointer}#fd .l{display:block;font-size:.75rem;font-weight:700;text-transform:uppercase;color:var(--mute);margin:12px 0 4px}
#fd .ch{display:flex;flex-wrap:wrap;gap:6px}#fd .ch button{padding:9px 13px;border-radius:99px;border:1px solid var(--line);background:var(--card)}#fd .ch button[aria-pressed=true],#fd .gros{background:var(--acc);border-color:var(--acc);color:var(--bg)}
#fd input,#fd textarea{width:100%;font:inherit;font-size:16px;color:inherit;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:11px}#fd input[type=range]{padding:0;border:0;accent-color:var(--acc)}
#fd .gros{display:block;width:100%;padding:14px;border-radius:99px;border:0;font-weight:700;margin:14px 0 0}#fd .lien{border:0;background:none;color:var(--acc);text-decoration:underline;padding:10px 0;margin-right:14px}
#fd .item{display:block;width:100%;text-align:left;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:12px;margin-bottom:8px}#fd small{color:var(--mute)}#fd .item[hidden]{display:none}
#fd .carte{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:12px 16px;margin-bottom:10px}#fd .carte p{margin:6px 0}#fd .ch button i{display:inline-block;width:16px;height:16px;border-radius:50%;margin-right:6px;vertical-align:-3px;border:1px solid #0003}
#fd-guess{position:sticky;top:-16px;z-index:2;background:var(--bg);margin:8px -16px 0;padding:6px 16px;border-bottom:1px solid var(--line)}#fd-guess nav{display:flex;gap:4px}#fd-guess nav button{flex:1;padding:9px 2px;border-radius:10px;border:1px solid var(--line);background:var(--card);font-size:.85rem}#fd-guess>button{width:100%;border:0;background:none;color:var(--acc);font-weight:700;padding:8px 0 2px}#fd h3{scroll-margin-top:96px}#fd .ph{display:block;width:100%;max-height:240px;object-fit:cover;border-radius:14px;margin:10px 0}#fd .vg{float:right;width:56px;height:56px;object-fit:cover;border-radius:10px;margin-left:8px}#fd .pj{display:block;text-align:center;padding:12px;margin-top:12px;border:1px dashed var(--line);border-radius:14px;background:var(--card);cursor:pointer}#fd .nt{display:flex;gap:10px;align-items:center}#fd .nt input{flex:1}#fd .nt button{width:44px;height:44px;flex:none;border-radius:50%;border:1px solid var(--line);background:var(--card);font-size:1.3rem}#fd-guess div{display:flex;flex-wrap:wrap;gap:4px 14px;padding-bottom:8px}#fd-guess small{flex-basis:100%}`;
document.head.append(st);
const bouton=document.createElement("button");bouton.dataset.q="f";bouton.innerHTML="<span>📒</span>Carnet";bas.insertBefore(bouton,bas.querySelector("[data-q]")||bas.lastElementChild);
const z=document.createElement("section");z.id="fd";z.hidden=true;document.body.append(z);
const jour=d=>{const t=new Date(d+"T12:00");return isNaN(t)?esc(d):t.toLocaleDateString("fr-FR",{day:"numeric",month:"short",year:"numeric"})};
const vide=x=>Object.entries(x).every(([k,v])=>k=="id"||k=="date"||v==null||v===""||Array.isArray(v)&&!v.length);
let message="";
const sur=(b,t)=>{if(b.dataset.sur)return true;const avant=b.textContent;b.dataset.sur=1;b.textContent=t;setTimeout(()=>{delete b.dataset.sur;b.textContent=avant},4000);return false};
const neuve=()=>({id:Date.now(),date:new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10),aromes:[],fam:[]});
const chips=(k,opts,multi)=>`<div class="ch">${opts.map(o=>{const on=multi?(f[k]||[]).includes(o):f[k]==o;return`<button type="button" data-k="${k}" data-v="${esc(o)}"${multi?' data-m="1"':""} aria-pressed="${on}">${k=="robe"&&PASTILLE[o]?`<i style="background:${PASTILLE[o]}"></i>`:""}${esc(o)}</button>`}).join("")}</div>`;
const champ=(k,l,type="text",extra="")=>`<label class="l" for="fd-${k}">${l}</label><input id="fd-${k}" data-c="${k}" type="${type}" value="${esc((vue=="reponse"?voir:f)[k])}" ${extra}>`;
const zone=(k,l,ph)=>`<label class="l" for="fd-${k}">${l}</label><textarea id="fd-${k}" data-c="${k}" rows="3" placeholder="${ph}">${esc(f[k])}</textarea>`;
const L=(t,h)=>`<span class="l">${t}</span>${h}`;
const domaine=()=>champ("rNom","Domaine, cuvée (si vous le savez)","text",'list="fd-dom"')+`<datalist id="fd-dom">${[...new Set(fiches.map(x=>x.rNom).filter(Boolean))].map(n=>`<option value="${esc(n)}">`).join("")}</datalist>`;
const listesCtx=()=>["occasion","achat"].map(k=>`<datalist id="fd-${k=="occasion"?"occ":"ach"}">${[...new Set(fiches.map(x=>x[k]).filter(Boolean))].slice(0,30).map(n=>`<option value="${esc(n)}">`).join("")}</datalist>`).join("");
function formulaire(){
 const c=f.couleur;
 const aro=FAM.filter(x=>(f.fam||[]).includes(x.n)).flatMap(x=>x.a);
 if(express)return`<button class="lien" data-a="liste">‹ Mes dégustations</button><h2>Je suis en train de déguster</h2>${modes()}
 ${champ("rCepage","Cépage (si vous le connaissez)","text",'list="fd-cep"')}<datalist id="fd-cep">${G.map(g=>`<option value="${esc(g.n)}">`).join("")}</datalist>${domaine()}${champ("rMillesime","Millésime (l'année sur l'étiquette)","number",'inputmode="numeric"')}${photo(f)}${note(f)}${zone("com","Commentaire","En deux mots…")}
 <button class="gros" data-a="finir">Terminer et voir la réponse</button>`;
 return`<button class="lien" data-a="liste">‹ Mes dégustations</button><h2>Je suis en train de déguster</h2><small>Tout est facultatif. La fiche se garde au fur et à mesure.</small>${f.rCepage?`<p class="carte">Vin connu : <b>${esc(f.rCepage)}</b></p>`:""}
 ${modes()}<div id="fd-guess">${blocGuess()}</div>
 ${champ("date","Date","date")}${champ("lieu","Où, avec qui")}${champ("occasion","Occasion (anniversaire, repas…)","text",'list="fd-occ" autocomplete="off"')}${champ("achat","Acheté où","text",'list="fd-ach" autocomplete="off"')}${champ("offert","Offert par","text",'autocomplete="off"')}${listesCtx()}${domaine()}${champ("rMillesime","Millésime (l'année sur l'étiquette)","number",'inputmode="numeric"')}${photo(f)}
 <h3 id="s-vue">👁 La vue (la robe)</h3>${L("Famille de couleur",chips("couleur",["Blanc","Rosé","Rouge","Orange"]))}${c?L("Teinte",chips("robe",Object.keys(TEINTES[c]||{})))+L("Reflets",chips("reflets",REFLETS[c]||[]))+L("Intensité",chips("intRobe",["Très pâle","Pâle","Moyenne","Soutenue","Profonde"])):""}
 ${L("Limpidité",chips("limpidite",["Limpide","Voilée","Trouble"]))}${L("Brillance",chips("brillance",["Terne","Peu brillante","Brillante","Éclatante"]))}${L("Dépôt",chips("depot",["Aucun","Léger","Marqué"]))}${L("Larmes sur le verre",chips("larmes",["Fines et rapides","Moyennes","Épaisses et lentes"]))}
 ${L("Bulles",chips("bulles",["Aucune","Perlant","Effervescent"]))}${f.bulles&&f.bulles!="Aucune"?L("Taille des bulles",chips("tailleBulles",["Fines","Moyennes","Grosses"]))+L("Cordon",chips("cordon",["Discret","Persistant"])):""}
 <h3 id="s-nez">👃 L'odeur</h3>${L("Intensité",chips("intNez",["Discrète","Moyenne","Puissante"]))}${L("Familles d'arômes",chips("fam",FAM.map(x=>x.n),true))}<details style="margin:8px 0"><summary style="min-height:44px;line-height:44px;cursor:pointer">❓ Aide : à quoi ça ressemble ?</summary><p><small>${FAM.map(x=>`<b>${x.n}</b> : ${x.a.join(", ")}`).join("<br>")}</small></p></details>${aro.length?L("Plus précisément",chips("aromes",aro,true)):""}${(f.fam||[]).some(n=>n=="Boisé"||n=="Empyreumatique")?"<p><small>Vanille, grillé, café : souvent des marques de l'élevage en fût.</small></p>":""}${zone("nez","Mes mots","Ce que je sens…")}
 <h3 id="s-bouche">👄 Le goût</h3>${L("Sucre",chips("sucre",["Sec","Demi-sec","Doux"]))}${L("Acidité",chips("acidite",["Faible","Moyenne","Vive"]))}${c=="Blanc"?"":L("Tanins",chips("tanins",["Légers","Moyens","Marqués"]))}${L("Corps",chips("corps",["Léger","Moyen","Ample"]))}${L("Longueur",chips("longueur",["Courte","Moyenne","Longue"]))}${zone("bouche","Mes mots","Ce que je goûte…")}
 <h3 id="s-note">💬 Commentaires et note</h3>${zone("com","Commentaires","Ce que j'en pense, avec quoi je le boirais…")}
 ${note(f)}
 <h3>🔮 Mes prévisions</h3>${champ("pCepage","Cépage","text",'list="fd-cep"')}${champ("pRegion","Région ou appellation")}${champ("pMillesime","Millésime","number",'inputmode="numeric"')}${champ("pPrix","Prix de la bouteille (€)","number",'inputmode="decimal"')}
 <datalist id="fd-cep">${G.map(g=>`<option value="${esc(g.n)}">`).join("")}</datalist>
 <button class="gros" data-a="finir">Terminer et voir la réponse</button>`}
function blocGuess(){const p=guess?pistes(f):[];
 return`<nav aria-label="Sections"><button type="button" data-saut="vue">Vue</button><button type="button" data-saut="nez">Nez</button><button type="button" data-saut="bouche">Bouche</button><button type="button" data-saut="note">Note</button></nav><button type="button" data-a="guess" aria-expanded="${guess}">${guess?"Masquer":"🔮 Voir"} ce que l'appli devine</button>${guess?`<div aria-live="polite">${p.length?p.map((r,i)=>`<span>${i+1}. <b>${esc(r.g.n)}</b></span>`).join(""):"<small>Choisissez des arômes, l'acidité ou le corps.</small>"}${p.length?"<small>D'après le nez et la bouche.</small>":""}</div>`:""}`}
function pistes(x){const i=(l,v)=>v?l.indexOf(v)+1:0;
 if(!x.fam?.length&&!x.aromes?.length&&!x.acidite&&!x.tanins&&!x.corps)return[];
 return classer({coul:x.couleur?(x.couleur=="Orange"?"blanc":x.couleur.toLowerCase()):null,fam:x.fam||[],aromes:x.aromes||[],tanins:x.couleur=="Blanc"?0:i(["Légers","Moyens","Marqués"],x.tanins),acidite:i(["Faible","Moyenne","Vive"],x.acidite),corps:i(["Léger","Moyen","Ample"],x.corps),zone:"Peu importe"}).slice(0,3)}
function verdict(x){const l=[];
 if(x.rCepage){const vrais=x.rCepage.split(/[,;+\/]| et /).map(s=>s.trim()).filter(Boolean),id=s=>cepage(s)?.n||plat(s);
  const dits=String(x.pCepage||"").split(/[,;+\/]| et /).map(s=>s.trim()).filter(Boolean),bons=dits.filter(d=>vrais.some(v=>id(v)==id(d))).length,mot=vrais.length>1?"Assemblage":"Cépage";
  l.push(!dits.length?mot+" : "+esc(x.rCepage):vrais.length>1?(bons?"✅ ":"❌ ")+bons+" cépage"+(bons>1?"s":"")+" trouvé"+(bons>1?"s":"")+" sur "+vrais.length+" : "+esc(x.rCepage):bons?"✅ Cépage trouvé":"❌ Cépage : vous aviez dit "+esc(x.pCepage)+", c'était "+esc(x.rCepage));
  const p=pistes(x);if(p.length)l.push(p.some(r=>vrais.some(v=>id(v)==r.g.n))?"L'application l'avait dans ses pistes.":"L'application ne l'avait pas trouvé non plus.")}
 if(x.rCepage&&!nomsDe(x).length)l.push("Ce nom n'est pas dans l'atlas : il n'est pas ajouté aux cépages goûtés.");
 if(x.rRegion&&x.pRegion){const a=plat(x.pRegion),r=plat(x.rRegion);l.push(a==r||a.length>2&&r.includes(a)||r.length>2&&a.includes(r)?"✅ Région trouvée":"❌ Région : vous aviez dit "+esc(x.pRegion)+", c'était "+esc(x.rRegion))}
 if(x.rMillesime&&x.pMillesime){const d=Math.abs(x.rMillesime-x.pMillesime);l.push(d?`Millésime : ${d} an${d>1?"s":""} d'écart`:"✅ Millésime exact")}
 if(x.rPrix&&x.pPrix){const d=Math.round((x.pPrix-x.rPrix)*100)/100;l.push(d?`Prix : estimé ${Math.abs(d)} € ${d>0?"trop haut":"trop bas"}`:"✅ Prix exact")}
 return l}
function accord(x){const l=[...new Set(nomsDe(x).flatMap(n=>{const o=ATLAS.items.find(y=>ATLAS.nom(y)==n);return o?ATLAS.accords(o):[]}))];return l.length?`<div class="carte"><p><b>Fromages qui vont avec</b></p><p>${l.slice(0,8).map(esc).join(", ")}</p></div>`:""}
function reponse(){const x=voir,p=pistes(x),v=verdict(x);
 const ligne=(t,a)=>{const s=a.filter(Boolean).join(" · ");return s?`<p><b>${t}</b> ${esc(s)}</p>`:""};
 return`<button class="lien" data-a="liste">‹ Mes dégustations</button><h2>La réponse</h2>
 <div class="carte"><p><b>D'après votre nez et votre bouche</b></p>${p.length?p.map((r,i)=>`<p>${i+1}. <b>${esc(r.g.n)}</b><br><small>${esc(r.why.join(" · "))}</small></p>`).join("")+"<small>Des pistes, pas une certitude. Beaucoup de vins sont des assemblages.</small>":'<p><small>Ajoutez des arômes, l\'acidité ou le corps pour obtenir des pistes.</small></p>'}</div>
 <div class="carte"><p><b>J'ai vu l'étiquette</b></p>${photo(x)}${champ("rNom","Bouteille (domaine, cuvée)")}${champ("rCepage","Cépage(s) réel(s), séparés par des virgules","text",'list="fd-cep"')}${champ("rRegion","Région ou appellation réelle")}${champ("rMillesime","Millésime","number")}${champ("rPrix","Prix réel (€)","number",'inputmode="decimal"')}<datalist id="fd-cep">${G.map(g=>`<option value="${esc(g.n)}">`).join("")}</datalist><button class="gros" data-a="comparer">Comparer avec mes prévisions</button>${v.length?`<div aria-live="polite">${v.map(s=>`<p>${s}</p>`).join("")}</div>`:""}</div>
 ${accord(x)}<div class="carte" id="fd-resume"><p><b>Ma fiche du ${jour(x.date)}</b>${x.note!=null?" · "+x.note+" / 20":""}</p>${ligne("Lieu",[x.lieu])}${ligne("Contexte",[x.occasion,x.achat&&"acheté : "+x.achat,x.offert&&"offert par "+x.offert])}${ligne("Vue",[x.couleur,x.robe,x.reflets&&"reflets "+x.reflets.toLowerCase(),x.intRobe&&"intensité "+x.intRobe.toLowerCase(),x.limpidite,x.brillance,x.depot&&"dépôt : "+x.depot.toLowerCase(),x.larmes&&"larmes "+x.larmes.toLowerCase(),x.bulles&&x.bulles!="Aucune"?[x.bulles,x.tailleBulles&&"bulles "+x.tailleBulles.toLowerCase(),x.cordon&&"cordon "+x.cordon.toLowerCase()].filter(Boolean).join(", "):"",x.aspect])}${ligne("Odeur",[x.intNez,...(x.fam||[]),...(x.aromes||[]),x.nez])}${ligne("Goût",[x.sucre,x.acidite&&"acidité "+x.acidite.toLowerCase(),x.tanins&&"tanins "+x.tanins.toLowerCase(),x.corps&&"corps "+x.corps.toLowerCase(),x.longueur&&"longueur "+x.longueur.toLowerCase(),x.bouche])}${ligne("Commentaires",[x.com])}${ligne("Domaine",[x.rNom,x.rMarque])}${ligne("Millésime",[x.rMillesime&&(window.AGE?AGE.texte(x,nomsDe(x)):x.rMillesime)])}${ligne("Prévision",[x.pCepage,x.pRegion,x.pMillesime,x.pPrix&&x.pPrix+" €"])}</div>
 <button class="gros" data-a="regouter">Goûter à nouveau</button><button class="lien" data-a="partager">Partager</button><button class="lien" data-a="modifier">Modifier</button><button class="lien" data-a="supprimer">Supprimer</button><div id="fd-io"></div>`}
const nomsDe=x=>[...new Set(String(x.rCepage||"").split(/[,;+\/]| et /).map(t=>cepage(t.trim())?.n).filter(Boolean))];
let onglet="d",filtre="g";
const index=()=>{const m={};[...fiches].sort((a,b)=>String(b.date).localeCompare(a.date)||b.id-a.id).forEach(x=>nomsDe(x).forEach(n=>(m[n]=m[n]||[]).push(x)));return m};
function collection(){const c=ATLAS.carnet(),m=index();
 const L=ATLAS.items.map((o,i)=>{const n=ATLAS.nom(o),d=m[n]||[];return{o,i,n,v:c[n]||{},d,best:Math.max(-1,...d.filter(x=>x.note!=null).map(x=>x.note))}});
 const gout=L.filter(x=>x.v.g||x.d.length),vus=(filtre=="f"?L.filter(x=>x.v.f):gout).sort((a,b)=>b.best-a.best||a.n.localeCompare(b.n,"fr"));
 const rep="";
 return`<p><b>${gout.length}</b> cépage${gout.length>1?"s":""} goûté${gout.length>1?"s":""} sur ${L.length}</p><progress max="${L.length}" value="${gout.length}" style="width:100%;accent-color:var(--acc)"></progress>${rep}
 <div class="ch" style="margin:10px 0">${[["g","Goûtés"],["f","Favoris"]].map(([v,t])=>`<button type="button" data-filtre="${v}" aria-pressed="${filtre==v}">${t}</button>`).join("")}</div>
 ${vus.map(x=>`<button class="item" data-item="${x.i}"><b>${x.v.f?"♥ ":""}${esc(x.n)}</b><br><small>${x.d.length?x.d.length+" dégustation"+(x.d.length>1?"s":"")+(x.best>=0?" · meilleure note "+x.best+"/20":""):x.v.g?"Coché dans l'atlas":"Pas encore goûté"}</small></button>`).join("")||"<small>Rien pour l'instant. Terminez une fiche, ou cochez « Goûté » dans l'atlas.</small>"}`}
const entete=()=>`<h2>${onglet=="d"?"Mes dégustations":"Mes goûts"}</h2><div class="ch">${[["d","Mes dégustations"],["c","Cépages goûtés"],["p","Mon profil"],["s","Statistiques"]].map(([v,t])=>`<button type="button" data-onglet="${v}" aria-pressed="${onglet==v}">${t}</button>`).join("")}</div>`;
function liste(){
 if(onglet=="c")return entete()+collection();
 if(onglet=="s")return entete()+(window.statsVins?statsVins(fiches,nomsDe):"");
 if(onglet=="p")return entete()+(window.profilGout?profilGout(fiches,ATLAS.carnet(),nomsDe):"")+'<button type="button" class="lien" data-vins="1">Importer depuis Vivino ou CellarTracker</button>';
 const note=message;
 return`${entete()}${note?`<p class="carte" role="status">${note}</p>`:""}<button class="gros" data-a="nouvelle">${f?"Reprendre ma fiche en cours":"+ Je suis en train de déguster"}</button><button type="button" class="lien" data-qm="1" style="display:block;margin:12px 0">🔮 Ce vin va-t-il me plaire ?</button>${f?'<button class="lien" data-a="jeter">Abandonner la fiche en cours</button>':""}
  ${fiches.length>=3&&Date.now()-lire("fiche-copie",0)>12096e5?'<p class="carte">💾 Pensez à sauvegarder vos fiches : « Copier une sauvegarde », en bas.</p>':""}
 ${fiches.length>=3?`<input type="search" data-cherche="1" placeholder="Chercher dans mes fiches" aria-label="Chercher dans mes fiches" style="margin-top:12px"><div class="ch" style="margin-top:8px">${[["date","Récentes"],["note","Mieux notées"]].map(([v,t])=>`<button type="button" data-ordre="${v}" aria-pressed="${ordre==v}">${t}</button>`).join("")}</div>`:""}
 <div style="margin-top:14px">${fiches.length?[...fiches].sort((a,b)=>(ordre=="note"?(b.note??-1)-(a.note??-1):0)||String(b.date).localeCompare(a.date)||b.id-a.id).map(x=>`<button class="item" data-id="${x.id}" data-txt="${esc(plat([x.rNom,x.rCepage,x.pNom,x.pCepage,x.lieu,x.occasion,x.achat,x.offert,x.rMillesime,x.com,x.rMarque,x.date].join(" ")))}">${x.photo?`<img class="vg" src="${esc(x.photo)}" alt="">`:""}<b>${esc(x.rNom||x.rCepage||(x.pCepage?"Sûrement "+x.pCepage:"Vin "+(x.couleur||"").toLowerCase()))}</b><br><small>${jour(x.date)}${x.lieu?" · "+esc(x.lieu):""}${x.note!=null?" · "+x.note+"/20":""}</small></button>`).join(""):"<small>Aucune fiche pour l'instant.</small>"}</div>
 <p><small>Les fiches restent dans ce navigateur, sur ce téléphone. Elles disparaissent si vous effacez ses données : faites une copie de temps en temps.</small></p>
 <button class="lien" data-a="copier">Copier une sauvegarde</button><button class="lien" data-a="restaurer">Restaurer</button><div id="fd-io"></div><button type="button" class="lien" data-vins="1">Importer depuis Vivino ou CellarTracker</button>`}
function dessiner(){z.innerHTML=`<div>${memoireOk?"":'<p class="carte">⚠️ Ce navigateur ne garde pas les données : les fiches seront perdues en fermant la page.</p>'}${vue=="form"?formulaire():vue=="reponse"?reponse():liste()}</div>`}
let express=lire("fiche-express",true),ordre="date";
const photo=x=>`${x.photo?`<img class="ph" src="${esc(x.photo)}" alt="Ma photo">`:""}<label class="pj">📷 ${x.photo?"Changer la photo":"Ajouter une photo"}<input type="file" accept="image/*" data-photo="1" hidden></label>${x.photo?'<button type="button" class="lien" data-a="otephoto">Retirer la photo</button>':""}`;
const note=x=>`<label class="l" for="fd-note">Note globale : <b id="fd-nv">${x.note!=null?x.note+" / 20":"pas encore"}</b></label><div class="nt"><button type="button" data-note="-1" aria-label="Un point de moins">−</button><input id="fd-note" data-c="note" type="range" min="0" max="20" step="1" value="${x.note??10}"><button type="button" data-note="1" aria-label="Un point de plus">+</button></div>`;
const modes=()=>`<div class="ch" style="margin:10px 0">${[[true,"⚡ Express"],[false,"Complète"]].map(([v,t])=>`<button type="button" data-express="${v?1:0}" aria-pressed="${express==v}">${t}</button>`).join("")}</div>`;
const garder=()=>{if(vue=="form")ecrire(BR,vide(f)?null:f);else if(vue=="reponse")ecrire(CLE,fiches)};
z.addEventListener("input",e=>{const k=e.target.dataset.c;if(!k)return;const x=vue=="reponse"?voir:f;x[k]=k=="note"?+e.target.value:e.target.value;if(k=="note")z.querySelector("#fd-nv").textContent=x.note+" / 20";garder()});
z.onclick=e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;message="";
 if(d.k){if(d.m){const s=new Set(f[d.k]||[]);s.has(d.v)?s.delete(d.v):s.add(d.v);f[d.k]=[...s]}else f[d.k]=f[d.k]==d.v?null:d.v;
  if(d.k=="couleur"){f.robe=null;f.reflets=null}
  if(d.k=="fam"){const ok=FAM.filter(x=>f.fam.includes(x.n)).flatMap(x=>x.a);f.aromes=(f.aromes||[]).filter(a=>ok.includes(a))}
  garder();const y=z.scrollTop;dessiner();z.scrollTop=y;return}
 if(d.express){express=d.express=="1";ecrire("fiche-express",express);dessiner();z.scrollTop=0;return}
 if(d.note){const x=vue=="reponse"?voir:f;x.note=Math.max(0,Math.min(20,(x.note??10)+ +d.note));z.querySelector("#fd-note").value=x.note;z.querySelector("#fd-nv").textContent=x.note+" / 20";garder();return}
 if(d.ordre){ordre=d.ordre;dessiner();return}
 if(d.a=="otephoto"){const x=vue=="reponse"?voir:f;delete x.photo;garder();const y=z.scrollTop;dessiner();z.scrollTop=y;return}
 if(d.a=="partager"){const t=(voir.rNom||voir.rCepage||"Dégustation")+"\n"+z.querySelector("#fd-resume").innerText,io=z.querySelector("#fd-io"),manuel=()=>{io.innerHTML=`<textarea rows="6" readonly>${esc(t)}</textarea><small>Copiez ce texte pour l'envoyer.</small>`;io.firstChild.select()},copie=()=>navigator.clipboard?navigator.clipboard.writeText(t).then(()=>io.innerHTML="<small>Copié. Collez-le dans un message.</small>",manuel):manuel();
  navigator.share?navigator.share({text:t}).catch(e=>{if(e.name!="AbortError")copie()}):copie();return}
 if(d.a=="regouter"){if(f&&!vide(f)){message="Une fiche est déjà en cours. Terminez-la ou abandonnez-la d'abord.";vue="liste";onglet="d"}else{f=neuve();for(const c of["rNom","rCepage","rMarque"])if(voir[c])f[c]=voir[c];vue="form";ecrire(BR,f)}dessiner();z.scrollTop=0;return}
 if(d.saut){z.querySelector("#s-"+d.saut).scrollIntoView({block:"start"});return}
 if(d.a=="guess"){guess=!guess;ecrire("atlas-fiche-guess",guess);z.querySelector("#fd-guess").innerHTML=blocGuess();return}
 if(d.onglet){onglet=d.onglet;dessiner();z.scrollTop=0;return}
 if(d.filtre){filtre=d.filtre;dessiner();return}
 if(d.item){const o=ATLAS.items[+d.item];return ATLAS.ouvrir(o)}
 if(d.id){voir=fiches.find(x=>x.id==d.id);vue="reponse"}
 else if(d.a=="nouvelle"){f=f||neuve();vue="form";garder()}
 else if(d.a=="liste"){vue="liste";if(f&&vide(f))f=null}
 else if(d.a=="jeter"){if(!sur(b,"Touchez encore pour abandonner"))return;f=null;ecrire(BR,null)}
 else if(d.a=="finir"){if(vide(f)){b.textContent="Fiche vide : remplissez au moins un champ";setTimeout(()=>b.textContent="Terminer et voir la réponse",3000);return}const i=fiches.findIndex(x=>x.id==f.id);i<0?fiches.push(f):fiches[i]=f;voir=f;f=null;ecrire(CLE,fiches);ecrire(BR,null);vue="reponse"}
 else if(d.a=="comparer"){const y=z.scrollTop;dessiner();z.scrollTop=y;return}
 else if(d.a=="modifier"){f={...voir};vue="form";garder()}
 else if(d.a=="supprimer"){if(!sur(b,"Touchez encore pour supprimer"))return;fiches=fiches.filter(x=>x.id!=voir.id);ecrire(CLE,fiches);vue="liste"}
 else if(d.a=="copier"){const t=JSON.stringify({fiches,carnet:ATLAS.carnet()}),io=z.querySelector("#fd-io"),manuel=()=>{io.innerHTML=`<textarea rows="4" readonly>${esc(t)}</textarea><small>Copiez ce texte et gardez-le dans vos notes.</small>`;io.firstChild.select()};
  navigator.clipboard?navigator.clipboard.writeText(t).then(()=>{ecrire("fiche-copie",Date.now());io.innerHTML="<small>Copié. Collez-le dans vos notes.</small>"},manuel):manuel();return}
 else if(d.a=="restaurer"){z.querySelector("#fd-io").innerHTML='<textarea rows="4" placeholder="Collez ici la sauvegarde"></textarea><button class="gros" data-a="importer">Ajouter à mon carnet</button>';return}
 else if(d.a=="importer"){const io=z.querySelector("#fd-io");try{const j=JSON.parse(io.querySelector("textarea").value),l=Array.isArray(j)?j:j.fiches;if(!Array.isArray(l))throw 0;ATLAS.importer(j.carnet);
   let ajout=0;for(const x of l)if(x&&Number.isFinite(x.id)&&!fiches.some(y=>y.id==x.id)){ajout++;if(x.note!=null)x.note=+x.note||0;x.fam=[].concat(x.fam||[]).map(String);x.aromes=[].concat(x.aromes||[]).map(String);if(!String(x.photo||"").startsWith("data:image/jpeg;base64,"))delete x.photo;fiches.push(x)}ecrire(CLE,fiches);message=ajout+(ajout>1?" fiches ajoutées":" fiche ajoutée")+(l.length-ajout>0?", "+(l.length-ajout)+" déjà présente"+(l.length-ajout>1?"s":""):"")+". Rien n'a été modifié ni effacé."}catch(x){io.insertAdjacentHTML("beforeend","<p>Ce texte n'est pas une sauvegarde valide.</p>");return}}
 else return;
 dessiner();z.scrollTop=0};
z.addEventListener("input",e=>{if(!e.target.dataset.cherche)return;const t=plat(e.target.value);z.querySelectorAll(".item[data-txt]").forEach(i=>i.hidden=!i.dataset.txt.includes(t))});
z.addEventListener("click",e=>{if(e.target.id!="fd-note")return;const x=vue=="reponse"?voir:f;x.note=+e.target.value;z.querySelector("#fd-nv").textContent=x.note+" / 20";garder()});
z.addEventListener("change",e=>{if(!e.target.dataset.photo||!e.target.files[0])return;const x=vue=="reponse"?voir:f,r=new FileReader();
 const refus=t=>{const p=e.target.closest("label");p.insertAdjacentHTML("afterend",`<p role="alert">${t}</p>`)};
 r.onload=()=>{const i=new Image();i.onerror=()=>refus("Cette image n'est pas lisible.");i.onload=()=>{const k=Math.min(1,640/Math.max(i.width,i.height)),c=document.createElement("canvas");c.width=i.width*k;c.height=i.height*k;c.getContext("2d").drawImage(i,0,0,c.width,c.height);const u=c.toDataURL("image/jpeg",.7);
   if(JSON.stringify(fiches).length+u.length>35e5)return refus("La mémoire des photos est pleine. Retirez-en une ancienne.");x.photo=u;garder();const y=z.scrollTop;dessiner();z.scrollTop=y};i.src=r.result};r.readAsDataURL(e.target.files[0])});
ATLAS.goutes=()=>{const s=new Set(Object.keys(index()));for(const[n,v]of Object.entries(ATLAS.carnet()))if(v.g)s.add(n);return s};
const fermer=()=>{message="";z.hidden=true;document.body.classList.remove("fd");bouton.removeAttribute("aria-current")};
const afficher=()=>{z.hidden=false;document.body.classList.add("fd");bas.querySelectorAll("button").forEach(x=>x.setAttribute("aria-current",x===bouton));dessiner();z.scrollTop=0};
ATLAS.cepage=cepage;
ATLAS.redessiner=()=>{const y=z.scrollTop;dessiner();z.scrollTop=y};
const cleVin=x=>{const n=plat([x.rNom,x.rMillesime].join(" "));return n.length>3?n+"|"+(x.note??""):""};
const dejaLa=(x,liste)=>liste.some(y=>y.id==x.id||(cleVin(x)&&cleVin(x)==cleVin(y)));
ATLAS.apercuFiches=l=>{const vus=[...fiches];let n=0;for(const x of l)if(!dejaLa(x,vus)){vus.push(x);n++}return{n,deja:l.length-n}};
ATLAS.ajouterFiches=l=>{const neuves=[];for(const x of l)if(!dejaLa(x,fiches)){fiches.push(x);neuves.push(x.id)}ecrire(CLE,fiches);if(neuves.length)ecrire("atlas-import-dernier",{date:Date.now(),ids:neuves});if(!z.hidden)dessiner();return neuves.length};
ATLAS.dernierImport=()=>{const d=lire("atlas-import-dernier",null);if(!d||!Array.isArray(d.ids))return null;const n=fiches.filter(x=>d.ids.includes(x.id)).length;return n?{n,date:d.date}:null};
ATLAS.donneesGout=()=>({fiches,carnet:ATLAS.carnet(),nomsDe});
ATLAS.annulerImport=()=>{const d=lire("atlas-import-dernier",null);if(!d||!Array.isArray(d.ids))return 0;const n=fiches.filter(x=>d.ids.includes(x.id)).length;fiches=fiches.filter(x=>!d.ids.includes(x.id));ecrire(CLE,fiches);try{localStorage.removeItem("atlas-import-dernier")}catch(e){}if(!z.hidden)dessiner();return n};
ATLAS.degustations=n=>index()[n]||[];
ATLAS.ouvrirFiche=id=>{voir=fiches.find(x=>x.id==id);if(!voir)return;vue="reponse";afficher()};
ATLAS.noter=n=>{if(f&&!vide(f)&&f.rCepage!==n){vue="liste";onglet="d";message="Une fiche est déjà en cours. Terminez-la ou abandonnez-la avant d'en noter une pour "+esc(n)+".";return afficher()}
 if(!f||vide(f)){f=neuve();f.rCepage=n}vue="form";ecrire(BR,f);afficher()};
ATLAS.reculer=()=>{if(vue!="liste"){vue="liste";if(f&&vide(f))f=null;dessiner();z.scrollTop=0}else{fermer();dispatchEvent(new Event("scroll"))}};
new MutationObserver(()=>{if(!z.hidden&&vue=="liste"&&!document.querySelector("#d").open)dessiner()}).observe(document.querySelector("#d"),{attributes:true,attributeFilter:["open"]});
bas.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
 if(b===bouton){z.hidden=false;document.body.classList.add("fd");bas.querySelectorAll("button").forEach(x=>x.setAttribute("aria-current",x===bouton));dessiner()}
 else if(b.dataset.nav!="plus")fermer()});
})();
